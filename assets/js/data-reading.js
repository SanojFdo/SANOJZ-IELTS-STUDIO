/**
 * SANOJZ IELTS STUDIO — Complete Reading Mastery Data
 * Covers: Skill Approach + ALL 11 Official IELTS Reading Question Types
 */
window.IELTS_READING_DATA = {
  skill: "reading",
  title: "IELTS Reading Mastery",
  subtitle: "Academic & General Training — All 11 Question Types, Answer-Finding Methods, Worked Examples & Interactive Drills",
  accent: "emerald",
  overview: {
    duration: "60 minutes total (NO extra transfer time!)",
    questions: "40 questions across 3 passages (approx. 2,150–2,750 words total)",
    timePlan: [
      { label: "Passage 1 (Easiest)", time: "15–17 mins", note: "Aim for 11–13/13 here to bank time for Passage 3." },
      { label: "Passage 2 (Medium)", time: "20 mins", note: "Often contains Matching Headings or Matching Information." },
      { label: "Passage 3 (Hardest)", time: "23–25 mins", note: "Dense opinion/academic language; Yes/No/NG is common." }
    ],
    howToApproach: [
      "NEVER read the whole passage word-for-word first. You will run out of time.",
      "Step 1 (60 sec): Read the Title, Subtitle, and first sentence of each paragraph to build a mental map.",
      "Step 2: Look at the question blocks. Do 'Order Questions' (TFNG, Gap-fill, MCQ) BEFORE 'Non-order Questions' (Matching Information) — wait: Matching Headings is best done FIRST if present because it maps every paragraph!",
      "Step 3: Underline anchor keywords in the question (Names, Dates, Numbers, Capitalized nouns) — these cannot be paraphrased easily.",
      "Step 4: Expect SYNONYMS for verbs, adjectives, and concepts (e.g., 'essential' in question = 'vital / indispensable' in text).",
      "Step 5: Transfer answers onto the answer sheet immediately after each passage — there is NO extra 10 minutes like Listening!"
    ],
    beginnerGuide: "New to IELTS Reading? Don't worry about understanding every difficult academic word. IELTS tests your ability to locate ideas using synonyms and context, not a dictionary memory test. Start with Passage 1 types like Short-Answer, Gap-Fill, and True/False/Not Given."
  },
  questionTypes: [
    {
      id: "matching-headings",
      name: "Matching Headings (Match the Headline to the Paragraph)",
      badge: "High Frequency",
      beginnerFriendly: true,
      orderRule: "NOT in passage order",
      timePerQuestion: "1.5 – 2 mins per paragraph",
      whatItTests: "Ability to identify the main idea / overall theme of a whole paragraph and distinguish it from minor supporting details.",
      howToGetAnswers: [
        "Cross out any example heading already used in the instructions.",
        "Read the list of headings FIRST and underline the core difference between similar headings.",
        "Go to Paragraph A. Read the Topic Sentence (1st/2nd sentence) AND the Concluding Sentence (last sentence).",
        "If the paragraph has 'However / But / Yet' in the middle, pay close attention — the main point often shifts right after the contrast word!",
        "Summarize the paragraph in 3–5 simple words of your own BEFORE looking back at the headings list.",
        "Match your summary to the closest heading. Watch out for 'word-trap' headings that repeat a minor detail word from the paragraph!"
      ],
      tipsAndTricks: [
        "Do Matching Headings FIRST for that passage — it automatically helps you answer all later questions faster because you now know where every topic lives.",
        "There are always MORE headings than paragraphs (distractors). Don't force a leftover heading.",
        "Never choose a heading just because it shares one exact word with a sentence inside the paragraph — IELTS loves detail traps."
      ],
      strategies: [
        "Topic + Contrast Sentence Method: Read sentence 1, scan for 'however/although/despite', read last sentence.",
        "If torn between 2 headings (e.g. ii and v), write 'ii / v' next to the paragraph and move on. When one gets used elsewhere, the remaining one becomes obvious."
      ],
      example: {
        passageTitle: "The Rise of Vertical Farming",
        paragraphLabel: "Paragraph B",
        paragraphText:
          "Traditional agriculture consumes roughly 70% of the world's freshwater supplies and requires vast expanses of arable land. <span class='evidence-highlight'>By contrast, indoor vertical farms recycle up to 95% of their water through closed-loop hydroponic systems and can grow equivalent yields in a footprint ten times smaller than conventional fields.</span> Furthermore, because crops sit inside climate-controlled towers, harvests are shielded from droughts and floods.",
        headingsList: [
          "i. Why urban consumers dislike indoor vegetables",
          "ii. Resource efficiency compared with standard farming",
          "iii. The high electricity bills of vertical towers"
        ],
        correctAnswer: "ii. Resource efficiency compared with standard farming",
        explanation:
          "Notice the contrast word 'By contrast'. Sentence 1 introduces traditional farming's heavy water/land use, and the core comparison ('recycle 95% water', 'footprint ten times smaller') shows resource efficiency vs standard farming. Heading iii is a trap (electricity isn't even mentioned)."
      },
      exercises: [
        {
          id: "mh-ex-1",
          level: "Beginner",
          prompt: "Read Paragraph C below and choose the best heading.",
          passage:
            "In the early 1900s, bicycles were seen purely as a weekend pastime for wealthy Europeans. However, once factories introduced assembly-line steel frames, prices dropped by 60%, turning the bicycle into an everyday commuting tool for factory workers and nurses alike.",
          question: "Choose the most accurate heading for Paragraph C:",
          options: [
            "A. Technical problems with early steel frames",
            "B. How mass production made cycling affordable for ordinary people",
            "C. Why wealthy Europeans preferred motorcars"
          ],
          answerIndex: 1,
          explanation:
            "The paragraph contrasts bicycles as a luxury pastime with how assembly-line manufacturing cut prices by 60% and made them everyday transport for workers."
        },
        {
          id: "mh-ex-2",
          level: "Standard",
          prompt: "Watch out for detail traps in this paragraph about Coral Reefs.",
          passage:
            "Coral reefs occupy less than 1% of the ocean floor, yet they shelter around a quarter of all marine species. Beyond biodiversity, reef structures act as natural breakwaters, absorbing up to 97% of wave energy before storms hit coastal towns, thereby saving billions in flood damage annually.",
          question: "Select the heading that captures the WHOLE paragraph:",
          options: [
            "A. Why coral reefs are disappearing rapidly",
            "B. Ecological and coastal-protection value of reefs",
            "C. How waves destroy coral structures"
          ],
          answerIndex: 1,
          explanation:
            "It covers two major benefits: biodiversity ('quarter of all marine species') and coastal protection ('natural breakwaters... saving billions'). Neither destruction nor disappearance is discussed."
        }
      ],
      video: {
        title: "Matching Headings Masterclass — Stop Falling for Word Traps",
        duration: "14:20",
        youtubeId: "",
        customizableNote: "Instructor tip: Replace with your own unlisted YouTube lesson URL in Resources -> Instructor Settings.",
        lessonSummary: "Covers the Topic+Contrast method, 3-word mental summary, and eliminating distractor headings."
      },
      resources: {
        pdfTitle: "Matching Headings 1-Page Cheat Sheet",
        pdfChecklist: [
          "Always read the Headings list carefully before Paragraph A.",
          "Summarize the paragraph in your own words before matching.",
          "Check 'However / But / Yet' pivots — main idea often sits there.",
          "Avoid single-word matches that only appear in one minor example."
        ],
        audioScript:
          "Welcome to Matching Headings. Remember the golden rule: a heading summarizes the whole paragraph, not one tiny detail inside it. Always read the first sentence, check for contrast words like however or although, read the final sentence, and build a five-word mental summary before checking the headings list."
      }
    },
    {
      id: "tfng",
      name: "True / False / Not Given",
      badge: "Must-Master",
      beginnerFriendly: true,
      orderRule: "YES — Answers appear in passage order",
      timePerQuestion: "1.2 – 1.5 mins per question",
      whatItTests: "Ability to distinguish between factual agreement (TRUE), direct contradiction (FALSE), and missing information (NOT GIVEN).",
      howToGetAnswers: [
        "Break every statement into 3 parts: Subject + Action/Verb + Qualifier (e.g., 'all', 'only', 'more than', 'first').",
        "Scan the passage using anchor keywords to find the exact sentence.",
        "Compare the statement's MEANING against the passage sentence:",
        "• TRUE = Same meaning (usually paraphrased with synonyms).",
        "• FALSE = Opposite / Contradiction (passage explicitly says something different, e.g., 'some' vs 'all', '1995' vs '1998', 'increased' vs 'declined').",
        "• NOT GIVEN = The passage mentions the topic, maybe even similar words, but NEVER confirms or denies the specific claim in the question."
      ],
      tipsAndTricks: [
        "Extreme qualifiers ('always', 'never', 'all', 'only', 'impossible', 'most') in the statement are HUGE clues — check if the text actually says 'some' or 'occasionally' (making it FALSE!).",
        "Never use your own outside general knowledge! Only judge based on the passage text.",
        "Write TRUE / FALSE / NOT GIVEN in full (or T/F/NG clearly as instructed — check 'TRUE' vs 'YES' carefully!)."
      ],
      strategies: [
        "Read Q1 and Q2 together so if you spot Q2 first, you immediately know Q1 was either earlier or NOT GIVEN.",
        "Turn the statement into a YES/NO question in your head: if the text answers 'Yes' -> TRUE, 'No, actually...' -> FALSE, 'Doesn't say' -> NOT GIVEN."
      ],
      example: {
        passageTitle: "The History of Salt",
        paragraphLabel: "Excerpt",
        paragraphText:
          "In ancient Rome, salt was valuable enough to be transported along heavily guarded roads such as the Via Salaria. <span class='evidence-highlight'>Contrary to popular myth, Roman soldiers were not literally paid in bags of salt; rather, they received a monetary allowance partly intended to buy salt.</span>",
        headingsList: [],
        correctAnswer: "Statement: 'Roman soldiers normally received their wages directly in bags of salt.' → FALSE",
        explanation:
          "The passage explicitly contradicts this ('were not literally paid in bags of salt; rather, they received a monetary allowance'). A contradiction = FALSE, not Not Given!"
      },
      exercises: [
        {
          id: "tfng-ex-1",
          level: "Beginner",
          prompt: "Decide whether the statement is TRUE, FALSE, or NOT GIVEN.",
          passage:
            "Arctic terns complete the longest seasonal migration of any bird, flying roughly 70,000 kilometers each year between Greenland and Antarctica. Because they follow two summers annually, they experience more daylight than any other creature on Earth.",
          question: "Statement: Arctic terns fly further each year than any other species of bird.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          answerIndex: 0,
          explanation:
            "TRUE. 'complete the longest seasonal migration of any bird' directly matches 'fly further each year than any other species of bird'."
        },
        {
          id: "tfng-ex-2",
          level: "Beginner",
          prompt: "Test the Not Given trap!",
          passage:
            "Coffee plants were originally cultivated in the highlands of Ethiopia before spreading across the Red Sea to Yemen in the fifteenth century. By the 1600s, coffeehouses had become popular social hubs across major European cities.",
          question: "Statement: Ethiopian farmers exported more coffee than Yemeni merchants in the 1500s.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          answerIndex: 2,
          explanation:
            "NOT GIVEN. Both Ethiopia and Yemen are mentioned, and spread in the 15th century is mentioned, but there is ZERO comparison of export volumes between them."
        },
        {
          id: "tfng-ex-3",
          level: "Standard",
          prompt: "Spot the qualifier trap.",
          passage:
            "While solar panels have fallen in price by 89% over the past decade, energy storage batteries remain relatively expensive for rural households without grid access.",
          question: "Statement: Both solar panels and storage batteries have become cheap for rural households.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          answerIndex: 1,
          explanation:
            "FALSE. Solar panels fell in price, but batteries 'remain relatively expensive' — directly contradicting 'Both... have become cheap'."
        }
      ],
      video: {
        title: "FALSE vs NOT GIVEN — Never Confuse Them Again",
        duration: "12:45",
        youtubeId: "",
        lessonSummary: "Shows the exact 3-part sentence split test to separate contradictions from missing facts."
      },
      resources: {
        pdfTitle: "TFNG Qualifier & Contradiction Checklist",
        pdfChecklist: [
          "Check qualifiers: all / some / most / only / always / never.",
          "Check comparisons: more than / fewer / same as / faster.",
          "Never use outside world knowledge.",
          "Read 2 questions ahead so you don't waste 4 minutes hunting a NOT GIVEN."
        ],
        audioScript:
          "For True, False, Not Given, always remember: False means the passage says the opposite. Not Given means the passage simply stays silent on that exact point, even if the topic words appear nearby."
      }
    },
    {
      id: "ynng",
      name: "Yes / No / Not Given",
      badge: "Passage 3 Classic",
      beginnerFriendly: false,
      orderRule: "YES — Answers appear in passage order",
      timePerQuestion: "1.5 mins per question",
      whatItTests: "Ability to recognize the WRITER'S opinion, attitude, or claims (vs objective facts in TFNG).",
      howToGetAnswers: [
        "Notice this asks about the WRITER'S views/claims ('Do the following statements agree with the claims of the writer?').",
        "Locate the topic sentence in the passage, then look closely for opinion markers: 'arguably', 'unfortunately', 'it is doubtful', 'fails to', 'convincingly'.",
        "Beware of OTHER people's opinions quoted in the passage! The writer might quote Dr. Smith saying X, and then say 'However, Smith overlooks...' -> the WRITER disagrees (NO!).",
        "YES = agrees with writer's claim; NO = contradicts writer's claim; NOT GIVEN = impossible to know what the writer thinks."
      ],
      tipsAndTricks: [
        "CRITICAL: Never write TRUE/FALSE when the instructions ask for YES/NO — you will lose the mark in IELTS!",
        "Pay special attention to negative prefixes ('unlikely', 'unconvincing', 'misguided') and hedging verbs ('appears to', 'merely')."
      ],
      strategies: [
        "Ask yourself: 'Whose voice is speaking in this paragraph — a cited researcher, or the author themselves?'"
      ],
      example: {
        passageTitle: "AI in the Courtroom",
        paragraphLabel: "Opinion Paragraph",
        paragraphText:
          "Proponents argue that algorithmic sentencing removes human bias. <span class='evidence-highlight'>Yet such optimism ignores a troubling reality: software trained on flawed historical records inevitably reproduces the very prejudices it promises to cure.</span>",
        headingsList: [],
        correctAnswer: "Statement: 'The writer believes algorithmic sentencing successfully eliminates human prejudice.' → NO",
        explanation:
          "Proponents believe it removes bias, NOT the writer! The writer calls that optimism misguided and says software 'inevitably reproduces the very prejudices'."
      },
      exercises: [
        {
          id: "ynng-ex-1",
          level: "Standard",
          prompt: "Identify the writer's actual stance.",
          passage:
            "Many urban planners celebrate subterranean rail tunnels as the ultimate cure for traffic congestion. While underground lines undeniably move large crowds quickly, I remain skeptical that building more tracks alone will persuade commuters to abandon private cars unless parking fees also rise.",
          question: "Claim: The writer is confident that building new underground rail lines by itself will solve car congestion.",
          options: ["YES", "NO", "NOT GIVEN"],
          answerIndex: 1,
          explanation:
            "NO. The writer explicitly states 'I remain skeptical that building more tracks alone will persuade commuters to abandon private cars'."
        }
      ],
      video: {
        title: "Passage 3 Yes / No / Not Given — Tracking the Author's Voice",
        duration: "11:10",
        youtubeId: "",
        lessonSummary: "How to separate quoted researchers from the author's own opinion."
      },
      resources: {
        pdfTitle: "Author Attitude Words (Opinion Markers) PDF",
        pdfChecklist: [
          "Positive markers: compelling, rightly, undeniably, promising.",
          "Negative markers: flawed, overlooks, dubious, misguided, skeptical.",
          "Always write YES / NO / NOT GIVEN (never TRUE / FALSE)."
        ],
        audioScript:
          "In Yes, No, Not Given, always check whether a statement belongs to the author or to a third party quoted in the passage. Look for words like skeptical, overlooks, or compelling to spot the writer's personal stance."
      }
    },
    {
      id: "mcq",
      name: "Multiple Choice Questions (Single & Multiple Answer)",
      badge: "All Passages",
      beginnerFriendly: true,
      orderRule: "YES — In passage order",
      timePerQuestion: "1.5 mins per question",
      whatItTests: "Detailed comprehension of specific reasons, causes, effects, or overall purpose; eliminating clever distractors.",
      howToGetAnswers: [
        "Read the question STEM first (cover or ignore options A–D initially so distractors don't confuse your brain!).",
        "Locate the matching section in the passage using keywords from the stem.",
        "Read 2–3 sentences carefully and form your OWN answer in simple words.",
        "Now look at options A–D and eliminate the 3 wrong ones: (1) Opposite meaning, (2) True in general life but NOT in the text, (3) Mentions text words but twists the relationship."
      ],
      tipsAndTricks: [
        "For 'Choose TWO letters A–E', treat all 5 options like 5 mini True/False checks against that specific paragraph.",
        "Wrong options often reuse exact nouns from the passage to trick skimmers."
      ],
      strategies: [
        "Stem-First Prediction prevents you from falling in love with a fancy-sounding distractor option."
      ],
      example: {
        passageTitle: "Sleepless Cities",
        paragraphLabel: "Excerpt",
        paragraphText:
          "Artificial street lighting was originally installed to deter nocturnal crime. <span class='evidence-highlight'>Unexpectedly, biologists discovered it disrupted migratory songbirds, causing them to circle illuminated skyscrapers until exhausted.</span>",
        headingsList: [],
        correctAnswer: "Why are illuminated skyscrapers harmful to migratory songbirds? → They confuse birds into flying in circles until fatigued.",
        explanation:
          "The highlighted sentence directly explains the mechanism ('circle... until exhausted' = flying in circles until fatigued)."
      },
      exercises: [
        {
          id: "mcq-ex-1",
          level: "Beginner",
          prompt: "Read the stem, find the answer in the excerpt, then eliminate distractors.",
          passage:
            "When the city of Ghent banned private cars from its historic centre in 2017, shopkeepers feared a sharp drop in customers. Within two years, however, foot traffic rose by 18% and vacant storefronts fell to a record low.",
          question: "What happened in Ghent after private cars were restricted?",
          options: [
            "A. Many local shops went out of business.",
            "B. More pedestrians visited and fewer shops stayed empty.",
            "C. Shopkeepers protested until the ban was cancelled.",
            "D. Public bus ticket prices dropped by 18%."
          ],
          answerIndex: 1,
          explanation:
            "Foot traffic rose by 18% (more pedestrians visited) and vacant storefronts fell (fewer shops stayed empty). Option A reverses the fear into fact; D twists the 18% figure."
        }
      ],
      video: {
        title: "Eliminating IELTS MCQ Distractors in 60 Seconds",
        duration: "10:30",
        youtubeId: "",
        lessonSummary: "The Stem-First technique and the 4 classic IELTS distractor types."
      },
      resources: {
        pdfTitle: "MCQ Distractor Elimination Matrix",
        pdfChecklist: [
          "Cover options A–D while locating the text.",
          "Eliminate by finding exact contradictions, not guesses.",
          "Check 'mostly / primarily / main reason' qualifiers."
        ],
        audioScript:
          "Never read options A through D before finding the answer zone in the passage. Predict the answer from the text first, then eliminate the three distractors."
      }
    },
    {
      id: "matching-information",
      name: "Matching Information (Which Paragraph Contains...)",
      badge: "Time Trap — Do Last!",
      beginnerFriendly: false,
      orderRule: "NO — Random order across paragraphs",
      timePerQuestion: "1.5 – 2 mins",
      whatItTests: "Scanning for specific details (an example, a reason, a comparison, a statistic, a definition) hidden anywhere inside paragraphs.",
      howToGetAnswers: [
        "DO THIS QUESTION TYPE LAST for that passage — by the time you finish the other questions, you'll already remember where most details sit!",
        "Notice the phrase 'NB: You may use any letter more than once' — one paragraph may hold 2 answers, and another paragraph may hold 0!",
        "Circle the TYPE of information asked for: e.g., 'a reference to a financial cost', 'an example of equipment failure', 'a contrast between two age groups'.",
        "Scan paragraphs for synonyms of that category (e.g., financial cost -> dollars, funding, expensive, budget)."
      ],
      tipsAndTricks: [
        "Unlike Matching Headings (main idea), Matching Information looks for ONE SPECIFIC DETAIL inside a paragraph — it could be in sentence 4!",
        "Scan all statements together or track mental tags per paragraph as you read."
      ],
      strategies: [
        "Category Scanning: Look for numbers/currency for 'statistics/cost', names/quotes for 'researcher views', dates for 'historical origin'."
      ],
      example: {
        passageTitle: "Microplastics in Rivers",
        paragraphLabel: "Paragraph D",
        paragraphText:
          "Volunteers collected water samples along 40 kilometres of riverbank. <span class='evidence-highlight'>Surprisingly, synthetic tyre dust accounted for nearly 45% of particles found, outnumbering discarded plastic bottles three to one.</span>",
        headingsList: [],
        correctAnswer: "Item: 'a comparison of the amounts of two different pollutants' → Paragraph D",
        explanation:
          "It compares tyre dust (45%) against plastic bottles ('outnumbering... three to one')."
      },
      exercises: [
        {
          id: "mi-ex-1",
          level: "Standard",
          prompt: "Which paragraph contains a description of an accidental discovery?",
          passage:
            "[Para A] Post-it Notes have become ubiquitous in offices worldwide since their launch in 1980.\n[Para B] In 1968, chemist Spencer Silver was attempting to invent a super-strong aerospace adhesive, only to produce a weak glue that peeled off cleanly without leaving marks. Years later, a colleague used it to keep bookmarks from falling out of his choir book.",
          question: "Which paragraph contains an account of an unintended invention?",
          options: ["Paragraph A", "Paragraph B"],
          answerIndex: 1,
          explanation:
            "Paragraph B describes trying to invent a strong adhesive and accidentally producing a weak, peelable glue."
        }
      ],
      video: {
        title: "Matching Information Without Re-reading 5 Times",
        duration: "13:15",
        youtubeId: "",
        lessonSummary: "Why doing this block last saves 6+ minutes and how to spot category clues."
      },
      resources: {
        pdfTitle: "Matching Information Cue-Word Table",
        pdfChecklist: [
          "Save this question set until last in the passage.",
          "Look for function nouns: 'an example', 'a failure', 'a cost', 'a prediction'.",
          "Remember: letters can repeat if NB note appears."
        ],
        audioScript:
          "Matching Information is the biggest time sink if you do it first. Leave it until the end of the passage, highlight the function noun such as a comparison or an example, and scan using your memory map."
      }
    },
    {
      id: "matching-features",
      name: "Matching Features (Names, Researchers, Dates, Theories)",
      badge: "Easy Scan Win",
      beginnerFriendly: true,
      orderRule: "NO — Statements are NOT in passage order",
      timePerQuestion: "1 min per question",
      whatItTests: "Scanning quickly for proper nouns/dates and accurately matching opinions, findings, or discoveries to the right person or group.",
      howToGetAnswers: [
        "FIRST, scan the entire passage with your pen and CIRCLE every name/date from the box (e.g., Dr. Patel, Dr. Chen, Prof. Silva).",
        "Notice which names appear only ONCE (easiest to solve first!) and which names appear multiple times.",
        "Start with the single-mention name: read what they said or discovered, then match it against ALL statements.",
        "Check reporting verbs carefully: 'claimed', 'disputed', 'confirmed', 'predicted'."
      ],
      tipsAndTricks: [
        "Names stand out visually because of Capital Letters — this makes Matching Features one of the fastest question types for beginners!",
        "Watch out when two researchers appear in the same sentence (e.g., 'Unlike Patel, Chen argues that...')."
      ],
      strategies: [
        "Name-Box Scan First: Don't read statements first; circle all box names in the text first so you know every target location."
      ],
      example: {
        passageTitle: "Early Navigation",
        paragraphLabel: "Excerpt",
        paragraphText:
          "<span class='evidence-highlight'>While historian Maria Alvarez maintains that Polynesian voyagers relied mainly on seasonal wind patterns, oceanographer Kenji Sato argues that subtle ocean swell reflections off distant islands served as their primary compass.</span>",
        headingsList: [],
        correctAnswer: "Statement: 'Believes wave patterns bouncing off land guided sailors.' → Kenji Sato",
        explanation:
          "'Ocean swell reflections off distant islands' = wave patterns bouncing off land, attributed to Kenji Sato (whereas Alvarez focused on wind)."
      },
      exercises: [
        {
          id: "mf-ex-1",
          level: "Beginner",
          prompt: "Match the finding to the correct researcher.",
          passage:
            "In a 2021 trial, Dr. Nair found that short afternoon naps boosted math accuracy by 15%. Meanwhile, Dr. Brooks warned that naps longer than 45 minutes caused grogginess and reduced reaction speed.",
          question: "Who cautions against sleeping for too long during the day?",
          options: ["Dr. Nair", "Dr. Brooks", "Neither"],
          answerIndex: 1,
          explanation:
            "Dr. Brooks warned that naps longer than 45 minutes caused grogginess."
        }
      ],
      video: {
        title: "Matching Names & Researchers in Record Time",
        duration: "08:50",
        youtubeId: "",
        lessonSummary: "Circle-every-name scan technique and handling contrasting researchers in one sentence."
      },
      resources: {
        pdfTitle: "Matching Features Quick Workflow",
        pdfChecklist: [
          "Circle all capitalized names/dates in the passage first.",
          "Solve single-occurrence names first.",
          "Check 'Unlike X, Y states...' contrast structures."
        ],
        audioScript:
          "Matching Features is an easy point scorer for beginners. Before reading the questions, scan the passage and circle every researcher's name or date in the list, starting with the names that appear only once."
      }
    },
    {
      id: "matching-sentence-endings",
      name: "Matching Sentence Endings",
      badge: "Grammar + Meaning",
      beginnerFriendly: true,
      orderRule: "YES — Stems appear in passage order",
      timePerQuestion: "1.2 mins per question",
      whatItTests: "Understanding cause-effect, contrast, and logical connections between clauses — plus grammar compatibility.",
      howToGetAnswers: [
        "Read Question Stem 1 (ignore the ending options A–G first!).",
        "Locate the stem idea in the passage (they follow passage order!).",
        "Read the full context in the passage, then look at endings A–G.",
        "Filter endings using BOTH grammar (singular/plural verb agreement, tense, prepositions) AND meaning."
      ],
      tipsAndTricks: [
        "Grammar alone often eliminates 2 or 3 wrong endings instantly!",
        "There are extra unused endings, so never match solely by elimination without checking the passage."
      ],
      strategies: [
        "Grammar + Logic Filter: Test if the joined sentence is grammatically valid AND factually faithful to the text."
      ],
      example: {
        passageTitle: "Urban Trees",
        paragraphLabel: "Excerpt",
        paragraphText:
          "<span class='evidence-highlight'>Although planting saplings along wide boulevards improves air quality, dense root networks frequently crack underground water pipes if species are poorly chosen.</span>",
        headingsList: [],
        correctAnswer: "Stem: 'Selecting unsuitable tree species for city streets...' + Ending: '...can result in costly damage to buried plumbing.'",
        explanation:
          "'Poorly chosen' = unsuitable; 'crack underground water pipes' = damage to buried plumbing."
      },
      exercises: [
        {
          id: "mse-ex-1",
          level: "Beginner",
          prompt: "Complete the sentence logically based on the excerpt.",
          passage:
            "Because nocturnal bats navigate using high-frequency echoes rather than eyesight, bright highway floodlights rarely assist them and instead attract swarms of insects away from natural forest habitats.",
          question: "Highway floodlights disrupt bat feeding because they...",
          options: [
            "A. blind the bats' sensitive eyes during flight.",
            "B. draw prey away from the bats' usual hunting areas.",
            "C. block high-frequency sound waves completely."
          ],
          answerIndex: 1,
          explanation:
            "'Attract swarms of insects away from natural forest habitats' matches 'draw prey away from usual hunting areas'."
        }
      ],
      video: {
        title: "Matching Sentence Endings — The Grammar Shortcut",
        duration: "09:15",
        youtubeId: "",
        lessonSummary: "How to eliminate half the options using grammar before even checking details."
      },
      resources: {
        pdfTitle: "Sentence Endings Connector Guide",
        pdfChecklist: [
          "Stems follow passage order.",
          "Predict the ending from the passage before checking A–G.",
          "Check subject-verb agreement and meaning together."
        ],
        audioScript:
          "Sentence stems appear in passage order. Read the stem, locate the idea in the text, then test endings for both grammatical fit and exact meaning."
      }
    },
    {
      id: "sentence-completion",
      name: "Sentence Completion",
      badge: "Beginner Goldmine",
      beginnerFriendly: true,
      orderRule: "YES — In passage order",
      timePerQuestion: "1 min per question",
      whatItTests: "Locating exact words/numbers from the passage while respecting strict word limits and grammatical fit.",
      howToGetAnswers: [
        "CHECK THE WORD LIMIT FIRST! ('NO MORE THAN TWO WORDS AND/OR A NUMBER' — circle it in red!).",
        "Read the gapped sentence and predict the PART OF SPEECH needed (singular noun? plural noun? adjective? verb? number?).",
        "Check words right BEFORE and AFTER the blank (e.g., 'an _____' requires a vowel sound; 'is responsible for _____' needs a noun or -ing verb).",
        "Scan the passage in order, find the matching paraphrased sentence, and lift the EXACT word(s) from the text — DO NOT change plural/singular or spelling!"
      ],
      tipsAndTricks: [
        "Hyphenated words (e.g. 'well-known') count as ONE word in IELTS!",
        "Never repeat a word that is already printed right before or after the blank in the question!"
      ],
      strategies: [
        "Predict Part of Speech + Copy Exact Spelling from Text."
      ],
      example: {
        passageTitle: "Glassmaking",
        paragraphLabel: "Excerpt",
        paragraphText:
          "When silica sand is heated above 1,700°C, it melts into liquid glass; <span class='evidence-highlight'>adding soda ash lowers this melting temperature significantly, saving factory fuel.</span>",
        headingsList: [],
        correctAnswer: "Question (ONE WORD ONLY): 'Factories mix _____ with sand to reduce the heat required.' → soda ash (Wait: ONE WORD ONLY? Look! If limit is TWO WORDS -> 'soda ash'; if ONE WORD -> check another noun like 'ash'! Always obey the word limit!).",
        explanation:
          "With a TWO WORDS limit, 'soda ash' fits cleanly as a noun phrase after 'mix' without changing text form."
      },
      exercises: [
        {
          id: "sc-ex-1",
          level: "Beginner",
          prompt: "Fill the gap using NO MORE THAN TWO WORDS from the passage.",
          passage:
            "Before refrigeration existed, sailors preserved meat on long ocean voyages by packing barrels tightly with coarse sea salt, which drew out moisture and prevented bacterial decay.",
          question: "Early mariners kept meat fresh at sea by storing it in _____.",
          type: "text",
          acceptedAnswers: ["sea salt", "coarse sea salt"],
          displayAnswer: "sea salt",
          explanation:
            "Wait: 'coarse sea salt' is 3 words! Since the limit is NO MORE THAN TWO WORDS, 'sea salt' (2 words) is the only valid answer!"
        }
      ],
      video: {
        title: "Sentence Completion — Word Limit & Grammar Traps",
        duration: "09:40",
        youtubeId: "",
        lessonSummary: "Avoiding duplicate words, hyphenated word counting rules, and part-of-speech prediction."
      },
      resources: {
        pdfTitle: "IELTS Word-Limit Counting Rules PDF",
        pdfChecklist: [
          "Always circle the word limit (ONE WORD ONLY / TWO WORDS / A NUMBER).",
          "Hyphenated words = 1 word (e.g., 'long-term').",
          "Never alter the spelling or singular/plural form from the passage."
        ],
        audioScript:
          "Before answering any gap-fill question, circle the word limit. Predict whether you need a noun, verb, or adjective, copy the exact word from the text, and never exceed the maximum word count."
      }
    },
    {
      id: "summary-completion",
      name: "Summary / Note / Table / Flow-Chart Completion",
      badge: "High Frequency",
      beginnerFriendly: true,
      orderRule: "Usually in order within 1–2 paragraphs",
      timePerQuestion: "1 min per blank",
      whatItTests: "Condensing a multi-paragraph section into structured notes, processes, or tables — either from the text OR from a given word-bank box.",
      howToGetAnswers: [
        "Check Type A vs Type B: Does it ask for words FROM THE PASSAGE, or letters A–H from a WORD BOX?",
        "Use the Summary Title or Table Column Headers to jump straight to the right section of the passage (often just 2 consecutive paragraphs!).",
        "If there is a Word Box (Type B), predict the grammar + meaning FIRST, then match the synonym in the box (note: the box word is usually a SYNONYM of the word in the passage, not the identical word!).",
        "If it's a Flow-Chart or Table, follow arrows/columns sequentially."
      ],
      tipsAndTricks: [
        "Type A (no box) = Copy exact word from passage.",
        "Type B (with box) = Expect synonyms! Passage says 'rapid growth' -> Box says 'expansion'."
      ],
      strategies: [
        "Anchor the first blank with a proper noun or heading to lock onto the exact starting paragraph."
      ],
      example: {
        passageTitle: "Chocolate Processing",
        paragraphLabel: "Excerpt",
        paragraphText:
          "Once harvested, cocoa beans are piled under banana leaves for five days to <span class='evidence-highlight'>ferment</span>, which develops their characteristic flavour. Next, workers spread the beans on wooden mats for <span class='evidence-highlight'>sun-drying</span> before roasting.",
        headingsList: [],
        correctAnswer: "Flow-chart (ONE WORD): Harvest pods → (1) ferment under leaves → (2) sun-drying on mats → Roast.",
        explanation:
          "Notice the sequential markers ('Once harvested', 'Next', 'before'). 'sun-drying' is hyphenated, so it counts as ONE word!"
      },
      exercises: [
        {
          id: "sum-ex-1",
          level: "Beginner",
          prompt: "Complete the note using ONE WORD ONLY from the passage.",
          passage:
            "Papermaking begins by stripping the outer bark from softwood logs. The clean wood is then ground into wet pulp, bleached for brightness, and pressed through heated rollers to remove excess water.",
          question: "Step 1: Remove bark → Step 2: Grind wood into wet _____ → Step 3: Bleach and press.",
          type: "text",
          acceptedAnswers: ["pulp"],
          displayAnswer: "pulp",
          explanation:
            "The text states 'ground into wet pulp'. 'wet' is already printed before the blank, so the exact missing ONE WORD is 'pulp'."
        }
      ],
      video: {
        title: "Summary & Flow-Chart Completion (With & Without Word Box)",
        duration: "11:50",
        youtubeId: "",
        lessonSummary: "How to handle synonym word boxes vs exact passage lifts."
      },
      resources: {
        pdfTitle: "Summary & Table Completion Guide",
        pdfChecklist: [
          "Use the Summary heading to locate the 1–2 relevant paragraphs fast.",
          "No word bank = copy exact word(s) from passage.",
          "With word bank = match synonym + grammar fit."
        ],
        audioScript:
          "Summaries usually focus on one compact section of the passage. Use the summary title to find that section immediately, and remember that word-bank summaries use synonyms rather than identical words."
      }
    },
    {
      id: "diagram-label",
      name: "Diagram Label Completion",
      badge: "Visual Scan",
      beginnerFriendly: true,
      orderRule: "Not always in order — follows spatial layout",
      timePerQuestion: "1 min per label",
      whatItTests: "Mapping visual spatial clues (arrows, shapes, positions like 'top', 'beneath', 'attached to') to descriptive text.",
      howToGetAnswers: [
        "Study the diagram for 20 seconds BEFORE reading the text. Look at labels already printed on the diagram (these are your anchor keywords!).",
        "Check arrows and spatial clues: is the blank pointing to an outer layer, a pipe, a wheel, or a downward movement?",
        "Scan the passage for the paragraph that describes how the machine/structure/organism works.",
        "Copy the exact word(s) within the word limit."
      ],
      tipsAndTricks: [
        "Pre-printed diagram labels almost always appear unchanged in the text — scan for them first!",
        "Pay close attention to prepositions of place in the text: 'adjacent to', 'beneath', 'suspended above', 'connected via'."
      ],
      strategies: [
        "Anchor-Label Jump: Use an already-filled label on the diagram to pinpoint the exact paragraph."
      ],
      example: {
        passageTitle: "Tidal Turbines",
        paragraphLabel: "Excerpt",
        paragraphText:
          "Anchored to the seabed by a heavy <span class='evidence-highlight'>concrete base</span>, the central tower supports two rotating <span class='evidence-highlight'>rotor blades</span> positioned beneath the surface.",
        headingsList: [],
        correctAnswer: "Bottom label pointing to seabed foundation (TWO WORDS): concrete base",
        explanation:
          "'Anchored to the seabed' maps directly to the bottom foundation arrow on the diagram."
      },
      exercises: [
        {
          id: "dl-ex-1",
          level: "Beginner",
          prompt: "Read the spatial description and identify the missing label (ONE WORD ONLY).",
          passage:
            "Inside a traditional thermos flask, liquid sits inside a double-walled glass chamber. Between the two glass walls lies a vacuum that stops heat escaping, while a tight rubber stopper seals the top opening.",
          question: "Label pointing to the lid sealing the top opening (ONE WORD ONLY):",
          type: "text",
          acceptedAnswers: ["stopper"],
          displayAnswer: "stopper",
          explanation:
            "'Seals the top opening' describes the 'rubber stopper'. Since the limit is ONE WORD ONLY, write 'stopper' (noun)."
        }
      ],
      video: {
        title: "Diagram Labelling Made Simple for Beginners",
        duration: "08:20",
        youtubeId: "",
        lessonSummary: "Using pre-labelled parts and spatial prepositions to find every label."
      },
      resources: {
        pdfTitle: "Spatial Prepositions Cheat Sheet",
        pdfChecklist: [
          "Scan for labels already printed on the picture.",
          "Look for words like 'beneath', 'outer', 'vertical', 'attached to', 'funnel'.",
          "Double-check the word limit."
        ],
        audioScript:
          "When you see a diagram, never panic. Look at the labels already printed on the image first, scan the passage for those exact parts, and follow spatial prepositions like beneath, above, or beside."
      }
    },
    {
      id: "short-answer",
      name: "Short-Answer Questions",
      badge: "Beginner Friendly",
      beginnerFriendly: true,
      orderRule: "YES — Strictly in passage order",
      timePerQuestion: "1 min per question",
      whatItTests: "Locating factual details (Who, What, Where, When, How much, Why) and answering within strict word/number limits.",
      howToGetAnswers: [
        "Circle the question word (WHO = person/org, WHEN = year/time, WHERE = place, HOW MANY = number/amount, WHY = cause).",
        "Circle the word/number limit.",
        "Scan in passage order for keywords from the question.",
        "Write ONLY the exact noun/number/phrase from the text — NO full sentences!"
      ],
      tipsAndTricks: [
        "Don't waste time writing 'It was invented in 1924.' Write ONLY '1924'!",
        "Check if units like '$' or '%' or 'km' are already part of the text or needed."
      ],
      strategies: [
        "Wh-Word Targetting: Knowing whether you're hunting a number, person, or place halves scanning time."
      ],
      example: {
        passageTitle: "Antarctic Expeditions",
        paragraphLabel: "Excerpt",
        paragraphText:
          "Although Shackleton's ship Endurance sank in November 1915, <span class='evidence-highlight'>all 28 crew members survived after camping on drifting pack ice before reaching Elephant Island.</span>",
        headingsList: [],
        correctAnswer: "Question: 'How many sailors aboard the Endurance stayed alive?' (A NUMBER) → 28",
        explanation:
          "'Stayed alive' = survived; 'all 28 crew members' gives the exact number 28."
      },
      exercises: [
        {
          id: "sa-ex-1",
          level: "Beginner",
          prompt: "Answer using NO MORE THAN TWO WORDS AND/OR A NUMBER.",
          passage:
            "Built in 1863, the London Underground became the world's first subterranean passenger railway, originally powered by coal-burning steam locomotives.",
          question: "In which year did the London Underground open?",
          type: "text",
          acceptedAnswers: ["1863"],
          displayAnswer: "1863",
          explanation:
            "'In which year' targets a number/year -> 1863."
        }
      ],
      video: {
        title: "Short-Answer Questions — Fast Points in Passage 1",
        duration: "07:45",
        youtubeId: "",
        lessonSummary: "Using Wh-words to scan fast and trimming extra filler words."
      },
      resources: {
        pdfTitle: "Wh-Question & Number Formats Guide",
        pdfChecklist: [
          "Never write a full sentence.",
          "Identify the target type (person, year, place, reason) before scanning.",
          "Copy exact spelling from the passage."
        ],
        audioScript:
          "Short-answer questions appear in passage order and are great for banking fast marks. Identify the Wh-word first, scan for keywords, and write only the exact word or number without building a full sentence."
      }
    }
  ]
};
