import json
import re
import os
import pypdf
from collections import Counter

PDF_PATH = r"d:\ktu\afcat\afcat\afcat\AFCAT Solved Papers & Practice Book 2024-25 (1).pdf"

PAPERS = [
    (4, 20, "AFCAT I 2024 (16 Feb)", 2024),
    (20, 37, "AFCAT I 2023 (24 Feb)", 2023),
    (37, 53, "AFCAT I 2023 (25 Feb)", 2023),
    (53, 66, "AFCAT I 2022 (Shift-I)", 2022),
    (66, 79, "AFCAT I 2022 (Shift-II)", 2022),
    (79, 93, "AFCAT II 2021", 2021),
    (93, 106, "AFCAT I 2021", 2021),
    (106, 118, "AFCAT II 2020 (03 Oct)", 2020),
    (118, 130, "AFCAT II 2020 (05 Oct)", 2020),
    (130, 142, "AFCAT I 2019 (16 Feb)", 2019),
    (142, 154, "AFCAT I 2019 (17 Feb)", 2019),
    (154, 166, "AFCAT I 2018 (Shift-I)", 2018),
    (166, 178, "AFCAT I 2018 (Shift-II)", 2018),
    (178, 190, "AFCAT II 2017 (27 Aug)", 2017),
    (190, 201, "AFCAT II 2017 (17 Sep)", 2017),
    (201, 212, "AFCAT I 2016 (Shift-I)", 2016),
    (212, 224, "AFCAT I 2016 (Shift-II)", 2016),
    (224, 235, "AFCAT II 2015 (Shift-I)", 2015),
    (235, 246, "AFCAT II 2015 (Shift-II)", 2015),
    (246, 256, "AFCAT I 2014 (Shift-I)", 2014),
    (256, 267, "AFCAT I 2014 (Shift-II)", 2014),
    (267, 278, "AFCAT I 2013", 2013),
    (278, 289, "AFCAT II 2012 (Shift-I)", 2012),
    (289, 299, "AFCAT II 2012 (Shift-II)", 2012),
    (299, 310, "AFCAT II 2011 (Shift-I)", 2011),
    (310, 321, "AFCAT II 2011 (Shift-II)", 2011),
    (321, 334, "AFCAT Practice Set 1", 2024),
    (334, 347, "AFCAT Practice Set 2", 2024),
    (347, 360, "AFCAT Practice Set 3", 2024),
    (360, 373, "AFCAT Practice Set 4", 2024),
    (373, 387, "AFCAT Practice Set 5", 2024),
    (387, 400, "AFCAT Practice Set 6", 2024),
]

FIGURE_PHRASES = [
    "given figure", "question figure", "answer figure", "following figure",
    "embedded", "water image", "mirror image", "dot", "dots",
    "venn diagram", "complete the pattern", "figure series",
    "next figure", "blank space", "shaded", "unfolded", "paper is folded",
    "figure (x)", "figure-x", "dice", "cube", "box is folded",
    "which diagram", "best represents the relationship", "below figure",
    "above figure", "in the figure", "replace the question mark (?) in the figure",
    "same condition of placement", "rotate", "rotation is not allowed",
    "count the number of triangles", "how many triangles", "how many squares",
    "matrix", "table below", "missing number from the below",
    "in the given diagram", "given pattern", "option figure",
    "which figure", "problem figure", "following diagram"
]

BAD_ARTIFACTS = [
    "→", "", "\x01", "\x02", "□", "■", "▲", "▼", "◆", "\ufffd",
    "list-i", "list-ii", "list i", "list ii", "match the following", "match list"
]

INSTRUCTION_PREFIXES = (
    "choose the", "select the", "in the following", "each of the following",
    "each item in this", "read each sentence", "spot the error",
    "out of the four", "find the", "identify the", "which of the following",
    "rearrange", "re-arrange", "directions", "for each", "pick out"
)


