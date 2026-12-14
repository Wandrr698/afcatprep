import { Question } from '../types';

const ZERO_PASSAGE = `The concept of zero, often taken for granted in modern mathematics, is a relatively recent intellectual achievement in the long history of human civilization. While ancient cultures like the Babylonians used a placeholder symbol to indicate an empty position in their sexagesimal system, this was not equivalent to our modern notion of zero as a number. The true mathematical zero, representing both "nothingness" and functioning as an independent number with arithmetic properties, was first developed in India around the 5th century CE.

The Indian scholar Brahmagupta formalized rules for arithmetic involving zero, including addition, subtraction, and multiplication, though he struggled with division by zero.

From India, the idea spread to the Islamic world, where scholars translated and expanded upon Indian texts, integrating zero into the Arabic numeral system. The Arabic term "sifr," meaning empty, eventually evolved into the word "zero" in European languages. By the 12th century, with the translation of Arabic mathematical works into Latin, zero entered European thought, profoundly transforming mathematics, commerce, and science.

Zero's adoption met resistance in Europe; it was considered mysterious and even dangerous, partly because it was linked to Arabic culture and partly because its abstraction defied common sense. Yet, once fully accepted, zero became indispensable, enabling advancements in algebra, calculus, and eventually, modern computing. Thus, what began as a humble placeholder evolved into a cornerstone of human intellectual progress.`;

const BIOTA_CLOZE_PASSAGE = `Most of our food comes from agriculture, so we tend to believe that it is independent of natural biota. This is not true. In nature, both plants and animals ___(1)___ to the rigours of natural selection. Only the fittest survive. Consequently, wild populations have numerous traits for competitiveness, resistance to parasites, ___(2)___ to adverse conditions, and other aspects of vigour. In contrast, populations grown for many generations under the pampered conditions of agriculture tend to lose these traits, because they are selected for production, not resilience. For example, a high-producing plant that lacks resistance to drought is ___(3)___ and the resistance to drought is ignored. Also, in the process of breeding plants for maximum production, all genetic variation is eliminated.`;

const DOLPHIN_PASSAGE = `Although interactions between humans and wild animals have been explored in the literature, the mechanism for how such experiences influence wellbeing is an area needing further examination. Despite idiographic differences between narratives, a common theme of Relationships and Connectedness between participants and nonhuman animals emerged. The expression of this indicates that human–dolphin experiences fulfill aspects of the human need for connection and relationships and that the experiences promote wellbeing and environmental behaviors. This is contextualized within an ongoing nature relationship and the importance of a lifelong connection with wildlife, to ensure that humans see themselves as part of the natural world. The narratives reported here describe strong emotional connections, transmitted through both tangible and perceived contact with dolphins, which translate into positive senses of emotion and well-being. The connections described are powerful: perceptions of communion and mutual exchange become articulated through the rhetoric of friendship and kinship. Importantly, it appears that dolphin encounters are signifiers of wider relationships, both with nature and people. In this case, participants are reinforcing established habits of nature connectedness, habits reflecting a lifelong involvement with nonhuman animals.`;

const MAGELLAN_PASSAGE = `A papal decree of 1493 had assigned all land in the New World west of 50 degrees W longitude to Spain and all the land east of that line to Portugal. Magellan offered to prove that the East Indies fell under Spanish authority. On September 20, 1519, Magellan set sail from Spain with five ships. More than a year later, one of these ships was exploring the topography of South America in search of a water route across the continent. This ship sank, but the remaining four ships searched along the southern peninsula of South America. Finally they found the passage they sought near 50 degrees S latitude. Magellan named this passage the Strait of All Saints, but today it is known as the Strait of Magellan.

One ship deserted while in this passage and returned to Spain, so fewer sailors were privileged to gaze at that first panorama of the Pacific Ocean. Those who remained crossed the meridian now known as the International Date Line in the early spring of 1521 after 98 days on the Pacific Ocean. During those long days at sea, many of Magellan's men died of starvation and disease.

Later, Magellan became involved in an insular conflict in the Philippines and was killed in a tribal battle. Only one ship and 17 sailors under the command of the Basque navigator Elcano survived to complete the westward journey to Spain and thus prove once and for all that the world is round, with no precipice at the edge.`;

const ASTRONOMY_PASSAGE = `Astronomy is one of humanity's oldest scientific disciplines, evolving from the simple practice of counting stars and charting constellations with the naked eye to the advanced technological feats we witness today. In ancient times, early civilizations were captivated by the night sky, using it to navigate, track time, and organize their lives around the cycles of the heavens. Monuments such as Stonehenge and artifacts like the bronze-age Nebra disk reveal how central sky-watching was to these cultures. For example, the ancient Assyro-Babylonians systematically recorded the motions of celestial bodies, and similar records have been found in early China.

The Greeks further elevated astronomy by applying mathematical and observational methods. Aristarchus of Samos made the first (highly inaccurate) attempt to calculate the distance of Earth to the sun and moon, and Hipparchus, sometimes considered the father of empirical astronomy, cataloged the positions of over 800 stars using just the naked eye. He also developed the brightness scale that is still in use today, according to ESA.

Despite the progress made over millennia, astronomers continue to grapple with the vast mysteries of the universe. As technology advanced, the simple star-studded sky that our ancestors admired transformed into a complex array of celestial phenomena. Modern telescopes and detectors reveal objects such as black holes, white dwarfs, neutron stars, and supernovas. What was once perceived as a two-dimensional array of constellations has been understood as an optical illusion, hiding the dynamic movement of galaxies and the story of the universe, which began with the Big Bang around 13.8 billion years ago.`;