def clean_text(s: str) -> str:
    s = s.replace("\r", "")
    s = re.sub(r"Search on TG: @apna_pdf", "", s)
    s = re.sub(r"\(Exam Date\s*:?[^\)]*\)", "", s)
    s = re.sub(r"`+", "₹", s)
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"\n{3,}", "\n\n", s)
    lines = [ln.strip() for ln in s.split("\n")]
    out = []
    for ln in lines:
        if not ln:
            if out and out[-1] != "":
                out.append("")
            continue
        if re.fullmatch(r"\d{1,3}", ln):
            continue
        out.append(ln)
    return "\n".join(out).strip()


def join_wrapped(s: str) -> str:
    lines = [ln.strip() for ln in s.split("\n") if ln.strip()]
    txt = " ".join(lines)
    txt = re.sub(r"`+", "₹", txt)
    txt = re.sub(r"\s+", " ", txt).strip()
    return txt


def is_real_passage(text: str) -> bool:
    t = text.strip()
    if len(t) < 240:
        return False
    low = t.lower()
    if any(low.startswith(p) for p in INSTRUCTION_PREFIXES):
        sentences = re.split(r'[.?!]\s+', t, maxsplit=1)
        if len(sentences) < 2 or len(sentences[1]) < 220:
            return False
    if "ans." in low or ("(a)" in low and "(b)" in low):
        return False
    return True


def strip_dir_instruction(text: str) -> str:
    t = re.sub(
        r'^.*?(?:Read the (?:following )?passage[^.:\n]*[.:]|answer the (?:following )?questions[^.:\n]*[.:])\s*',
        '',
        text,
        count=1,
        flags=re.I
    ).strip()
    return t if len(t) > 180 else text


def classify_question(q_text: str, opts: list[str], sol: str, passage: str, dir_hint: str = ""):
    qt = q_text.lower()
    dh = dir_hint.lower()
    sl = sol[:320].lower()
    opts_str = " ".join(opts).lower()
    combined_q = qt + " " + dh

    # 1. Reasoning detection (check before English/GK)
    if (
        any(k in combined_q for k in [
            "code language", "coded as", "written as", "in a certain code", "in the same code",
            "meaningful word", "jumbled-up", "jumble letters", "jumbled letters", "odd one out",
            "odd word", "odd number", "odd letter", "three are alike", "letter-cluster", "letter cluster",
            "next set", "pointing to", "photograph", "how is ", "related to",
            "north", "south", "east", "west", "turned left", "turned right", "left turn", "right turn",
            "statements:", "conclusions:", "interchanged", "stands for", "denotes",
            "sitting in", "around a circle", "around a table", "from the left", "from the right",
            "hands of a clock", "angle between", "wrist watch", "o'clock", "anniversary", "leap year", "what day",
            "wrong term", "complete the series", "replace the question mark", "missing number", "missing term",
            "taller than", "shorter than", "older than", "younger than", "heavier than", "lighter than",
            "ranked", "rank from", "means '+'", "means '-'", "means '×'", "means '÷'", "means 'x'"
        ])
        or "::" in q_text
        or ": :" in q_text
        or re.search(r'[a-zA-Z0-9]+\s*:\s*[a-zA-Z0-9]+\s*:\s*[a-zA-Z0-9]+\s*:\s*[\?\._]+', q_text)
        or "related to the third" in combined_q
    ):
        if any(k in combined_q for k in ["interchanged", "stands for", "denotes", "mathematically correct", "means '+'", "means '-'", "means '×'", "means '÷'", "means 'x'"]):
            return "reasoning", "Mathematical Operations"
        if any(k in combined_q for k in ["code", "coded", "written as"]):
            return "reasoning", "Coding & Decoding"
        if any(k in combined_q for k in ["pointing", "father", "mother", "brother", "sister", "uncle", "husband", "wife", "related to", "son of", "daughter of"]):
            return "reasoning", "Blood Relations"
        if any(k in combined_q for k in ["north", "south", "east", "west", "direction", "facing"]):
            return "reasoning", "Direction Sense"
        if any(k in combined_q for k in ["statements:", "conclusions:"]):
            return "reasoning", "Syllogism"
        if "::" in q_text or ": :" in q_text or re.search(r':\s*[\?\._]+', q_text) or "related to the third" in combined_q or "related word" in combined_q:
            return "reasoning", "Analogy"
        if any(k in combined_q for k in ["odd", "alike", "meaningful word", "different from"]):
            return "reasoning", "Odd One Out & Classification"
        if any(k in combined_q for k in ["hands of a clock", "angle between", "o'clock", "anniversary", "leap year", "what day"]):
            return "reasoning", "Clocks & Calendar"
        if any(k in combined_q for k in ["sitting", "row", "left", "right", "rank", "table", "taller than", "shorter than", "older than", "heavier than"]):
            return "reasoning", "Seating & Ranking"
        return "reasoning", "Number & Letter Series"

    # 2. English detection
    eng_markers = [
        "synonym", "antonym", "opposite in meaning", "opposite meaning", "closest in meaning",
        "nearest in meaning", "similar in meaning", "expresses the meaning", "best expresses",
        "idiom", "one word", "one-word", "best substitute", "substitutes the given",
        "grammatical error", "spot the error", "no error", "spelt", "spelling", "misspelt",
        "improve the underlined", "no improvement", "jumbled", "rearrange", "re-arrange",
        "fill in the blank", "appropriate option", "appropriate word", "blank space",
        "meaningful sentence", "question tag", "phrasal verb", "part of the sentence",
        "segment that contains", "error in the sentence", "passage", "author", "narrator",
        "underlined part", "bold part"
    ]
    is_short_vocab_or_idiom = (
        len(q_text.split()) <= 7
        and not q_text.strip().endswith("?")
        and any(k in sl for k in ["idiom", "antonym", "synonym", "opposite", "meaning", "means", "phrase"])
        and not any(k in qt for k in ["capital", "currency", "king", "river", "war", "article", "award", "trophy", "cup"])
    )
    if (
        passage
        or any(m in combined_q for m in eng_markers)
        or "no error" in opts_str
        or ("(a)" in qt and "(b)" in qt and "(c)" in qt)
        or is_short_vocab_or_idiom
    ):
        if passage:
            if any(k in combined_q for k in ["blank", "filled at", "against x", "against y", "against z"]):
                return "english", "Cloze Test"
            return "english", "Reading Comprehension"
        if any(k in combined_q for k in ["synonym", "antonym", "opposite", "closest in meaning", "nearest in meaning", "similar in meaning", "best expresses"]):
            return "english", "Synonyms & Antonyms"
        if any(k in combined_q for k in ["idiom", "phrase"]) or (is_short_vocab_or_idiom and "idiom" in sl):
            return "english", "Idioms & Phrases"
        if any(k in combined_q for k in ["one word", "one-word", "best substitute", "substitutes", "group of words"]):
            return "english", "One-Word Substitution"
        if any(k in combined_q for k in ["error", "improve", "no improvement", "spelt", "spelling", "misspelt", "(a)"]) or "no error" in opts_str:
            return "english", "Grammar & Error Spotting"
        if any(k in combined_q for k in ["jumbled", "rearrange", "re-arrange"]):
            return "english", "Sentence Rearrangement"
        if is_short_vocab_or_idiom:
            return "english", "Idioms & Phrases" if len(q_text.split()) >= 2 else "Synonyms & Antonyms"
        return "english", "Vocabulary & Fill in the Blanks"

    # 3. Maths (Numerical Ability) detection
    maths_strong = [
        "simple interest", "compound interest", "per annum", "p.a.", "sum of money",
        "profit", "loss", "cost price", "selling price", "marked price", "discount",
        "average age", "average weight", "average of", "average monthly", "average speed", "average",
        "ratio of", "in what ratio", "mixture", "alligation", "litres", "liter",
        "upstream", "downstream", "still water", "km/hr", "km/h", "kmph", "m/s",
        "crosses a", "crossing a", "length of the train", "platform",
        "piece of work", "finish the work", "complete a work", "can do a work", "efficiency",
        "pipe", "cistern", "area of", "perimeter of", "volume of", "radius", "diameter",
        "circumference", "hectare", "hcf", "lcm", "divisible by", "remainder",
        "probability", "drawn at random", "simplify", "value of x", "what will come in place",
        "find the number", "two numbers", "consecutive", "years ago", "present age", "₹",
        "difference of the squares", "decimal point", "product of", "find 'a'", "find 'x'",
        "greatest number", "smallest number", "least number", "prime number", "fraction",
        "divided by", "multiplied by", "equation", "solve"
    ]
    has_math_expr = bool(re.search(r'(\?%\s*of|\d+\s*[+=×÷]\s*\d+|\d+\s*\([a-zA-Z]\s*[+-])', q_text))
    if (
        any(m in qt for m in maths_strong)
        or has_math_expr
        or (re.search(r"\d+\s*%", q_text) and not any(w in qt for w in ["reservation", "reserved", "article", "constitution", "forest", "gdp", "india", "census", "earth"]))
    ):
        if any(k in qt for k in ["simple interest", "compound interest", "p.a", "per annum", "sum of money"]):
            return "maths", "Simple & Compound Interest"
        if any(k in qt for k in ["profit", "loss", "cost price", "selling price", "marked price", "discount"]):
            return "maths", "Profit, Loss & Discount"
        if any(k in qt for k in ["work", "efficiency", "pipe", "cistern", "tank"]):
            return "maths", "Time & Work"
        if any(k in qt for k in ["train", "speed", "distance", "boat", "upstream", "downstream", "km/hr", "kmph", "km/h", "platform"]):
            return "maths", "Time, Speed & Distance"
        if any(k in qt for k in ["area", "perimeter", "volume", "radius", "diameter", "circumference", "rectangle", "circle", "triangle", "cone", "cylinder", "sphere", "square"]):
            return "maths", "Mensuration & Geometry"
        if any(k in qt for k in ["average", "age", "ages"]):
            return "maths", "Average & Ages"
        if any(k in qt for k in ["ratio", "proportion", "mixture", "litres", "liter", "alligation"]):
            return "maths", "Ratio & Mixture"
        if any(k in qt for k in ["probability", "random", "dice", "cards", "balls"]):
            return "maths", "Probability"
        if any(k in qt for k in ["percent", "%"]):
            return "maths", "Percentage"
        return "maths", "Number System & Simplification"

    # 4. General Awareness (GK)
    t = qt + " " + opts_str + " " + sol[:220].lower()
    if any(k in t for k in ["missile", "navy", "army", "air force", "exercise", "ins ", "drdo", "hal", "defence", "submarine", "aircraft", "squadron", "gallantry", "chakra", "fighter", "radar", "operation "]):
        return "gk", "Defence & Military"
    if any(k in t for k in ["constitution", "article", "parliament", "lok sabha", "rajya sabha", "president", "prime minister", "supreme court", "amendment", "attorney general", "governor", "fundamental", "chief justice"]):
        return "gk", "Polity & Constitution"
    if any(k in t for k in ["dynasty", "empire", "congress", "gandhi", "british", "mughal", "ashoka", "harappa", "indus", "revolt", "satyagraha", "viceroy", "governor-general", "battle of", "ancient", "medieval", "newspaper", "founded"]):
        return "gk", "History & Culture"
    if any(k in t for k in ["river", "mountain", "ocean", "sea", "canal", "salinity", "latitude", "longitude", "planet", "earth", "earthquake", "volcano", "climate", "monsoon", "soil", "forest", "sanctuary", "national park", "ramsar", "capital", "strait", "island", "rock", "cloud"]):
        return "gk", "Geography & Environment"
    if any(k in t for k in ["olympic", "cricket", "football", "hockey", "badminton", "tennis", "javelin", "cup", "trophy", "medal", "commonwealth", "asian games", "basketball", "chess", "sport", "player"]):
        return "gk", "Sports"
    if any(k in t for k in ["award", "prize", "booker", "nobel", "bharat ratna", "padma", "author", "wrote", "novel", "book", "poem"]):
        return "gk", "Books, Awards & Culture"
    if any(k in t for k in ["acid", "chemical", "physics", "biology", "vitamin", "disease", "vaccine", "atom", "isotope", "newton", "energy", "instrument", "measure", "semiconductor", "rocket", "satellite", "isro", "space", "telescope", "cell", "gas"]):
        return "gk", "Science & Technology"

    return "gk", "Static GK & Current Affairs"