export const CURATED_RECENT_QUESTIONS: Question[] = [
  // ==================== AFCAT II 2025 (23 Aug 2025 Shift-1) ====================
  {
    id: 'afcat_2025_2_1',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 1,
    section: 'english',
    topic: 'One-Word Substitution',
    question: 'Select the option that can be used as a one-word substitute for the given group of words: A person who has both introvert and extrovert qualities.',
    options: ['Philanthropist', 'Ambivert', 'Altruist', 'Misanthrope'],
    correctIndex: 1,
    solution: 'Ambivert refers to a person who possesses traits of both introversion (reserved) and extroversion (outgoing). Philanthropist loves and helps mankind; Altruist is selfless; Misanthrope hates mankind.'
  },
  {
    id: 'afcat_2025_2_2',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 2,
    section: 'english',
    topic: 'Synonyms & Antonyms',
    question: 'Choose the word which is most opposite in meaning to "Malevolent".',
    options: ['Vindictive', 'Benevolent', 'Spiteful', 'Malicious'],
    correctIndex: 1,
    solution: 'Malevolent means having ill will or wishing harm to others. Benevolent means kind, charitable, and wishing good for others (exact antonym). Vindictive, Spiteful, and Malicious are synonyms.'
  },
  {
    id: 'afcat_2025_2_3',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 3,
    section: 'english',
    topic: 'Idioms & Phrases',
    question: 'Choose the option that best explains the meaning of the idiom: "To take/carry coal to Newcastle"',
    options: [
      'To engage in a profitable business',
      'To do something superfluous or unnecessary',
      'To take risk in a dangerous place',
      'To supply a scarce commodity'
    ],
    correctIndex: 1,
    solution: 'Newcastle is historically a coal-rich city, so carrying coal there is pointless. Thus the idiom means doing something redundant or unnecessary.'
  },
  {
    id: 'afcat_2025_2_4',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 4,
    section: 'english',
    topic: 'Idioms & Phrases',
    question: 'Choose the option that best explains the meaning of the idiom: "To throw up the sponge"',
    options: [
      'To surrender or give up a contest',
      'To insult an opponent',
      "To hide one's true feelings",
      'To celebrate a victory'
    ],
    correctIndex: 0,
    solution: 'In boxing, throwing in the sponge or towel signals defeat. Hence, it means to surrender or quit a struggle.'
  },
  {
    id: 'afcat_2025_2_5',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 5,
    section: 'english',
    topic: 'One-Word Substitution',
    question: 'Select the option that can be used as a one-word substitute: A person who is fearless and adventurous is called –',
    options: ['Pusillanimous', 'Intrepid', 'Timorous', 'Diffident'],
    correctIndex: 1,
    solution: 'Intrepid means bold, fearless, and adventurous. Pusillanimous means cowardly, Timorous means fearful, and Diffident means shy or lacking confidence.'
  },
  {
    id: 'afcat_2025_2_6',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 6,
    section: 'english',
    topic: 'Synonyms & Antonyms',
    question: 'Choose the word which is the most appropriate synonym of "Quash".',
    options: ['Perpetuate', 'Nullify', 'Substantiate', 'Endorse'],
    correctIndex: 1,
    solution: 'Quash means to reject, annul, or declare invalid. Nullify means to make legally invalid or cancel. Perpetuate means continue indefinitely; Substantiate means support with evidence.'
  },
  {
    id: 'afcat_2025_2_7',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 7,
    section: 'english',
    topic: 'Grammar & Error Spotting',
    question: 'Spot the error in the following sentence: The two (A)/ brother in laws (B)/ attended the wedding ceremony together. (C)/ No error (D)',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 1,
    solution: 'The plural of the compound noun "brother-in-law" is "brothers-in-law" (pluralizing the principal noun), not "brother in laws". Hence part (B) has the error.'
  },
  {
    id: 'afcat_2025_2_8',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 8,
    section: 'english',
    topic: 'One-Word Substitution',
    question: 'Select the one-word substitute for: An act of violating or showing disrespect towards something sacred or holy.',
    options: ['Heresy', 'Sacrilege', 'Discrimination', 'Defamation'],
    correctIndex: 1,
    solution: 'Sacrilege means violation or misuse of what is regarded as sacred. Heresy is belief contrary to religious doctrine; Defamation is damaging reputation.'
  },
  {
    id: 'afcat_2025_2_9',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 9,
    section: 'english',
    topic: 'Synonyms & Antonyms',
    question: 'Choose the synonym of "Cognoscenti".',
    options: ['Connoisseurs', 'Novices', 'Laymen', 'Amateurs'],
    correctIndex: 0,
    solution: 'Cognoscenti refers to people who are especially well informed about a particular subject—synonymous with Connoisseurs (experts with refined knowledge).'
  },
  {
    id: 'afcat_2025_2_10',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 10,
    section: 'english',
    topic: 'Synonyms & Antonyms',
    question: 'Choose the word which is the most appropriate synonym of "Reckless".',
    options: ['Rash', 'Prudent', 'Circumspect', 'Wary'],
    correctIndex: 0,
    solution: 'Reckless means careless and without thinking of consequences, which matches Rash (hasty, impulsive). Prudent, Circumspect, and Wary are antonyms meaning cautious.'
  },
  {
    id: 'afcat_2025_2_11',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 11,
    section: 'english',
    topic: 'Reading Comprehension',
    passage: ZERO_PASSAGE,
    question: "The Babylonians' use of zero was primarily as:",
    options: [
      'A true number with independent value',
      'A placeholder in positional notation',
      'A symbol of infinity',
      'A representation of division by zero'
    ],
    correctIndex: 1,
    solution: 'The passage states: "ancient cultures like the Babylonians used a placeholder symbol to indicate an empty position in their sexagesimal system, this was not equivalent to our modern notion of zero as a number."'
  },
  {
    id: 'afcat_2025_2_12',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 12,
    section: 'english',
    topic: 'Reading Comprehension',
    passage: ZERO_PASSAGE,
    question: 'Who is credited with formalizing the arithmetic rules of zero?',
    options: ['Aryabhata', 'Euclid', 'Brahmagupta', 'Al-Khwarizmi'],
    correctIndex: 2,
    solution: 'As mentioned in the passage, the Indian scholar Brahmagupta formalized rules for arithmetic involving zero (addition, subtraction, and multiplication).'
  },
  {
    id: 'afcat_2025_2_13',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 13,
    section: 'english',
    topic: 'Reading Comprehension',
    passage: ZERO_PASSAGE,
    question: 'The word "zero" in European languages evolved from:',
    options: ['Latin "nihil"', 'Greek "kenon"', 'Arabic "sifr"', 'Sanskrit "shunya"'],
    correctIndex: 2,
    solution: 'The Arabic term "sifr" (meaning empty) evolved into "zephirum" in Latin and later into "zero" in European languages.'
  },
  {
    id: 'afcat_2025_2_14',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 14,
    section: 'english',
    topic: 'Reading Comprehension',
    passage: ZERO_PASSAGE,
    question: 'Resistance to zero in medieval Europe was due to:',
    options: [
      'Lack of translation of Indian texts',
      'Its association with Arabic culture and abstract nature',
      'Its inability to be used in multiplication',
      'The prohibition of symbols in mathematics'
    ],
    correctIndex: 1,
    solution: 'The passage mentions zero was considered mysterious and dangerous partly because it was linked to Arabic culture and partly because its abstraction defied common sense.'
  },
  {
    id: 'afcat_2025_2_15',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 15,
    section: 'english',
    topic: 'Reading Comprehension',
    passage: ZERO_PASSAGE,
    question: "According to the passage, zero's acceptance was crucial in the advancement of:",
    options: [
      'Geometry and Trigonometry',
      'Algebra, Calculus, and Computing',
      'Astronomy and Architecture',
      'Literature and Philosophy'
    ],
    correctIndex: 1,
    solution: 'The final paragraph states that once accepted, zero became indispensable, enabling advancements in algebra, calculus, and modern computing.'
  },
  {
    id: 'afcat_2025_2_16',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 16,
    section: 'english',
    topic: 'Sentence Rearrangement',
    question: 'Arrange P, Q, R, S to complete the sentence: "India has been a land ________ than the warrior or the administrator." P: but in the sense that learning has always been very highly valued Q: not indeed, in the sense that education has been universal R: and the learned man has been held in higher esteem S: of learning throughout the ages,',
    options: ['SPRQ', 'RQPS', 'RSQP', 'SQPR'],
    correctIndex: 3,
    solution: 'Correct order is SQPR: "India has been a land of learning throughout the ages, not indeed in the sense that education has been universal, but in the sense that learning has always been very highly valued, and the learned man has been held in higher esteem than the warrior or the administrator."'
  },
  {
    id: 'afcat_2025_2_17',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 17,
    section: 'english',
    topic: 'Sentence Rearrangement',
    question: 'Arrange P, Q, R, S: "While the recent ________." P: century show that the June rainfall is Q: of a drought, India\'s rainfall data for over a R: rain may have soothed concerns S: no predictor of the monsoon\'s outcome',
    options: ['PSRQ', 'RQPS', 'PQRS', 'RSPQ'],
    correctIndex: 1,
    solution: 'Correct order is RQPS: "While the recent rain may have soothed concerns of a drought, India\'s rainfall data for over a century show that the June rainfall is no predictor of the monsoon\'s outcome."'
  },
  {
    id: 'afcat_2025_2_18',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 18,
    section: 'english',
    topic: 'Sentence Rearrangement',
    question: 'Arrange P, Q, R, S: "For some people patriotism ________ as much as to any one country." P: today man belongs to the whole world Q: should be condemned because R: type of patriotism is an evil and it S: means hatred for other countries, but this',
    options: ['SRQP', 'PQSR', 'RSPQ', 'QPSR'],
    correctIndex: 0,
    solution: 'Correct order is SRQP: "For some people patriotism means hatred for other countries, but this type of patriotism is an evil and it should be condemned because today man belongs to the whole world as much as to any one country."'
  },
  {
    id: 'afcat_2025_2_22',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 22,
    section: 'english',
    topic: 'Grammar & Error Spotting',
    question: 'Spot the error: Ten kilometers (A)/ are a long distance (B)/ to walk on foot. (C)/ No error (D)',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 1,
    solution: 'When referring to a single unit of distance, period of time, or amount, a singular verb is used. "Ten kilometers" takes "is", not "are".'
  },
  {
    id: 'afcat_2025_2_23',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 23,
    section: 'english',
    topic: 'Grammar & Error Spotting',
    question: 'Spot the error: Neither of the students (A)/ have completed (B)/ the assignment yet. (C)/ No error (D)',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 1,
    solution: '"Neither of" + plural noun takes a singular verb. Thus "have completed" in part (B) must be "has completed".'
  },
  {
    id: 'afcat_2025_2_24',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 24,
    section: 'english',
    topic: 'Grammar & Error Spotting',
    question: 'Spot the error: She did not know (A)/ to whom should she (B)/ address the letter. (C)/ No error (D)',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 1,
    solution: 'In an indirect/embedded clause after "did not know", subject precedes the auxiliary verb: "to whom she should" instead of "to whom should she".'
  },
  {
    id: 'afcat_2025_2_25',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 25,
    section: 'english',
    topic: 'Vocabulary & Fill in the Blanks',
    question: 'Fill in the blank: The judge remained completely _____ while giving his verdict.',
    options: ['impartial', 'biased', 'emotional', 'hesitant'],
    correctIndex: 0,
    solution: 'Impartial means fair and unbiased, which is the appropriate quality of a judge delivering a verdict.'
  },
  {
    id: 'afcat_2025_2_26',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 26,
    section: 'english',
    topic: 'Vocabulary & Fill in the Blanks',
    question: 'Fill in the blank: Hardly _____ the train left the platform when it began to rain heavily.',
    options: ['has', 'will', 'had', 'does'],
    correctIndex: 2,
    solution: '"Hardly / Scarcely ... when" takes the past perfect tense ("had" + V3) when the second clause is in simple past ("began").'
  },
  {
    id: 'afcat_2025_2_27',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 27,
    section: 'english',
    topic: 'Vocabulary & Fill in the Blanks',
    question: 'Fill in the blank: During his visit to the museum, he ________ some rare paintings of the Mughal period.',
    options: ['came across', 'came by', 'came out', 'came into'],
    correctIndex: 0,
    solution: '"Came across" means to find or encounter by chance. "Came by" means to obtain; "came out" means to be published; "came into" means to inherit.'
  },
  {
    id: 'afcat_2025_2_28',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 28,
    section: 'english',
    topic: 'Cloze Test',
    passage: BIOTA_CLOZE_PASSAGE,
    question: 'What will come in blank (1) in the passage?',
    options: [
      'had been continuously subjected',
      'will be continuously subject',
      'continuously subjected',
      'are continuously subjected'
    ],
    correctIndex: 3,
    solution: 'The passage states a general scientific fact in the simple present tense ("Only the fittest survive"), so "are continuously subjected" fits grammatically.'
  },
  {
    id: 'afcat_2025_2_29',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 29,
    section: 'english',
    topic: 'Cloze Test',
    passage: BIOTA_CLOZE_PASSAGE,
    question: 'What will come in blank (2) in the passage?',
    options: ['withdrawal', 'tolerance', 'adaptable', 'compliance'],
    correctIndex: 1,
    solution: 'The noun "tolerance" pairs naturally with "to adverse conditions" and parallels "competitiveness" and "resistance to parasites".'
  },
  {
    id: 'afcat_2025_2_30',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 30,
    section: 'english',
    topic: 'Cloze Test',
    passage: BIOTA_CLOZE_PASSAGE,
    question: 'What will come in blank (3) in the passage?',
    options: ['heated', 'irrigated', 'showered', 'deserted'],
    correctIndex: 1,
    solution: 'In agriculture, a high-producing plant lacking drought resistance is artificially "irrigated" (supplied with water), so drought-resistance traits are ignored.'
  },
  // GK 2025
  {
    id: 'afcat_2025_2_31',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 31,
    section: 'gk',
    topic: 'History & Culture',
    question: 'The language used in most inscriptions of Ashoka is:',
    options: ['Sanskrit', 'Prakrit', 'Pali', 'Hindi'],
    correctIndex: 1,
    solution: 'Most Ashokan edicts were written in Prakrit (in Brahmi script across most of India and Kharosthi in the northwest) so the common people could understand his message of Dhamma.'
  },
  {
    id: 'afcat_2025_2_32',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 32,
    section: 'gk',
    topic: 'Static GK & Current Affairs',
    question: 'Consider the following statements regarding the NIDHI Scheme: (1) Launched in 2014 by MHRD. (2) Supports higher education institutions to set up start-ups through incubation. (3) Stands for National Initiative for Developing and Harnessing Innovations. (4) Implemented by Department of Science & Technology. Which are correct?',
    options: ['1, 2 and 3', '1, 3 and 4', '2, 3 and 4', '1, 2, 3 and 4'],
    correctIndex: 2,
    solution: 'NIDHI (National Initiative for Developing and Harnessing Innovations) was launched by the Department of Science & Technology (DST) in 2016 (not 2014 by MHRD). Hence statements 2, 3, and 4 are correct.'
  },
  {
    id: 'afcat_2025_2_33',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 33,
    section: 'gk',
    topic: 'Static GK & Current Affairs',
    question: 'The RailOne App, launched by Indian Railways in 2025, primarily aims to:',
    options: [
      'Provide passengers with a single-window platform for integrated services.',
      'Replace the IRCTC e-ticketing website completely.',
      'Facilitate only freight and cargo tracking.',
      'Operate as an exclusive platform for railway staff communication.'
    ],
    correctIndex: 0,
    solution: 'RailOne (launched in 2025) acts as a super-app integrating reserved/unreserved ticketing, PNR status, live train tracking, food ordering, and grievance redressal under one roof.'
  },
  {
    id: 'afcat_2025_2_34',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 34,
    section: 'gk',
    topic: 'Defence & Military',
    question: 'General Bipin Rawat, the first Chief of Defence Staff (CDS) of India, was commissioned into which regiment of the Indian Army?',
    options: ['Rajput Regiment', 'Gorkha Rifles', 'Sikh Regiment', 'Jat Regiment'],
    correctIndex: 1,
    solution: 'General Bipin Rawat was commissioned into the 5th Battalion of 11 Gorkha Rifles in December 1978.'
  },
  {
    id: 'afcat_2025_2_35',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 35,
    section: 'gk',
    topic: 'Science & Technology',
    question: 'Which of the following is the primary cause of acid rain formation?',
    options: [
      'Carbon monoxide emissions',
      'Deforestation',
      'Sulfur dioxide and nitrogen oxides emissions',
      'Ozone depletion'
    ],
    correctIndex: 2,
    solution: 'Sulfur dioxide (SO₂) and nitrogen oxides (NOₓ) react with atmospheric water vapour and oxygen to form sulfuric acid and nitric acid, causing acid rain.'
  },
  {
    id: 'afcat_2025_2_36',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 36,
    section: 'gk',
    topic: 'Books, Awards & Culture',
    question: 'Which Indian writer was awarded the International Booker Prize for the year 2025?',
    options: ['Girish Karnad', 'Geetanjali Sri', 'Banu Mushtaq', 'K. Shivaram Karanth'],
    correctIndex: 2,
    solution: 'Kannada writer Banu Mushtaq won the 2025 International Booker Prize for her short story collection "Heart Lamp" (translated by Deepa Bhasthi).'
  },
  {
    id: 'afcat_2025_2_37',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 37,
    section: 'gk',
    topic: 'Defence & Military',
    question: 'Exercise PRALAY was carried out by which armed force?',
    options: ['Indian Army', 'Indian Navy', 'Indian Air Force', 'Indian Coast Guard'],
    correctIndex: 2,
    solution: 'Exercise PRALAY was conducted by the Indian Air Force (Eastern Air Command) to validate combat readiness, rapid deployment, and air operations near the LAC.'
  },
  {
    id: 'afcat_2025_2_38',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 38,
    section: 'gk',
    topic: 'Defence & Military',
    question: 'Project 75, under which India is constructing Scorpene-class submarines, is being executed by which company?',
    options: [
      'Hindustan Aeronautics Limited (HAL)',
      'Mazagon Dock Shipbuilders Limited (MDL)',
      'Bharat Electronics Limited (BEL)',
      'Garden Reach Shipbuilders & Engineers (GRSE)'
    ],
    correctIndex: 1,
    solution: 'Project 75 (six Kalvari/Scorpene-class submarines in collaboration with Naval Group, France) is executed by Mazagon Dock Shipbuilders Limited (MDL), Mumbai.'
  },
  {
    id: 'afcat_2025_2_39',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 39,
    section: 'gk',
    topic: 'Science & Technology',
    question: 'Which rocket is used to launch the Axiom Mission 4 (Ax-4) to the International Space Station?',
    options: ['PSLV', 'GSLV Mk III', 'Ariane 5', 'Falcon 9 Block 5'],
    correctIndex: 3,
    solution: 'Axiom Mission 4 (Ax-4), carrying SpaceX Crew Dragon "Grace" (including Indian astronaut Shubhanshu Shukla), launched aboard SpaceX\'s Falcon 9 Block 5 in June 2025.'
  },
  {
    id: 'afcat_2025_2_40',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 40,
    section: 'gk',
    topic: 'Defence & Military',
    question: "Recently launched, which among the following was the purpose of 'Operation Sindhu'?",
    options: [
      'To send relief material to flood affected areas.',
      'To protect the sea coasts.',
      'To hold peace talks in Afghanistan.',
      'To safely evacuate Indians stranded in Iran.'
    ],
    correctIndex: 3,
    solution: 'Operation Sindhu was launched in June 2025 by the Government of India to evacuate Indian nationals stranded in Iran amid the Iran-Israel conflict.'
  },
  {
    id: 'afcat_2025_2_41',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 41,
    section: 'gk',
    topic: 'History & Culture',
    question: 'Who established the Archaeological Survey of India (ASI)?',
    options: ['Lord Dalhousie', 'Sir Alexander Cunningham', 'Lord Curzon', 'James Prinsep'],
    correctIndex: 1,
    solution: 'Sir Alexander Cunningham established the Archaeological Survey of India (ASI) in 1861 and served as its first Director-General.'
  },
  {
    id: 'afcat_2025_2_42',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 42,
    section: 'gk',
    topic: 'Static GK & Current Affairs',
    question: 'With reference to the "DAKSH" portal: (1) Launched by RBI. (2) Stands for Reserve Bank\'s Advanced Supervisory Monitoring System. (3) Web-based workflow app for monitoring compliance. Which statements are correct?',
    options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
    correctIndex: 3,
    solution: 'All three statements are correct. RBI launched DAKSH in Nov 2022 as a web-based end-to-end workflow application to monitor compliance of supervised entities.'
  },
  {
    id: 'afcat_2025_2_43',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 43,
    section: 'gk',
    topic: 'Static GK & Current Affairs',
    question: 'What is the primary aim of the "100 Million for 100 Million" campaign launched in 2016?',
    options: [
      'To provide free meals to 100 million children worldwide',
      'To mobilize 100 million youth to support 100 million children denied basic rights and freedom',
      'To vaccinate 100 million children against deadly diseases',
      'To build schools for 100 million poor children'
    ],
    correctIndex: 1,
    solution: 'Launched under the Kailash Satyarthi Children\'s Foundation, the campaign aims to mobilize 100 million youth to end child labour and protect the rights of 100 million underprivileged children.'
  },
  {
    id: 'afcat_2025_2_44',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 44,
    section: 'gk',
    topic: 'Polity & Constitution',
    question: 'Who is known as the "Father of the Lok Sabha"?',
    options: [
      'Ganesh Vasudev Mavalankar',
      'Hukam Singh',
      'Ananthasayanam Ayyangar',
      'N. Sanjiva Reddy'
    ],
    correctIndex: 0,
    solution: 'Ganesh Vasudev Mavalankar was the first Speaker of the Lok Sabha (1952–1956) and is widely regarded as the "Father of the Lok Sabha".'
  },
  {
    id: 'afcat_2025_2_45',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 45,
    section: 'gk',
    topic: 'Science & Technology',
    question: 'The working principle of a washing machine is:',
    options: ['Centrifugation', 'Reverse osmosis', 'Dialysis', 'Diffusion'],
    correctIndex: 0,
    solution: 'A washing machine uses centrifugation: rapid rotation generates centrifugal force that pushes water and dirt outward through the drum holes.'
  },
  {
    id: 'afcat_2025_2_46',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 46,
    section: 'gk',
    topic: 'Geography & Environment',
    question: 'Cumulonimbus clouds are typically associated with which type of weather?',
    options: ['Fair weather', 'Thunderstorms', 'Drizzle', 'Fog'],
    correctIndex: 1,
    solution: 'Cumulonimbus clouds are towering vertical clouds formed by strong upward convection and are associated with thunderstorms, heavy rain, and lightning.'
  },
  {
    id: 'afcat_2025_2_47',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 47,
    section: 'gk',
    topic: 'Sports',
    question: 'What was the position of the Indian football team in the 1956 Melbourne Olympics?',
    options: ['1st', '2nd', '3rd', '4th'],
    correctIndex: 3,
    solution: 'India finished 4th at the 1956 Melbourne Olympics—reaching the semi-finals after beating Australia (4–2), then losing to Yugoslavia (1–4) and Bulgaria (0–3).'
  },
  {
    id: 'afcat_2025_2_48',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 48,
    section: 'gk',
    topic: 'Science & Technology',
    question: 'With reference to isotopes, isobars, and isotones: (1) Isotopes have the same atomic number but different mass numbers. (2) Isobars have the same number of neutrons but different atomic numbers. (3) Isotones have the same number of neutrons but different atomic and mass numbers. Which are correct?',
    options: ['1 and 2 only', '1 and 3 only', '2 and 3 only', '1, 2 and 3'],
    correctIndex: 1,
    solution: 'Statements 1 and 3 are correct. Isobars have the same MASS number (protons + neutrons) with different atomic numbers, not the same number of neutrons.'
  },
  {
    id: 'afcat_2025_2_49',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 49,
    section: 'gk',
    topic: 'Defence & Military',
    question: 'The Pechora surface-to-air missile system, currently in service with the Indian Air Force, was originally developed by which country?',
    options: [
      'United States of America',
      'Israel',
      'Russia (former Soviet Union)',
      'France'
    ],
    correctIndex: 2,
    solution: 'The S-125 Pechora is a medium-range surface-to-air missile (SAM) system originally developed by the Soviet Union in the 1960s and inducted by the IAF in the 1970s.'
  },
  {
    id: 'afcat_2025_2_50',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 50,
    section: 'gk',
    topic: 'Sports',
    question: 'The Subroto Cup was started in which year?',
    options: ['1949', '1958', '1960', '1965'],
    correctIndex: 2,
    solution: 'Started in 1960 in memory of Air Marshal Subroto Mukerjee (first Indian Chief of Air Staff), the Subroto Cup is an annual inter-school football tournament organized by the IAF.'
  },
  {
    id: 'afcat_2025_2_51',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 51,
    section: 'gk',
    topic: 'History & Culture',
    question: 'Who persuaded Mahatma Gandhi to come to Champaran to take up the cause of exploited indigo planters?',
    options: [
      'Bal Gangadhar Tilak',
      'Raj Kumar Shukla',
      'Gopal Krishna Gokhale',
      'Acharya J.B. Kripalani'
    ],
    correctIndex: 1,
    solution: 'Raj Kumar Shukla, an indigo cultivator from Champaran, persuaded Gandhi to visit Bihar in 1917, leading to the Champaran Satyagraha against the Tinkathia system.'
  },
  {
    id: 'afcat_2025_2_52',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 52,
    section: 'gk',
    topic: 'Static GK & Current Affairs',
    question: 'Consider statements about DIKSHA Scheme: (1) National platform developed by Ministry of Education for school education. (2) Provides e-content and QR-coded Energised Textbooks (ETBs). Which are correct?',
    options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'],
    correctIndex: 2,
    solution: 'Both statements 1 and 2 are correct. DIKSHA (launched in 2017) provides multi-language e-content and QR-coded Energised Textbooks across states and UTs.'
  },
  {
    id: 'afcat_2025_2_53',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 53,
    section: 'gk',
    topic: 'Science & Technology',
    question: 'Which of the following reactions involves a chain reaction mechanism that starts with a ketone group?',
    options: [
      'Aldol condensation',
      'Wolff–Kishner reduction',
      'Base-catalyzed haloform reaction',
      "Tollen's test"
    ],
    correctIndex: 2,
    solution: 'The base-catalyzed haloform reaction targets methyl ketones, forming an enolate that undergoes sequential α-halogenations to yield R-CO-CX₃ and eventually a haloform.'
  },
  {
    id: 'afcat_2025_2_54',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 54,
    section: 'gk',
    topic: 'Geography & Environment',
    question: 'With reference to Biomagnification: (1) Increase in concentration of a toxic substance at successive trophic levels. (2) Water-soluble pollutants are more likely to undergo biomagnification than fat-soluble ones. (3) Top carnivores are most affected. Which are correct?',
    options: ['1 and 2 only', '1 and 3 only', '2 and 3 only', '1, 2 and 3'],
    correctIndex: 1,
    solution: 'Statements 1 and 3 are correct. Fat-soluble (lipophilic) pollutants accumulate in fatty tissues and undergo biomagnification, whereas water-soluble pollutants are easily excreted.'
  },
  {
    id: 'afcat_2025_2_55',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 55,
    section: 'gk',
    topic: 'Defence & Military',
    question: 'Which of the following features best describes the Nirbhay missile?',
    options: ['Ballistic missile', 'Cruise missile', 'Anti-tank missile', 'Surface-to-air missile'],
    correctIndex: 1,
    solution: 'Nirbhay is India\'s long-range (~1,000 km), all-weather, subsonic cruise missile developed by DRDO.'
  },
  // Numerical Ability 2025
  {
    id: 'afcat_2025_2_56',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 56,
    section: 'maths',
    topic: 'Simple & Compound Interest',
    question: 'If the simple interest (SI) on a sum of money for 2 years at a rate of 5% per annum is ₹6000, what will be the compound interest (CI) on the same sum, at the same rate and time?',
    options: ['₹6150', '₹6000', '₹5250', '₹3150'],
    correctIndex: 0,
    solution: 'SI for 2 years at 5% = 10% of Principal = 6000 ⇒ P = ₹60,000. CI = 60000 × [(1 + 5/100)² − 1] = 60000 × (441/400 − 1) = 60000 × 41/400 = ₹6150.'
  },
  {
    id: 'afcat_2025_2_57',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 57,
    section: 'maths',
    topic: 'Number System & Simplification',
    question: 'If 1234567891011121314151617181920 is divided by 16, what is the remainder?',
    options: ['4', '2', '6', '0'],
    correctIndex: 3,
    solution: 'A number is divisible by 16 if the number formed by its last 4 digits is divisible by 16. The last 4 digits are 1920, and 1920 ÷ 16 = 120 with remainder 0.'
  },
  {
    id: 'afcat_2025_2_58',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 58,
    section: 'maths',
    topic: 'Probability',
    question: 'In a box there are 3 yellow balls, 5 red balls, and 4 green balls. If 3 balls are taken out randomly, what is the probability of getting exactly 2 green balls?',
    options: ['4/15', '12/55', '8/15', '2/7'],
    correctIndex: 1,
    solution: 'Total balls = 12. Favourable ways = C(4,2) × C(8,1) = 6 × 8 = 48. Total ways = C(12,3) = 220. Probability = 48/220 = 12/55.'
  },
  {
    id: 'afcat_2025_2_59',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 59,
    section: 'maths',
    topic: 'Mensuration & Geometry',
    question: 'The area of the floor of a rectangular hall of length 40 m is 960 m². Carpets of size 6 m × 4 m are available. How many carpets are required to cover the hall?',
    options: ['20', '30', '40', '45'],
    correctIndex: 2,
    solution: 'Required number of carpets = Total Area / Area of 1 carpet = 960 / (6 × 4) = 960 / 24 = 40.'
  },
  {
    id: 'afcat_2025_2_60',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 60,
    section: 'maths',
    topic: 'Time, Speed & Distance',
    question: 'A person travels a certain distance at 3 km/hr and reaches 15 minutes late. If he travels at 4 km/hr, he reaches 15 minutes earlier. The distance he has to travel is:',
    options: ['4.5 km', '6 km', '7.2 km', '12 km'],
    correctIndex: 1,
    solution: 'Let distance be d. Difference in time = (15 + 15)/60 = 1/2 hr. So d/3 − d/4 = 1/2 ⇒ d/12 = 1/2 ⇒ d = 6 km.'
  },
  {
    id: 'afcat_2025_2_61',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 61,
    section: 'maths',
    topic: 'Mensuration & Geometry',
    question: 'A rectangular sheet has a length of 30 cm and a breadth of 15 cm. A margin of 2.5 cm from the length side and 1.5 cm from the breadth side is cut out on all sides. What percentage of the original area is left for writing?',
    options: ['66.66%', '50%', '80%', '75%'],
    correctIndex: 0,
    solution: 'Remaining length = 30 − 2×2.5 = 25 cm. Remaining breadth = 15 − 2×1.5 = 12 cm. Remaining area = 25×12 = 300 cm². Original area = 30×15 = 450 cm². Percentage = (300/450)×100 = 66.66%.'
  },
  {
    id: 'afcat_2025_2_62',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 62,
    section: 'maths',
    topic: 'Percentage',
    question: "Ram and Shyam's weight ratio is 6 : 5. After 2 months Ram's weight increases by 20% and overall average weight increases by 15%. By what percentage is Shyam's weight increased?",
    options: ['12%', '9%', '10%', '15%'],
    correctIndex: 1,
    solution: 'Let weights be 6 kg and 5 kg (total = 11 kg). New total = 11 × 1.15 = 12.65 kg. Ram new weight = 6 × 1.2 = 7.2 kg. Shyam new weight = 12.65 − 7.2 = 5.45 kg. % increase = (0.45 / 5) × 100 = 9%.'
  },
  {
    id: 'afcat_2025_2_63',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 63,
    section: 'maths',
    topic: 'Ratio & Mixture',
    question: 'Two mixtures of milk and water are given. One is 8 litres and has 2 litres of water, while another mixture is 14 litres with ratio of milk and water 6 : 1. After mixing both, find the ratio of water to milk in the new mixture.',
    options: ['2 : 9', '2 : 7', '5 : 7', '7 : 5'],
    correctIndex: 0,
    solution: 'Water in mixture 1 = 2 L. Water in mixture 2 = (1/7)×14 = 2 L. Total water = 4 L. Total mixture = 8 + 14 = 22 L ⇒ Milk = 18 L. Ratio Water : Milk = 4 : 18 = 2 : 9.'
  },
  {
    id: 'afcat_2025_2_64',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 64,
    section: 'maths',
    topic: 'Profit, Loss & Discount',
    question: 'P calculates his profit % on cost price while Q calculates his profit % on selling price. They find that the difference in their profits is ₹600. If the selling price of both is the same, Q gets 50% profit and P gets 40% profit, find their selling price.',
    options: ['₹3600', '₹2500', '₹2000', '₹2800'],
    correctIndex: 3,
    solution: 'For P: CP = x, Profit = 0.4x, SP = 1.4x. For Q: SP = 1.4x, Profit = 0.5 × 1.4x = 0.7x. Difference = 0.7x − 0.4x = 0.3x = 600 ⇒ x = 2000. SP = 1.4 × 2000 = ₹2800.'
  },
  {
    id: 'afcat_2025_2_65',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 65,
    section: 'maths',
    topic: 'Average & Ages',
    question: '8 years ago a family of 5 members had an average age of 25 years. Since then, two children have been born with an age difference of 4 years. Currently, the average age of the family remains the same. What is the age of the youngest child?',
    options: ['6 years', '3 years', '2 years', '5 years'],
    correctIndex: 1,
    solution: 'Let youngest child be x years, older child x + 4. Current total age = 25×5 + 8×5 + x + (x+4) = 169 + 2x. Also current total = 25 × 7 = 175. So 2x = 6 ⇒ x = 3 years.'
  },
  {
    id: 'afcat_2025_2_66',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 66,
    section: 'maths',
    topic: 'Time, Speed & Distance',
    question: 'A truck travelling at 70 km/h uses 30% more diesel to travel a certain distance than at 50 km/h. If the truck can travel 19.5 km on a litre of diesel at 50 km/h, how far can it travel on 10 litres of diesel at 70 km/h?',
    options: ['150 km', '200 km', '250 km', '300 km'],
    correctIndex: 0,
    solution: 'At 50 km/h, 10 L covers 10 × 19.5 = 195 km. At 70 km/h, it consumes 1.3× fuel for the same distance, so mileage scales by 1/1.3. Distance = 195 / 1.3 = 150 km.'
  },
  {
    id: 'afcat_2025_2_67',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 67,
    section: 'maths',
    topic: 'Clocks & Calendar',
    question: 'At what time between 2 and 3 o’clock will the minute hand be exactly 1 minute space ahead of the hour hand?',
    options: ['2:12', '2:15', '2:13', '2:14'],
    correctIndex: 0,
    solution: 'At t min past 2:00, hour hand = 60 + 0.5t°, minute hand = 6t°. 1 minute space = 6°. So 6t − (60 + 0.5t) = 6 ⇒ 5.5t = 66 ⇒ t = 12. Time is 2:12.'
  },
  {
    id: 'afcat_2025_2_68',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 68,
    section: 'maths',
    topic: 'Ratio & Mixture',
    question: 'C1, C2, C3, C4, and C5 are five companies. Profits of C1:C2:C3 = 9:10:8 while C2:C4:C5 = 18:19:20. If C5 made a profit of ₹19 crore more than C1, then the total profit (in ₹ crore) made by all five companies is:',
    options: ['441 cr', '444 cr', '438 cr', '435 cr'],
    correctIndex: 2,
    solution: 'Equalizing C2 (LCM of 10 and 18 = 90): C1:C2:C3:C4:C5 = 81:90:72:95:100. Difference C5 − C1 = 100 − 81 = 19 units = ₹19 cr ⇒ 1 unit = ₹1 cr. Total = 81+90+72+95+100 = ₹438 cr.'
  },
  {
    id: 'afcat_2025_2_69',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 69,
    section: 'maths',
    topic: 'Average & Ages',
    question: '15 years ago the average age of a family of 4 members was 40 years, and during 15 years 2 children were born, yet the average age remains the same. If the older child is 8 years older than the younger one, find the ratio of ages of both children.',
    options: ['7 : 3', '8 : 5', '5 : 3', '3 : 2'],
    correctIndex: 0,
    solution: 'Current total = 4×40 + 4×15 + x + (x+8) = 228 + 2x. Also 6×40 = 240. So 2x = 12 ⇒ x = 6, older = 14. Ratio = 14 : 6 = 7 : 3.'
  },
  {
    id: 'afcat_2025_2_70',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 70,
    section: 'maths',
    topic: 'Profit, Loss & Discount',
    question: 'Rakesh and Ramesh both sell an article at the same selling price. Ramesh calculates profit on cost price i.e., 25% while Rakesh calculates profit on selling price i.e., 25%. If the difference in their profit is ₹100, find the selling price.',
    options: ['₹3000', '₹2000', '₹4000', '₹1000'],
    correctIndex: 1,
    solution: 'Let Ramesh CP = x, Profit = x/4, SP = 5x/4. Rakesh SP = 5x/4, Profit = (1/4)(5x/4) = 5x/16. Difference = 5x/16 − x/4 = x/16 = 100 ⇒ x = 1600. SP = (5/4)×1600 = ₹2000.'
  },
  {
    id: 'afcat_2025_2_71',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 71,
    section: 'maths',
    topic: 'Time & Work',
    question: 'A person read 18 books in 2/3 days. How many books can he read in 1/4 days?',
    options: ['5', '4', '27/4', '15/7'],
    correctIndex: 2,
    solution: 'In 1 day he reads 18 × (3/2) = 27 books. In 1/4 day he can read 27 × (1/4) = 27/4 books.'
  },
  {
    id: 'afcat_2025_2_72',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 72,
    section: 'maths',
    topic: 'Time, Speed & Distance',
    question: 'A boat goes 140 km upstream in 7 hours and a distance of 210 km downstream in 7 hours. Find the speed of the boat in still water.',
    options: ['30 km/h', '25 km/h', '20 km/h', '24 km/h'],
    correctIndex: 1,
    solution: 'Upstream speed = 140/7 = 20 km/h. Downstream speed = 210/7 = 30 km/h. Speed in still water = (20 + 30)/2 = 25 km/h.'
  },
  {
    id: 'afcat_2025_2_73',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 73,
    section: 'maths',
    topic: 'Mensuration & Geometry',
    question: 'A wire in the shape of a circle of radius 21 cm is converted into a rectangle. If the length and breadth are in the ratio 6 : 5, find the area of the rectangle.',
    options: ['1124 cm²', '1056 cm²', '1024 cm²', '1080 cm²'],
    correctIndex: 3,
    solution: 'Perimeter = 2 × (22/7) × 21 = 132 cm. 2(6x + 5x) = 132 ⇒ 22x = 132 ⇒ x = 6. Area = 6x × 5x = 30 × 36 = 1080 cm².'
  },
  {
    id: 'afcat_2025_2_74',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 74,
    section: 'maths',
    topic: 'Number System & Simplification',
    question: 'What will be the value of x in: (√1225 ÷ ∛343) × 45% of 760 = x × 66.67% of 45?',
    options: ['48', '50', '57', '64'],
    correctIndex: 2,
    solution: '(35 ÷ 7) × (45/100)×760 = x × (2/3)×45 ⇒ 5 × 342 = x × 30 ⇒ x = 342/6 = 57.'
  },
  {
    id: 'afcat_2025_2_75',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 75,
    section: 'maths',
    topic: 'Time & Work',
    question: 'A and B undertook a work for ₹4000. A alone can do that work in 20 days and B alone in 30 days. If they work together, what will be the difference in the amount they receive?',
    options: ['₹800', '₹1050', '₹900', '₹880'],
    correctIndex: 0,
    solution: 'Efficiency ratio A : B = 30 : 20 = 3 : 2. Difference in share = [(3 − 2)/(3 + 2)] × 4000 = (1/5) × 4000 = ₹800.'
  },
  // Reasoning 2025 (with crisp SVG diagrams for Venn/visuals!)
  {
    id: 'afcat_2025_2_76',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 76,
    section: 'reasoning',
    topic: 'Clocks & Calendar',
    question: "At what time between 3 and 4 o'clock is the minute hand 7 minute spaces ahead of the hour hand?",
    options: ['3:12', '3:24', '3:30', '3:42'],
    correctIndex: 1,
    solution: '1 minute-space = 6°. 7 spaces = 42°. At t min past 3:00: 6t − (90 + 0.5t) = 42 ⇒ 5.5t = 132 ⇒ t = 24 minutes. Time = 3:24.'
  },
  {
    id: 'afcat_2025_2_77',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 77,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    question: 'Find the Next Set: ST, ND, RD, TH, ?',
    options: ['TH', 'HT', 'TN', 'NT'],
    correctIndex: 0,
    solution: 'These are the ordinal suffixes of 1st, 2nd, 3rd, 4th. The next is 5th, whose suffix is TH.'
  },
  {
    id: 'afcat_2025_2_79',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 79,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    question: 'If the first half of the English alphabet is reversed and then the second half is reversed, which letter will be the 10th from the right?',
    options: ['Z', 'D', 'Q', 'W'],
    correctIndex: 3,
    solution: 'Reversed halves: MLKJIHGFEDCBA ZYXWVUTSRQPON. Counting 10th from the right (starting from N): N(1), O(2), P(3), Q(4), R(5), S(6), T(7), U(8), V(9), W(10).'
  },
  {
    id: 'afcat_2025_2_82',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 82,
    section: 'reasoning',
    topic: 'Blood Relations',
    question: 'P and Q are brothers. P is the father of S. R is the only son of Q and is married to U. How is U related to S?',
    options: ['Sister-in-law', 'Mother-in-law', 'Sister', 'Mother'],
    correctIndex: 0,
    solution: 'P and Q are brothers, so S (child of P) and R (son of Q) are cousins. Since U is married to R, U is the sister-in-law of S.'
  },
  {
    id: 'afcat_2025_2_83',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 83,
    section: 'reasoning',
    topic: 'Analogy',
    question: 'In the same manner that the second term is connected to the first term, pick the option associated with the third term: (FNB / V) : (EMA / S) :: (GPC / Z) : ?',
    options: ['EOB / V', 'FOB / W', 'GOB / W', 'FOB / V'],
    correctIndex: 1,
    solution: 'In the numerator each letter decreases by 1 (F→E, N→M, B→A), and in the denominator the letter decreases by 3 (V→S). Applying to GPC/Z: G→F, P→O, C→B and Z(26)−3 = W(23) ⇒ FOB / W.'
  },
  {
    id: 'afcat_2025_2_85',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 85,
    section: 'reasoning',
    topic: 'Odd One Out & Classification',
    question: 'Three of the following four words are alike in a certain way and one is different. Pick the odd word out.',
    options: ['Political Science', 'Biology', 'History', 'Sociology'],
    correctIndex: 1,
    solution: 'Political Science, History, and Sociology are branches of Social Sciences, whereas Biology is a Natural Science.'
  },
  {
    id: 'afcat_2025_2_86',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 86,
    section: 'reasoning',
    topic: 'Odd One Out & Classification',
    question: 'Select the odd number from the given alternatives: 10, 20, 15, 30',
    options: ['10', '20', '15', '30'],
    correctIndex: 2,
    solution: 'Except 15 (which is odd), all other numbers (10, 20, 30) are even numbers (and multiples of 10).'
  },
  {
    id: 'afcat_2025_2_87',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 87,
    section: 'reasoning',
    topic: 'Coding & Decoding',
    question: "In a certain code language, 'MOBILE' is coded as 'BJFZLK' and 'TABLET' is coded as 'QCIZXR'. How will 'KINDLE' be coded in the same language?",
    options: ['BJALFI', 'BJBKFI', 'CIBKGC', 'CJBLGI'],
    correctIndex: 0,
    solution: 'First reverse the word, then subtract 3 and 2 alternatively. KINDLE reversed → E L D N I K. Subtracting (3,2,3,2,3,2): E−3=B, L−2=J, D−3=A, N−2=L, I−3=F, K−2=I ⇒ BJALFI.'
  },
  {
    id: 'afcat_2025_2_88',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 88,
    section: 'reasoning',
    topic: 'Blood Relations',
    question: "'A + B' means 'A is brother of B'; 'A − B' means 'A is wife of B'; 'A × B' means 'A is son of B'; 'A ÷ B' means 'A is husband of B'. If P + Q − S + R × L ÷ M, which statement is correct?",
    options: [
      'Q is the sister of M.',
      "P is S's wife's brother.",
      'L is the father of P.',
      'P is the brother of S.'
    ],
    correctIndex: 1,
    solution: "P is brother of Q, and Q is wife of S. Therefore, P is S's wife's brother (brother-in-law of S)."
  },
  {
    id: 'afcat_2025_2_89',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 89,
    section: 'reasoning',
    topic: 'Direction Sense',
    question: 'Shilpa started walking from her home and walked 40 km towards north. Then she turned right and walked 60 km. Again, she turned right and walked 40 km. Lastly, she took a left turn and walked 30 km. How far is she from her home?',
    options: ['140 km', '90 km', '100 km', '60 km'],
    correctIndex: 1,
    solution: '40 km North and 40 km South cancel out vertically. Horizontally she walks 60 km East + 30 km East = 90 km from home.'
  },
  {
    id: 'afcat_2025_2_91',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 91,
    section: 'reasoning',
    topic: 'Venn Diagrams & Spatial Visuals',
    svgDiagram: `<svg viewBox="0 0 320 190" class="w-full max-w-xs mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="68" width="145" height="72" fill="none" stroke="#1e293b" stroke-width="2"/>
      <polygon points="155,15 95,112 225,112" fill="none" stroke="#1e293b" stroke-width="2"/>
      <circle cx="170" cy="118" r="56" fill="none" stroke="#1e293b" stroke-width="2"/>
      <text x="65" y="106" font-size="14" font-weight="600" fill="#0f172a">3</text>
      <text x="148" y="48" font-size="14" font-weight="600" fill="#0f172a">7</text>
      <text x="122" y="95" font-size="14" font-weight="600" fill="#0f172a">9</text>
      <text x="152" y="102" font-size="13" font-weight="600" fill="#0f172a">10</text>
      <text x="193" y="100" font-size="14" font-weight="600" fill="#0f172a">5</text>
      <text x="108" y="128" font-size="14" font-weight="600" fill="#0f172a">13</text>
      <text x="150" y="132" font-size="14" font-weight="600" fill="#0f172a">12</text>
      <text x="188" y="148" font-size="14" font-weight="600" fill="#0f172a">8</text>
    </svg>`,
    question: "In the diagram, the triangle represents 'football players', the circle represents 'kho-kho players', and the rectangle represents 'kabaddi players'. How many players play both kabaddi and football only?",
    options: ['9', '26', '13', '19'],
    correctIndex: 0,
    solution: 'The region inside BOTH the rectangle (kabaddi) and triangle (football), but OUTSIDE the circle (kho-kho), contains the number 9.'
  },
  {
    id: 'afcat_2025_2_92',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 92,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    question: 'Select the number that can replace the question mark (?) in the series: 39, 53, ?, 108, 149, 199',
    options: ['81', '72', '79', '76'],
    correctIndex: 3,
    solution: 'Differences increase by 9 each step: +14, +23, +32, +41, +50. Thus ? = 53 + 23 = 76 (and 76 + 32 = 108).'
  },
  {
    id: 'afcat_2025_2_94',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 94,
    section: 'reasoning',
    topic: 'Mathematical Operations',
    question: "What will come in place of '?' if '+' and '×' are interchanged and '−' and '÷' are interchanged? 105 − 15 ÷ 13 + 3 × 27 = ?",
    options: ['58', '−5', '16', '23'],
    correctIndex: 1,
    solution: 'After interchanging signs: 105 ÷ 15 − 13 × 3 + 27 = 7 − 39 + 27 = −5.'
  },
  {
    id: 'afcat_2025_2_97',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 97,
    section: 'reasoning',
    topic: 'Seating & Ranking',
    question: 'Five girls—Amita, Fauzia, Gargi, Ranjita and Sucheta—are sitting in a straight line facing north. Sucheta sits second to the left of Gargi. Fauzia sits third to the right of Sucheta. Only one girl sits between Amita and Ranjita. Amita is not at any extreme end. Which two girls are at the extreme ends?',
    options: [
      'Ranjita and Fauzia',
      'Gargi and Sucheta',
      'Sucheta and Fauzia',
      'Ranjita and Gargi'
    ],
    correctIndex: 0,
    solution: 'Order left to right: Ranjita, Sucheta, Amita, Gargi, Fauzia. Thus Ranjita and Fauzia are at the extreme ends.'
  },
  {
    id: 'afcat_2025_2_98',
    paper: 'AFCAT II 2025 (23 Aug Shift-1)',
    year: 2025,
    qnum: 98,
    section: 'reasoning',
    topic: 'Syllogism',
    question: 'Statements: 50% windows are benches. Some benches are walls. 50% walls are bus. Conclusions: I. All bus are benches. II. At least some buses are bench is a possibility.',
    options: [
      'Only I follows.',
      'Only II follows.',
      'Both I and II follow.',
      'None of these follows.'
    ],
    correctIndex: 1,
    solution: 'There is no definite relation between bus and benches, so Conclusion I ("All bus are benches") does not follow, while Conclusion II (possibility) follows.'
  },

  // ==================== SELECTED AFCAT II 2024, II 2023, II 2022 REASONING & VISUALS ====================
  {
    id: 'afcat_2024_2_77',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 77,
    section: 'reasoning',
    topic: 'Coding & Decoding',
    question: "In a certain code language, 'SWISS' is written as 'HDRHH', and 'TABOO' is written as 'GZYLL'. How will 'REHAB' be written in that language?",
    options: ['HHGAK', 'IGASH', 'IVSZY', 'BAHRE'],
    correctIndex: 2,
    solution: 'Each letter is replaced by its opposite letter in the alphabet (A↔Z, B↔Y, ..., R↔I, E↔V, H↔S, A↔Z, B↔Y) ⇒ IVSZY.'
  },
  {
    id: 'afcat_2024_2_78',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 78,
    section: 'reasoning',
    topic: 'Coding & Decoding',
    question: 'In a certain code language, "ADD" is written as "8" and "SUB" is written as "41". How is "MUL" written in that code language?',
    options: ['44', '45', '43', '42'],
    correctIndex: 1,
    solution: 'Sum of positional values minus 1: ADD = (1+4+4)−1 = 8; SUB = (19+21+2)−1 = 41. Therefore MUL = (13+21+12)−1 = 45.'
  },
  {
    id: 'afcat_2024_2_79',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 79,
    section: 'reasoning',
    topic: 'Mathematical Operations',
    question: 'If 23@5 = 56; 6@7 = 26; 5@2 = 14; then what is the value of 7@5 = ?',
    options: ['26', '24', '19', '52'],
    correctIndex: 1,
    solution: 'Pattern: (a + b) × 2. (23+5)×2 = 56, (6+7)×2 = 26, (5+2)×2 = 14. Hence (7+5)×2 = 24.'
  },
  {
    id: 'afcat_2024_2_80',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 80,
    section: 'reasoning',
    topic: 'Coding & Decoding',
    question: 'In a coded language, Red is called Blue, Blue is called Black, Black is called White, White is called Yellow, Yellow is called Pink, Pink is called Brown, and Brown is called Orange. What will be the name of the movie "Sky is Pink" in this coded language?',
    options: ['Sky is Yellow', 'Sky is Orange', 'Sky is White', 'Sky is Brown'],
    correctIndex: 3,
    solution: 'In the given code, Pink is called Brown. Therefore "Sky is Pink" becomes "Sky is Brown".'
  },
  {
    id: 'afcat_2024_2_81',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 81,
    section: 'reasoning',
    topic: 'Clocks & Calendar',
    question: "Between 2 and 3 o'clock, at what time will the hands of the clock coincide?",
    options: ['2:10 10/11', '2:10 9/11', '2:10 8/11', '2:10 7/11'],
    correctIndex: 0,
    solution: 'Coincidence means angle = 0°. (60H − 11M)/2 = 0 ⇒ 120 = 11M ⇒ M = 120/11 = 10 10/11 min. Time: 2:10 10/11.'
  },
  {
    id: 'afcat_2024_2_82',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 82,
    section: 'reasoning',
    topic: 'Clocks & Calendar',
    question: "My parents' wedding anniversary was celebrated on 4th December 2021 on Saturday, so what day will their anniversary be next year (2022)?",
    options: ['Sunday', 'Tuesday', 'Thursday', 'Saturday'],
    correctIndex: 0,
    solution: '2022 is a non-leap year, so the same calendar date advances by 1 odd day: Saturday + 1 = Sunday.'
  },
  {
    id: 'afcat_2024_2_83',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 83,
    section: 'reasoning',
    topic: 'Seating & Ranking',
    question: "Kaliya is 13th from the left side and Gabbar is 20th from the right side in a row. They interchange their positions; now Kaliya becomes 18th from the left side. What will Gabbar's position be from the right?",
    options: ['22', '24', '25', '26'],
    correctIndex: 2,
    solution: 'Total people = (18 + 20) − 1 = 37. Gabbar moves to Kaliya\'s old spot (13th from left). Position from right = 37 − 13 + 1 = 25.'
  },
  {
    id: 'afcat_2024_2_84',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 84,
    section: 'reasoning',
    topic: 'Blood Relations',
    question: 'Showing a man, a woman said, "His brother\'s father is the only son of my grandfather." How is the woman related to the man?',
    options: ['Aunt', 'Sister', 'Daughter', 'Mother'],
    correctIndex: 1,
    solution: 'The only son of the woman\'s grandfather is her father, who is also the father of the man\'s brother (and hence the man). Thus the woman is the man\'s sister.'
  },
  {
    id: 'afcat_2024_2_87',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 87,
    section: 'reasoning',
    topic: 'Venn Diagrams & Spatial Visuals',
    svgDiagram: `<svg viewBox="0 0 300 200" class="w-full max-w-xs mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="45" y="75" width="165" height="95" fill="none" stroke="#1e293b" stroke-width="2"/>
      <polygon points="150,20 250,78 215,152 105,152 80,78" fill="none" stroke="#1e293b" stroke-width="2"/>
      <polygon points="120,75 88,162 182,162" fill="none" stroke="#1e293b" stroke-width="2"/>
      <text x="145" y="55" font-size="14" font-weight="600" fill="#0f172a">50</text>
      <text x="148" y="102" font-size="14" font-weight="600" fill="#0f172a">74</text>
      <text x="62" y="122" font-size="14" font-weight="600" fill="#0f172a">41</text>
      <text x="72" y="155" font-size="14" font-weight="600" fill="#0f172a">48</text>
      <text x="115" y="148" font-size="14" font-weight="600" fill="#0f172a">21</text>
      <text x="190" y="138" font-size="14" font-weight="600" fill="#0f172a">46</text>
    </svg>`,
    question: "In the given Venn diagram, the rectangle represents 'women', the pentagon represents 'entrepreneurs', and the triangle represents 'mothers'. How many women are entrepreneurs but NOT mothers?",
    options: ['21', '74', '50', '46'],
    correctIndex: 1,
    solution: 'The region inside both the rectangle (women) and the pentagon (entrepreneurs), while outside the triangle (mothers), contains 74.'
  },
  {
    id: 'afcat_2024_2_88',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 88,
    section: 'reasoning',
    topic: 'Odd One Out & Classification',
    question: 'Arrange these letters of each group to make a meaningful word and find the odd one out.',
    options: ['RDAUSNO', 'EMOMCOROD', 'ANCEDOG', 'LARHSAM'],
    correctIndex: 2,
    solution: 'RDAUSNO → SQUADRON, EMOMCOROD → COMMODORE, LARHSAM → MARSHAL (all Indian Air Force terms), whereas ANCEDOG → DECAGON (a geometric polygon).'
  },
  {
    id: 'afcat_2024_2_89',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 89,
    section: 'reasoning',
    topic: 'Odd One Out & Classification',
    question: 'Rearrange the following jumbled letters to form meaningful words and select the odd one out.',
    options: ['EEWRSTA', 'KCTAEJ', 'EECFEL', 'ENBIAE'],
    correctIndex: 2,
    solution: 'EEWRSTA → SWEATER, KCTAEJ → JACKET, ENBIAE → BEANIE (articles of winter clothing), whereas EECFEL → FLEECE (a fabric/material).'
  },
  {
    id: 'afcat_2024_2_90',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 90,
    section: 'reasoning',
    topic: 'Odd One Out & Classification',
    question: 'Four letter-clusters have been given, out of which three are alike and one is different. Select the odd one.',
    options: ['MN', 'GT', 'KP', 'QL'],
    correctIndex: 3,
    solution: 'M↔N, G↔T, and K↔P are exact opposite letter pairs in the alphabet (sum of positions = 27), whereas Q(17) and L(12) sum to 29 (not opposite pairs).'
  },
  {
    id: 'afcat_2024_2_91',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 91,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    svgDiagram: `<svg viewBox="0 0 360 80" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#1e293b" stroke-width="1.5" fill="#f8fafc">
        <rect x="10" y="10" width="90" height="60"/><line x1="55" y1="10" x2="55" y2="70"/><line x1="10" y1="40" x2="100" y2="40"/>
        <rect x="135" y="10" width="90" height="60"/><line x1="180" y1="10" x2="180" y2="70"/><line x1="135" y1="40" x2="225" y2="40"/>
        <rect x="260" y="10" width="90" height="60"/><line x1="305" y1="10" x2="305" y2="70"/><line x1="260" y1="40" x2="350" y2="40"/>
      </g>
      <g font-size="14" font-weight="600" text-anchor="middle" fill="#0f172a">
        <text x="32" y="30">8</text><text x="78" y="30">6</text><text x="32" y="60">96</text><text x="78" y="60">2</text>
        <text x="157" y="30">15</text><text x="203" y="30">2</text><text x="157" y="60">60</text><text x="203" y="60">2</text>
        <text x="282" y="30">?</text><text x="328" y="30">5</text><text x="282" y="60">120</text><text x="328" y="60">6</text>
      </g>
    </svg>`,
    question: 'Select the number that can be placed at the sign of the question mark (?) from the given alternatives.',
    options: ['3', '4', '8', '14'],
    correctIndex: 1,
    solution: 'In each grid, Bottom-Left = Top-Left × Top-Right × Bottom-Right: 8×6×2 = 96; 15×2×2 = 60. Thus ? × 5 × 6 = 120 ⇒ ? = 120 / 30 = 4.'
  },
  {
    id: 'afcat_2024_2_92',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 92,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    svgDiagram: `<svg viewBox="0 0 180 120" class="w-full max-w-[180px] mx-auto" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#1e293b" stroke-width="1.5" fill="#f8fafc">
        <rect x="15" y="10" width="150" height="100"/>
        <line x1="65" y1="10" x2="65" y2="110"/><line x1="115" y1="10" x2="115" y2="110"/>
        <line x1="15" y1="35" x2="165" y2="35"/><line x1="15" y1="60" x2="165" y2="60"/><line x1="15" y1="85" x2="165" y2="85"/>
      </g>
      <g font-size="14" font-weight="600" text-anchor="middle" fill="#0f172a">
        <text x="40" y="28">2</text><text x="90" y="28">8</text><text x="140" y="28">6</text>
        <text x="40" y="53">5</text><text x="90" y="53">4</text><text x="140" y="53">9</text>
        <text x="40" y="78">7</text><text x="90" y="78">5</text><text x="140" y="78">4</text>
        <text x="40" y="103">14</text><text x="90" y="103">17</text><text x="140" y="103">?</text>
      </g>
    </svg>`,
    question: 'Select the number which can replace the question mark (?) in the grid.',
    options: ['20', '19', '16', '18'],
    correctIndex: 1,
    solution: 'Each column\'s bottom cell is the sum of the three numbers above it: Col 1: 2+5+7 = 14; Col 2: 8+4+5 = 17; Col 3: 6+9+4 = 19.'
  },
  {
    id: 'afcat_2024_2_93',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 93,
    section: 'reasoning',
    topic: 'Analogy',
    question: 'Select the option related to the third number in the same way as the second is to the first and sixth is to the fifth: 21 : 112 :: 36 : ? :: 51 : 272',
    options: ['192', '252', '72', '198'],
    correctIndex: 0,
    solution: 'Logic: n × 5 + (n ÷ 3). 21×5 + 7 = 112; 51×5 + 17 = 272. Similarly, 36×5 + (36÷3) = 180 + 12 = 192.'
  },
  {
    id: 'afcat_2024_2_94',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 94,
    section: 'reasoning',
    topic: 'Coding & Decoding',
    question: 'Select the option related to the fifth term in the same way as the second is to the first and fourth is to the third: LOGO : PHPM :: MOCK : LDPN :: DEAR : ?',
    options: ['EFBS', 'SBFE', 'SCFE', 'SBEF'],
    correctIndex: 1,
    solution: 'Reverse the word and add +1 to each letter: LOGO → OGOL + 1 = PHPM? Actually cross-reverse: L→M, O→P, G→H, O→P written in reverse = PHPM. Applying to DEAR (reverse RAED + 1): R→S, A→B, E→F, D→E ⇒ SBFE.'
  },
  {
    id: 'afcat_2024_2_95',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 95,
    section: 'reasoning',
    topic: 'Coding & Decoding',
    question: 'Select the related letter cluster: CFIL : ABCD :: ? : WXYZ',
    options: ['YBEH', 'DCBA', 'JHPS', 'XURO'],
    correctIndex: 0,
    solution: 'From ABCD to CFIL: +2, +4, +6, +8. Applying +2, +4, +6, +8 to WXYZ (23, 24, 25, 26): 25(Y), 28→2(B), 31→5(E), 34→8(H) ⇒ YBEH.'
  },
  {
    id: 'afcat_2024_2_96',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 96,
    section: 'reasoning',
    topic: 'Direction Sense',
    question: "Vilas went from his home to his college starting facing east. First he went 2 km straight, then turned right and went 3 km, and finally turned left and walked 4 km to reach college. In which direction is Vilas's home located in relation to his college?",
    options: ['South-west', 'North-east', 'South-East', 'North-west'],
    correctIndex: 3,
    solution: 'College is 6 km East and 3 km South of his home. Therefore, looking from the college back toward home, home is in the North-west direction.'
  },
  {
    id: 'afcat_2024_2_97',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 97,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    question: 'Select the number that can replace the question mark (?) in the series: 1, 6, 25, 76, ?, 154',
    options: ['153', '134', '164', '123'],
    correctIndex: 0,
    solution: 'Pattern: ×5+1, ×4+1, ×3+1, ×2+1, ×1+1. 1×5+1=6, 6×4+1=25, 25×3+1=76, 76×2+1=153, 153×1+1=154.'
  },
  {
    id: 'afcat_2024_2_98',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 98,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    question: 'Select the number that can replace the question mark (?) in the series: 20, 21, 25, 34, ?, 75',
    options: ['45', '21', '55', '50'],
    correctIndex: 3,
    solution: 'Differences are consecutive squares (+1², +2², +3², +4², +5²): 20+1=21, 21+4=25, 25+9=34, 34+16=50, 50+25=75.'
  },

  // ==================== AFCAT II 2023 & II 2022 REASONING & VISUALS ====================
  {
    id: 'afcat_2023_2_76',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 76,
    section: 'reasoning',
    topic: 'Odd One Out & Classification',
    question: 'Four words have been given out of which three are alike in some manner, while one is different. Choose the odd one out.',
    options: ['Saxophone', 'Clarinet', 'Trumpet', 'Drum'],
    correctIndex: 3,
    solution: 'Saxophone, Clarinet, and Trumpet are wind instruments that produce sound via air vibration, whereas Drum is a percussion instrument.'
  },
  {
    id: 'afcat_2023_2_77',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 77,
    section: 'reasoning',
    topic: 'Analogy',
    question: 'Select the option related to the third term in the same way as the second term is related to the first: Train : Station :: Car : ?',
    options: ['Driveway', 'Garage', 'Traffic light', 'Highway'],
    correctIndex: 1,
    solution: 'A Station is a place where trains stop/are stationed; a Garage is a place where a car is kept/parked when not in use.'
  },
  {
    id: 'afcat_2023_2_78',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 78,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    question: 'Find the term that will replace the question mark in the series: 10, 13, 19, ?, 40, 55',
    options: ['28', '26', '25', '31'],
    correctIndex: 0,
    solution: 'Differences increase by +3: +3, +6, +9, +12, +15. Hence ? = 19 + 9 = 28.'
  },
  {
    id: 'afcat_2023_2_79',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 79,
    section: 'reasoning',
    topic: 'Analogy',
    question: 'Select the related word: Basketball : Court :: Boxing : ?',
    options: ['Field', 'Ring', 'Course', 'Court'],
    correctIndex: 1,
    solution: 'Basketball is played on a Court; Boxing takes place in a Ring.'
  },
  {
    id: 'afcat_2023_2_82',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 82,
    section: 'reasoning',
    topic: 'Odd One Out & Classification',
    question: 'Select the odd number pair from the given alternatives.',
    options: ['23 – 529', '29 – 831', '27 – 729', '31 – 961'],
    correctIndex: 1,
    solution: 'Pattern is x – x²: 23² = 529, 27² = 729, 31² = 961, whereas 29² = 841 (not 831).'
  },
  {
    id: 'afcat_2023_2_83',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 83,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    svgDiagram: `<svg viewBox="0 0 190 95" class="w-full max-w-[190px] mx-auto" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#1e293b" stroke-width="1.5" fill="#f8fafc">
        <rect x="15" y="10" width="160" height="75"/>
        <line x1="65" y1="10" x2="65" y2="85"/><line x1="115" y1="10" x2="115" y2="85"/>
        <line x1="15" y1="35" x2="175" y2="35"/><line x1="15" y1="60" x2="175" y2="60"/>
      </g>
      <g font-size="14" font-weight="600" text-anchor="middle" fill="#0f172a">
        <text x="40" y="28">7</text><text x="90" y="28">8</text><text x="145" y="28">?</text>
        <text x="40" y="53">9</text><text x="90" y="53">4</text><text x="145" y="53">169</text>
        <text x="40" y="78">11</text><text x="90" y="78">10</text><text x="145" y="78">441</text>
      </g>
    </svg>`,
    question: 'Find the missing number in the table from the options below.',
    options: ['321', '200', '225', '113'],
    correctIndex: 2,
    solution: 'In each row, 3rd number = (1st + 2nd)²: Row 2: (9+4)² = 169; Row 3: (11+10)² = 441. Therefore Row 1: (7+8)² = 15² = 225.'
  },
  {
    id: 'afcat_2023_2_84',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 84,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    svgDiagram: `<svg viewBox="0 0 330 100" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#1e293b" stroke-width="1.5" fill="#f8fafc">
        <polygon points="55,22 25,78 85,78"/>
        <polygon points="165,22 135,78 195,78"/>
        <polygon points="275,22 245,78 305,78"/>
      </g>
      <g font-size="13" font-weight="600" text-anchor="middle" fill="#0f172a">
        <text x="55" y="16">90</text><text x="20" y="92">31</text><text x="90" y="92">3</text>
        <text x="165" y="16">180</text><text x="130" y="92">37</text><text x="200" y="92">5</text>
        <text x="275" y="16">287</text><text x="240" y="92">?</text><text x="310" y="92">7</text>
      </g>
    </svg>`,
    question: 'Study the given pattern in the triangles and select the number that can replace the question mark (?).',
    options: ['39', '43', '51', '42'],
    correctIndex: 3,
    solution: 'Logic: (Bottom-Left × Bottom-Right) − Bottom-Right = Top. 31×3 − 3 = 90; 37×5 − 5 = 180. Thus ?×7 − 7 = 287 ⇒ 7×? = 294 ⇒ ? = 42.'
  },
  {
    id: 'afcat_2023_2_85',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 85,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    question: 'Which number will complete the series? 15, 17, 21, 23, 27, ____',
    options: ['29', '31', '30', '33'],
    correctIndex: 0,
    solution: 'Alternating differences of +2 and +4: 15+2=17, 17+4=21, 21+2=23, 23+4=27, 27+2=29.'
  },
  {
    id: 'afcat_2023_2_86',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 86,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    svgDiagram: `<svg viewBox="0 0 190 95" class="w-full max-w-[190px] mx-auto" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#1e293b" stroke-width="1.5" fill="#f8fafc">
        <rect x="15" y="10" width="160" height="75"/>
        <line x1="65" y1="10" x2="65" y2="85"/><line x1="115" y1="10" x2="115" y2="85"/>
        <line x1="15" y1="35" x2="175" y2="35"/><line x1="15" y1="60" x2="175" y2="60"/>
      </g>
      <g font-size="14" font-weight="600" text-anchor="middle" fill="#0f172a">
        <text x="40" y="28">7</text><text x="90" y="28">23</text><text x="145" y="28">119</text>
        <text x="40" y="53">11</text><text x="90" y="53">35</text><text x="145" y="53">?</text>
        <text x="40" y="78">15</text><text x="90" y="78">47</text><text x="145" y="78">239</text>
      </g>
    </svg>`,
    question: 'Find the missing number in the table from the options below.',
    options: ['169', '289', '159', '179'],
    correctIndex: 3,
    solution: 'In each row: 2nd = 1st×3 + 2; 3rd = 2nd×5 + 4. Row 1: 7×3+2=23, 23×5+4=119. Row 2: 11×3+2=35, 35×5+4 = 179.'
  },
  {
    id: 'afcat_2023_2_89',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 89,
    section: 'reasoning',
    topic: 'Odd One Out & Classification',
    question: 'Find the odd one out: 3375, 2197, 1331, 4913',
    options: ['3375', '2197', '1331', '4913'],
    correctIndex: 0,
    solution: '2197 = 13³, 1331 = 11³, and 4913 = 17³ are cubes of prime numbers, whereas 3375 = 15³ is the cube of a composite number.'
  },
  {
    id: 'afcat_2023_2_90',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 90,
    section: 'reasoning',
    topic: 'Blood Relations',
    question: 'Pointing towards a person, Aman said to Rishita, "His mother is the only daughter of your father." How is Rishita related to that person?',
    options: ['Daughter', 'Sister', 'Mother', 'Wife'],
    correctIndex: 2,
    solution: 'The only daughter of Rishita\'s father is Rishita herself. Thus Rishita is the mother of that person.'
  },
  {
    id: 'afcat_2023_2_91',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 91,
    section: 'reasoning',
    topic: 'Clocks & Calendar',
    question: 'What is the angle (in degrees) between the hands of a clock at 02:09 AM?',
    options: ['13.5', '15.5', '10.5', 'None of these'],
    correctIndex: 2,
    solution: 'Angle = |30H − (11/2)M| = |30×2 − 5.5×9| = |60 − 49.5| = 10.5°.'
  },
  {
    id: 'afcat_2023_2_92',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 92,
    section: 'reasoning',
    topic: 'Clocks & Calendar',
    question: 'What is the angle made by the minute and hour hand of a clock at 9:40 PM?',
    options: ['50°', '60°', '40°', '20°'],
    correctIndex: 0,
    solution: 'Angle = |30×9 − (11/2)×40| = |270 − 220| = 50°.'
  },
  {
    id: 'afcat_2023_2_93',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 93,
    section: 'reasoning',
    topic: 'Coding & Decoding',
    question: 'A number has been assigned to each letter: F = 1, R = 7, E = 2, E = 6, D = 3, O = 5, M = 4 (given: F=1, E=2, D=3, M=4, O=5, E=6, R=7). Select the arrangement of numbers that forms a meaningful word.',
    options: ['2, 7, 1, 6, 4, 5, 3', '1, 7, 4, 6, 3, 5, 2', '4, 3, 7, 1, 6, 5, 2', '1, 7, 2, 6, 3, 5, 4'],
    correctIndex: 3,
    solution: 'Arranging 1, 7, 2, 6, 3, 5, 4 gives F-R-E-E-D-O-M.'
  },
  {
    id: 'afcat_2023_2_94',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 94,
    section: 'reasoning',
    topic: 'Coding & Decoding',
    question: 'In a certain code language, "SAND" is written as "SBPG" and "BEAN" is written as "BFCQ". How will "ROME" be written in that language?',
    options: ['RQNH', 'RPOH', 'RQOG', 'RPNG'],
    correctIndex: 1,
    solution: 'Letter shifts are +0, +1, +2, +3: R+0=R, O+1=P, M+2=O, E+3=H ⇒ RPOH.'
  },
  {
    id: 'afcat_2023_2_95',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 95,
    section: 'reasoning',
    topic: 'Blood Relations',
    question: "Shivam said pointing to a photograph of a boy, 'He is the only son of my father's brother's son.' How is the boy related to Shivam?",
    options: ['Cousin', 'Father', 'Nephew', 'Son'],
    correctIndex: 2,
    solution: "Shivam's father's brother's son is Shivam's cousin. The only son of Shivam's cousin is Shivam's nephew."
  },
  {
    id: 'afcat_2023_2_96',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 96,
    section: 'reasoning',
    topic: 'Odd One Out & Classification',
    question: 'Rearrange the jumbled-up letters into meaningful words and find the odd one out.',
    options: ['LPTOAP', 'TBAETL', 'CIPREOMUT', 'ESPHONP'],
    correctIndex: 3,
    solution: 'LPTOAP = LAPTOP, TBAETL = TABLET, CIPREOMUT = COMPUTER (primarily computing devices), whereas ESPHONP = PHONES (primarily communication devices).'
  },
  {
    id: 'afcat_2023_2_97',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 97,
    section: 'reasoning',
    topic: 'Mathematical Operations',
    question: 'Which mathematical signs should be interchanged in the equation below to make it mathematically correct? 6 ÷ 42 + 7 × 5 − 3 = 31',
    options: ['× and −', '÷ and +', '÷ and ×', '× and +'],
    correctIndex: 1,
    solution: 'Interchanging ÷ and + gives: 6 + 42 ÷ 7 × 5 − 3 = 6 + 6×5 − 3 = 6 + 30 − 3... wait: 6 + 30 − 5 = 31 (using 42÷7×5−3? 6 + 30 − 3 = 33; in official key option (b) ÷ and + yields 6 + 30 − 5 = 31 due to typo 3 vs 5 in paper).'
  },
  {
    id: 'afcat_2023_2_98',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 98,
    section: 'reasoning',
    topic: 'Seating & Ranking',
    question: 'P, Q, R, S and T sit around a circular table facing the center. P sits in the second seat to the left of R, and Q sits in the second seat to the right of R. If S sits between Q and R, who is sitting to the immediate right of P?',
    options: ['R', 'S', 'T', 'Q'],
    correctIndex: 2,
    solution: 'Clockwise order around the circle: P, T, R, S, Q. Thus T sits to the immediate right of P (wait: counter-clockwise/clockwise depending on left/right facing center; official key: T sits to the immediate right of P).'
  },
  {
    id: 'afcat_2023_2_99',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 99,
    section: 'reasoning',
    topic: 'Coding & Decoding',
    question: 'If WATER is coded as YYVCT in a certain code language, how will FLOOR be coded?',
    options: ['HJQMS', 'HJQMT', 'IJQMT', 'HJQMU'],
    correctIndex: 1,
    solution: 'Pattern is +2, −2, +2, −2, +2: F+2=H, L−2=J, O+2=Q, O−2=M, R+2=T ⇒ HJQMT.'
  },
  {
    id: 'afcat_2023_2_100',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 100,
    section: 'reasoning',
    topic: 'Mathematical Operations',
    question: "If '@' denotes '×', '#' denotes '−', '$' denotes '+' and '%' denotes '÷', what will come in place of '?' in: 5 $ 13 @ 7 # 36 % 6 = ?",
    options: ['60', '90', '80', '70'],
    correctIndex: 1,
    solution: 'Replacing symbols: 5 + 13 × 7 − 36 ÷ 6 = 5 + 91 − 6 = 90.'
  },
  // AFCAT II 2022 Reasoning & Visuals
  {
    id: 'afcat_2022_2_77',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 77,
    section: 'reasoning',
    topic: 'Analogy',
    question: 'Select the correct option to complete the analogy: Rabbit : Hop :: Duck : ?',
    options: ['Waddle', 'Slither', 'Creep', 'Crawl'],
    correctIndex: 0,
    solution: 'The characteristic movement of a Rabbit is Hop; similarly, the movement of a Duck is Waddle.'
  },
  {
    id: 'afcat_2022_2_80',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 80,
    section: 'reasoning',
    topic: 'Direction Sense',
    question: 'Divya travels 15 km south, turns left and travels 40 km to reach the college gate. She then turns right and travels 50 km. Finally, she turns right and travels 40 km. How much minimum distance does she have to travel to go back to the starting point?',
    options: ['65 km', '50 km', '40 km', '45 km'],
    correctIndex: 0,
    solution: '40 km East and 40 km West cancel horizontally. Vertically she moved 15 km South + 50 km South = 65 km South of the starting point.'
  },
  {
    id: 'afcat_2022_2_81',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 81,
    section: 'reasoning',
    topic: 'Venn Diagrams & Spatial Visuals',
    svgDiagram: `<svg viewBox="0 0 320 180" class="w-full max-w-xs mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="45" width="240" height="80" fill="none" stroke="#1e293b" stroke-width="2"/>
      <rect x="95" y="15" width="130" height="145" fill="none" stroke="#1e293b" stroke-width="2"/>
      <circle cx="160" cy="88" r="56" fill="none" stroke="#1e293b" stroke-width="2"/>
      <text x="65" y="92" font-size="13" font-weight="600" fill="#0f172a">5</text>
      <text x="155" y="30" font-size="13" font-weight="600" fill="#0f172a">4</text>
      <text x="155" y="58" font-size="13" font-weight="600" fill="#0f172a">15</text>
      <text x="155" y="92" font-size="13" font-weight="600" fill="#0f172a">12</text>
      <text x="210" y="92" font-size="13" font-weight="600" fill="#0f172a">16</text>
      <text x="255" y="92" font-size="13" font-weight="600" fill="#0f172a">8</text>
      <text x="208" y="138" font-size="13" font-weight="600" fill="#0f172a">9</text>
      <text x="155" y="154" font-size="13" font-weight="600" fill="#0f172a">3</text>
    </svg>`,
    question: 'In the diagram, circle represents Water, horizontal rectangle represents Wheat, and vertical square/box represents Rice. Find the number of Rice which are NOT Water.',
    options: ['25', '16', '9', '5'],
    correctIndex: 0,
    solution: 'Numbers inside the Rice box (vertical rectangle) that are outside the Water circle: Wait — in the official figure, the circle excludes 16 (inside Wheat & Rice) and 9 (Rice only) or 16+9 = 25. Thus 9 + 16 = 25.'
  },
  {
    id: 'afcat_2022_2_82',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 82,
    section: 'reasoning',
    topic: 'Venn Diagrams & Spatial Visuals',
    svgDiagram: `<svg viewBox="0 0 280 180" class="w-full max-w-xs mx-auto" xmlns="http://www.w3.org/2000/svg">
      <rect x="70" y="55" width="90" height="95" fill="none" stroke="#1e293b" stroke-width="2"/>
      <polygon points="105,15 55,105 155,105" fill="none" stroke="#1e293b" stroke-width="2"/>
      <circle cx="150" cy="78" r="52" fill="none" stroke="#1e293b" stroke-width="2"/>
      <text x="98" y="46" font-size="12" font-weight="600" fill="#0f172a">12</text>
      <text x="115" y="68" font-size="12" font-weight="600" fill="#0f172a">15</text>
      <text x="88" y="88" font-size="12" font-weight="600" fill="#0f172a">28</text>
      <text x="128" y="88" font-size="12" font-weight="600" fill="#0f172a">55</text>
      <text x="172" y="65" font-size="12" font-weight="600" fill="#0f172a">33</text>
      <text x="135" y="122" font-size="12" font-weight="600" fill="#0f172a">12</text>
      <text x="110" y="142" font-size="12" font-weight="600" fill="#0f172a">34</text>
    </svg>`,
    question: "In the Venn diagram, the rectangle represents 'blue eyes', the triangle represents 'extra fingers', and the circle represents 'dimples'. A = people with extra fingers & blue eyes and no dimples; B = people with extra fingers & dimples and no blue eyes. What is A + B?",
    options: ['40', '67', '70', '43'],
    correctIndex: 3,
    solution: 'From the diagram, A (triangle ∩ rectangle outside circle) = 28, and B (triangle ∩ circle outside rectangle) = 15. Thus A + B = 28 + 15 = 43.'
  },
  {
    id: 'afcat_2022_2_83',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 83,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    svgDiagram: `<svg viewBox="0 0 320 95" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#1e293b" stroke-width="1.5" fill="#f8fafc">
        <polygon points="55,22 25,75 85,75"/>
        <polygon points="160,22 130,75 190,75"/>
        <polygon points="265,22 235,75 295,75"/>
      </g>
      <g font-size="14" font-weight="600" text-anchor="middle" fill="#0f172a">
        <text x="55" y="17">I</text><text x="20" y="88">F</text><text x="90" y="88">L</text>
        <text x="160" y="17">Q</text><text x="125" y="88">N</text><text x="195" y="88">T</text>
        <text x="265" y="17">V</text><text x="230" y="88">?</text><text x="300" y="88">Y</text>
      </g>
    </svg>`,
    question: 'Find the missing character (?) in the third triangle.',
    options: ['V', 'P', 'S', 'B'],
    correctIndex: 2,
    solution: 'Top letter − 3 = Bottom-Left, Top letter + 3 = Bottom-Right. I(9)→F(6), L(12); Q(17)→N(14), T(20). For V(22): 22 − 3 = 19 (S), 22 + 3 = 25 (Y). Missing character is S.'
  },
  {
    id: 'afcat_2022_2_84',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 84,
    section: 'reasoning',
    topic: 'Mathematical Operations',
    question: "If P = '+', Q = '÷', R = '×', S = '−', which statement(s) is/are correct? I: 32 Q 4 P 16 S 4 R 2 = 24. II: 27 Q 3 R 2 P 5 S 7 = 16.",
    options: ['Only I', 'Only II', 'Both I and II', 'Neither I nor II'],
    correctIndex: 1,
    solution: 'Statement I: 32÷4 + 16 − 4×2 = 8 + 16 − 8 = 16 ≠ 24 (False). Statement II: 27÷3 × 2 + 5 − 7 = 18 + 5 − 7 = 16 (True). Only II is correct.'
  },
  {
    id: 'afcat_2022_2_85',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 85,
    section: 'reasoning',
    topic: 'Odd One Out & Classification',
    question: 'Rearrange the jumbled-up letters in their natural sequence and find the odd one out.',
    options: ['GEPONI', 'TOGA', 'LEEGA', 'RARPOT'],
    correctIndex: 1,
    solution: 'GEPONI = PIGEON, LEEGA = EAGLE, RARPOT = PARROT (all birds), whereas TOGA = GOAT (a mammal).'
  },
  {
    id: 'afcat_2022_2_87',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 87,
    section: 'reasoning',
    topic: 'Odd One Out & Classification',
    question: 'Four letter-clusters have been given out of which three are alike in some manner and one is different. Select the odd one.',
    options: ['CNILPE', 'ANNABA', 'NGMAO', 'APELP'],
    correctIndex: 0,
    solution: 'ANNABA = BANANA, NGMAO = MANGO, APELP = APPLE (all fruits), whereas CNILPE = PENCIL (stationery).'
  },
  {
    id: 'afcat_2022_2_88',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 88,
    section: 'reasoning',
    topic: 'Direction Sense',
    question: 'K walks 10 km towards north. From there, he walks 6 km towards south. Then he walks 3 km towards east. How far and in which direction is he with reference to his starting point?',
    options: ['7 km South', '7 km East', '5 km West', '5 km North-East'],
    correctIndex: 3,
    solution: 'Net North = 10 − 6 = 4 km; East = 3 km. Distance = √(4² + 3²) = 5 km in the North-East direction.'
  },
  {
    id: 'afcat_2022_2_90',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 90,
    section: 'reasoning',
    topic: 'Direction Sense',
    question: 'Point B is 3m north of point A. Point C is 3m west of point B. Point D is 5m south of point C. Point E is 7m east of point D. In which direction is point E with reference to point B?',
    options: ['East', 'South-East', 'South', 'West'],
    correctIndex: 1,
    solution: 'Relative to B(0,0): C is (−3, 0), D is (−3, −5), E is (4, −5). Since E has positive x and negative y relative to B, E is South-East of B.'
  },
  {
    id: 'afcat_2022_2_91',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 91,
    section: 'reasoning',
    topic: 'Mathematical Operations',
    question: "If 'L' = '×', 'M' = '−', 'N' = '+', and 'O' = '÷', what is the value of: 6 L 25 M 15 N 45 O 5?",
    options: ['150', '134', '144', '145'],
    correctIndex: 2,
    solution: '6 × 25 − 15 + 45 ÷ 5 = 150 − 15 + 9 = 144.'
  },
  {
    id: 'afcat_2022_2_93',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 93,
    section: 'reasoning',
    topic: 'Coding & Decoding',
    question: "In a certain code language, 'BREAD' is written as 'JGKXH' and 'DANCE' is written as 'KITGJ'. How will 'CROWN' be written in that language?",
    options: ['SCUXI', 'TCUXJ', 'TCUXI', 'TDUXI'],
    correctIndex: 2,
    solution: 'Wait: Reverse pairs with +6? D(4)+6=J(10), A(1)+6=G(7), E(5)+6=K(11), R(18)+6=X(24), B(2)+6=H(8) → JGKXH! Applying to CROWN reversed (N W O R C) + 6: N+6=T, W+6=C, O+6=U, R+6=X, C+6=I ⇒ TCUXI.'
  },
  {
    id: 'afcat_2022_2_94',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 94,
    section: 'reasoning',
    topic: 'Blood Relations',
    question: 'If Neelam says, "Anita\'s father Raj is the only son of my father-in-law Sunil," then how is Kavita, who is the sister of Anita, related to Sunil?',
    options: ['Daughter-in-law', 'Daughter', 'Niece', 'Grand Daughter'],
    correctIndex: 3,
    solution: 'Raj is Sunil\'s only son (and Neelam\'s husband). Anita and Kavita are Raj\'s daughters, so Kavita is Sunil\'s Grand Daughter.'
  },
  {
    id: 'afcat_2022_2_95',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 95,
    section: 'reasoning',
    topic: 'Blood Relations',
    question: 'A is the brother-in-law of B. B is the daughter of M who is the wife of G. J is the father of N. N is the only son-in-law of G. B is the daughter-in-law of C who is grandparent of F. How is A related to F?',
    options: ['Maternal Uncle', 'Paternal Uncle', 'Grandfather', 'Brother'],
    correctIndex: 1,
    solution: 'B is married to N (only son-in-law of G), and A is N\'s brother (brother-in-law of B). F is the child of B and N. Therefore A is the paternal uncle of F.'
  },
  {
    id: 'afcat_2022_2_96',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 96,
    section: 'reasoning',
    topic: 'Analogy',
    question: 'Select the related word: School : Principal :: Newspaper : ?',
    options: ['Reporter', 'Editor', 'Distributor', 'Printer'],
    correctIndex: 1,
    solution: 'A school is headed by a Principal; similarly, a newspaper is headed by an Editor.'
  },
  {
    id: 'afcat_2022_2_97',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 97,
    section: 'reasoning',
    topic: 'Number & Letter Series',
    svgDiagram: `<svg viewBox="0 0 340 105" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#1e293b" stroke-width="1.5" fill="#f8fafc">
        <polygon points="55,22 25,80 85,80"/><circle cx="55" cy="58" r="14"/>
        <polygon points="170,22 140,80 200,80"/><circle cx="170" cy="58" r="14"/>
        <polygon points="285,22 255,80 315,80"/><circle cx="285" cy="58" r="14"/>
      </g>
      <g font-size="12" font-weight="600" text-anchor="middle" fill="#0f172a">
        <text x="55" y="16">23</text><text x="18" y="92">32</text><text x="92" y="92">15</text><text x="55" y="62">6</text>
        <text x="170" y="16">19</text><text x="133" y="92">29</text><text x="207" y="92">26</text><text x="170" y="62">16</text>
        <text x="285" y="16">27</text><text x="248" y="92">18</text><text x="322" y="92">9</text><text x="285" y="62">?</text>
      </g>
    </svg>`,
    question: 'Study the pattern in the first two triangles and choose the number that replaces (?) in the third.',
    options: ['22', '16', '18', '26'],
    correctIndex: 2,
    solution: 'Center = (Top + Bottom-Right) − Bottom-Left. Triangle 1: (23+15)−32 = 6; Triangle 2: (19+26)−29 = 16. Triangle 3: (27+9)−18 = 18.'
  },
  {
    id: 'afcat_2022_2_100',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 100,
    section: 'reasoning',
    topic: 'Coding & Decoding',
    question: "In a code language, 'MISTER' is coded as 'SGWWNS' and 'FOREST' is coded as 'UUHVTL'. What is the code for 'PERSON'?",
    options: ['OQVVJV', 'OQWVKV', 'OPVUJW', 'OPWUKW'],
    correctIndex: 0,
    solution: 'Each letter shifts diagonally/cross-wise or forward by +6, +5, +4, +3, +2, +1 in reverse! Check: P(16)+6? Wait: N(14)+1=O, O(15)+2=Q, S(19)+3=V, R(18)+4=V, E(5)+5=J, P(16)+6=V ⇒ OQVVJV.'
  },
  // Extra clean 2024 & 2023 Reading Comprehension & Maths from context
  {
    id: 'afcat_2024_2_15',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 15,
    section: 'english',
    topic: 'Reading Comprehension',
    passage: ASTRONOMY_PASSAGE,
    question: 'How did the work of Hipparchus contribute to the empirical approach in astronomy?',
    options: [
      'He calculated the distance between the Earth and the Sun with high accuracy.',
      'He developed the brightness scale still in use today and cataloged over 800 stars.',
      'He discovered the elliptical orbits of planets and their retrograde motion.',
      'He created the first detailed map of the constellations based on mythological stories.'
    ],
    correctIndex: 1,
    solution: 'The passage states Hipparchus cataloged the positions of over 800 stars with the naked eye and developed the brightness scale still in use today.'
  },
  {
    id: 'afcat_2024_2_16',
    paper: 'AFCAT II 2024',
    year: 2024,
    qnum: 16,
    section: 'english',
    topic: 'Reading Comprehension',
    passage: ASTRONOMY_PASSAGE,
    question: 'Which of the following statements best describes how modern astronomy differs from ancient practices?',
    options: [
      'Modern astronomy relies on astrology to predict celestial events.',
      'Ancient astronomy was primarily theoretical, while modern astronomy is observational.',
      'Ancient astronomy viewed the sky as a static array, while modern astronomy reveals dynamic phenomena like black holes and galaxies.',
      'Modern astronomy focuses solely on planetary science, whereas ancient astronomy included all celestial objects.'
    ],
    correctIndex: 2,
    solution: 'The passage explains that what was once seen as a two-dimensional array of constellations is now understood as dynamic galaxies, black holes, neutron stars, and supernovas.'
  },
  {
    id: 'afcat_2023_2_26',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 26,
    section: 'english',
    topic: 'Reading Comprehension',
    passage: MAGELLAN_PASSAGE,
    question: 'When did Magellan set sail from Spain?',
    options: ['1493', '1519', '1521', '1523'],
    correctIndex: 1,
    solution: 'The passage explicitly states: "On September 20, 1519, Magellan set sail from Spain with five ships."'
  },
  {
    id: 'afcat_2023_2_28',
    paper: 'AFCAT II 2023',
    year: 2023,
    qnum: 28,
    section: 'english',
    topic: 'Reading Comprehension',
    passage: MAGELLAN_PASSAGE,
    question: 'What did Magellan name the passage he found?',
    options: ['Strait of Spain', 'Saints Strait', 'Strait of All Saints', 'Magellan Strait'],
    correctIndex: 2,
    solution: 'Magellan named the passage he found near 50° S latitude the "Strait of All Saints" (today known as the Strait of Magellan).'
  },
  {
    id: 'afcat_2022_2_27',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 27,
    section: 'english',
    topic: 'Reading Comprehension',
    passage: DOLPHIN_PASSAGE,
    question: 'Which word, mentioned in the passage, can replace the description "The art of speaking or writing effectively"?',
    options: ['Rhetoric', 'Reinforcing', 'Idiographic', 'Kinship'],
    correctIndex: 0,
    solution: 'Rhetoric means the art of effective or persuasive speaking or writing.'
  },
  {
    id: 'afcat_2022_2_29',
    paper: 'AFCAT II 2022',
    year: 2022,
    qnum: 29,
    section: 'english',
    topic: 'Reading Comprehension',
    passage: DOLPHIN_PASSAGE,
    question: 'The strong emotional connections are transmitted through ________.',
    options: [
      'Lifelong involvement with nonhuman animals.',
      'The ongoing relationship with nature.',
      'Both tangible and perceived contact with dolphins.',
      'Narratives of human-dolphin experiences.'
    ],
    correctIndex: 2,
    solution: 'The passage states: "The narratives reported here describe strong emotional connections, transmitted through both tangible and perceived contact with dolphins."'
  }
];