def is_clean_question(q_text: str, opts: list[str], sol: str, section: str) -> bool:
    qt = q_text.lower()
    if len(q_text) < 5 or len(q_text) > 1200:
        return False
    # For non-short-vocab questions require at least 12 chars
    if section != "english" and len(q_text) < 12:
        return False
    if any(len(o.strip()) == 0 or len(o.strip()) > 200 for o in opts):
        return False
    if any(p in qt for p in FIGURE_PHRASES):
        return False
    if any(b in qt or any(b in o.lower() for o in opts) for b in BAD_ARTIFACTS):
        return False
    if any(re.search(r'\bAns\.\s*\([a-d]\)', o) for o in opts):
        return False
    if len(sol.strip()) < 5:
        return False
    if section == "maths":
        if re.search(r'\b\d+\s+\d+\s+(?:of|part|work|days|hours|years|km|m|cm)\b', qt):
            return False
        if re.search(r'[+=×÷-]\s*$', q_text.strip()):
            return False
        if any(re.fullmatch(r'\d+\s+\d+', o.strip()) for o in opts):
            return False
    if ("passage" in qt or "blank (" in qt or "numbered (" in qt) and section == "english":
        return False
    return True


def main():
    reader = pypdf.PdfReader(PDF_PATH)
    all_questions = []
    seen_texts = set()

    for start_p, end_p, paper_name, year in PAPERS:
        raw_pages = [reader.pages[p].extract_text() or "" for p in range(start_p, end_p)]
        full_text = clean_text("\n".join(raw_pages))

        parts = re.split(r'(?m)^(\d{1,3})\.\s+', full_text)
        if len(parts) < 3:
            continue

        pending_passage = None
        pending_hint = ""
        pending_range = None

        m_dir = re.search(r'(DIRECTIONS?\s*\([^\)]*?(\d+)\s*(?:-|to)\s*(\d+)[^\)]*\)\s*:?\s*)(.*)', parts[0], re.S | re.I)
        if m_dir:
            s_q, e_q = int(m_dir.group(2)), int(m_dir.group(3))
            raw_dir = join_wrapped(m_dir.group(4))
            body_dir = strip_dir_instruction(raw_dir)
            pending_range = (s_q, e_q)
            if is_real_passage(body_dir):
                pending_passage = body_dir
            else:
                pending_hint = raw_dir[:180]

        for idx in range(1, len(parts), 2):
            qnum = int(parts[idx])
            block = parts[idx + 1]

            next_passage = None
            next_hint = ""
            next_range = None
            m_tail_dir = re.search(r'\n\s*(DIRECTIONS?\s*\([^\)]*?(\d+)\s*(?:-|to)\s*(\d+)[^\)]*\)\s*:?\s*.*)', block, re.S | re.I)
            if m_tail_dir:
                tail_str = m_tail_dir.group(1)
                next_range = (int(m_tail_dir.group(2)), int(m_tail_dir.group(3)))
                dir_raw = join_wrapped(re.sub(r'^DIRECTIONS?\s*\([^\)]*\)\s*:?\s*', '', tail_str, flags=re.I))
                dir_body = strip_dir_instruction(dir_raw)
                if is_real_passage(dir_body):
                    next_passage = dir_body
                else:
                    next_hint = dir_raw[:180]
                block = block[:m_tail_dir.start()].strip()

            m_ans = re.search(r'\n\s*Ans[\.:]?\s*\(([a-d])\)\s*:?\s*(.*)', block, re.S | re.I)
            if not m_ans:
                if next_range:
                    pending_passage, pending_hint, pending_range = next_passage, next_hint, next_range
                elif pending_range and qnum >= pending_range[1]:
                    pending_passage, pending_hint, pending_range = None, "", None
                continue

            ans_letter = m_ans.group(1).lower()
            correct_idx = ord(ans_letter) - ord('a')
            sol_raw = join_wrapped(m_ans.group(2))
            before_ans = block[:m_ans.start()].strip()

            m_opts = re.search(r'\(a\)\s*(.*?)\s*\(b\)\s*(.*?)\s*\(c\)\s*(.*?)\s*\(d\)\s*(.*)', before_ans, re.S)
            if m_opts:
                q_raw = join_wrapped(before_ans[:m_opts.start()])
                opts = [join_wrapped(m_opts.group(k)) for k in range(1, 5)]

                use_passage = ""
                use_hint = ""
                if pending_range and pending_range[0] <= qnum <= pending_range[1]:
                    use_passage = pending_passage or ""
                    use_hint = pending_hint or ""

                section, topic = classify_question(q_raw, opts, sol_raw, use_passage, use_hint)
                if use_passage and section != "english":
                    use_passage = ""

                # If it's a very short vocab/idiom prompt with a helpful dir hint, prepend the short hint!
                display_q = q_raw
                if use_hint and len(q_raw.split()) <= 7 and section == "english":
                    short_hint = use_hint.split(".")[0].strip()
                    if 10 < len(short_hint) <= 130:
                        display_q = f"{short_hint}: {q_raw}"

                qt_check = display_q.lower()
                needs_passage = ("passage" in qt_check or "author" in qt_check or "narrator" in qt_check)
                if needs_passage and not use_passage:
                    pass
                elif is_clean_question(display_q, opts, sol_raw, section) or (use_passage and section == "english" and not any(p in qt_check for p in FIGURE_PHRASES)):
                    norm_key = re.sub(r'\W+', '', display_q.lower())[:90]
                    if norm_key not in seen_texts:
                        seen_texts.add(norm_key)
                        all_questions.append({
                            "id": f"yct_{year}_{len(all_questions)+1}",
                            "paper": paper_name,
                            "year": year,
                            "qnum": qnum,
                            "section": section,
                            "topic": topic,
                            "passage": use_passage if use_passage else None,
                            "question": display_q,
                            "options": opts,
                            "correctIndex": correct_idx,
                            "solution": sol_raw
                        })

            if next_range:
                pending_passage, pending_hint, pending_range = next_passage, next_hint, next_range
            elif pending_range and qnum >= pending_range[1]:
                pending_passage, pending_hint, pending_range = None, "", None

    sec_counts = Counter(q["section"] for q in all_questions)
    top_counts = Counter((q["section"], q["topic"]) for q in all_questions)
    print(f"Total clean extracted questions: {len(all_questions)}")
    print("By section:", dict(sec_counts))
    for (s, t), c in sorted(top_counts.items()):
        print(f"  {s:10s} | {t:32s} : {c}")

    with open("scripts/extracted_yct.json", "w", encoding="utf-8") as f:
        json.dump(all_questions, f, ensure_ascii=False, indent=2)


if __name__ == "__main__":
    main()
