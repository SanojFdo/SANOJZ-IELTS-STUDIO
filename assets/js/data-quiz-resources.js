/**
 * SANOJZ IELTS STUDIO — Daily Quiz Bank & Additional Resource Vault
 */
window.IELTS_QUIZ_RESOURCES = {
  dailyQuizzes: [
    {
      id: "dq-1",
      skill: "Reading",
      level: "Beginner",
      type: "TFNG Trap",
      question:
        "Passage: 'Roughly 60% of marine plastic originates from land-based rivers, while lost fishing gear accounts for much of the remainder.'\nStatement: 'All ocean plastic pollution comes from commercial fishing boats.'",
      options: ["TRUE", "FALSE", "NOT GIVEN"],
      answerIndex: 1,
      explanation: "FALSE! The passage directly contradicts 'All' by saying ~60% comes from land-based rivers."
    },
    {
      id: "dq-2",
      skill: "Reading",
      level: "Beginner",
      type: "Matching Headings",
      question:
        "Paragraph: 'Early mechanical clocks required heavy weights and could only stand inside stone church towers. Once the coiled mainspring was invented in the 1400s, clockmakers could shrink timepieces enough to fit inside pockets.'\nChoose the best headline:",
      options: [
        "A. Why church towers stopped ringing bells",
        "B. A technical breakthrough that made clocks portable",
        "C. The high price of pocket watches in Europe"
      ],
      answerIndex: 1,
      explanation: "The coiled mainspring shrunk clocks from stone towers into pockets — portability!"
    },
    {
      id: "dq-3",
      skill: "Writing",
      level: "Beginner",
      type: "Task 1 Overview",
      question: "Which statement is TRUE about an Academic Writing Task 1 Overview paragraph?",
      options: [
        "A. It should list every exact percentage from the chart.",
        "B. It summarizes 2–3 main trends/features WITHOUT numbers or personal opinions.",
        "C. It is optional if you write over 180 words."
      ],
      answerIndex: 1,
      explanation: "Without a clear Overview (no numbers, no personal opinions), Task Achievement is capped at Band 5.0."
    },
    {
      id: "dq-4",
      skill: "Writing",
      level: "Standard",
      type: "Task 2 Thesis",
      question:
        "Prompt: 'Some people think zoos are cruel; others argue they protect endangered species. Discuss both views and give your opinion.'\nWhat happens if you ONLY write about why zoos protect species?",
      options: [
        "A. Band 8 if your vocabulary is advanced.",
        "B. Severe Task Response penalty (usually Band 5.0–5.5) because you ignored one side.",
        "C. Only Coherence is affected."
      ],
      answerIndex: 1,
      explanation: "You MUST discuss BOTH views AND state your own opinion."
    },
    {
      id: "dq-5",
      skill: "Listening",
      level: "Beginner",
      type: "Distractor Check",
      question:
        "Audio: 'The workshop starts on May 12th... oh sorry, that's the bank holiday, so we've pushed it back three days to May 15th.'\nWhat should you write for 'Workshop Start Date'?",
      options: ["12 May", "15 May", "3 May"],
      answerIndex: 1,
      explanation: "Self-correction after 'oh sorry' replaces 12th with 15 May."
    },
    {
      id: "dq-6",
      skill: "Listening",
      level: "Beginner",
      type: "Word Limit",
      question:
        "Instruction says: 'Write NO MORE THAN TWO WORDS AND/OR A NUMBER.' Which answer is AUTOMATICALLY WRONG regardless of meaning?",
      options: ["14 April", "well-known author", "three wooden chairs"],
      answerIndex: 2,
      explanation: "'three wooden chairs' is 3 words! ('well-known author' = 2 words because hyphenated 'well-known' counts as 1 word)."
    },
    {
      id: "dq-7",
      skill: "Speaking",
      level: "Beginner",
      type: "Part 1 Technique",
      question: "Examiner asks: 'Do you enjoy reading?' What is the best Part 1 answer length?",
      options: [
        "A. 'Yes, I do.' (2 seconds)",
        "B. 2–3 natural sentences: direct answer + reason + specific example (~18 seconds).",
        "C. A 2-minute speech about the history of books."
      ],
      answerIndex: 1,
      explanation: "Use the A.R.E. rule (Answer + Reason + Example) in Part 1 without over-talking."
    },
    {
      id: "dq-8",
      skill: "Speaking",
      level: "Standard",
      type: "Part 3 Strategy",
      question: "In Speaking Part 3, how should your focus shift compared to Part 1?",
      options: [
        "A. Talk only about your childhood memories.",
        "B. Zoom out to society, trends, comparisons, and balanced nuance.",
        "C. Speak faster using as many slang words as possible."
      ],
      answerIndex: 1,
      explanation: "Part 3 tests abstract, society-level discussion and analytical reasoning."
    },
    {
      id: "dq-9",
      skill: "Vocabulary",
      level: "Beginner",
      type: "Reading Synonym",
      question: "In an IELTS Reading passage, which phrase most closely paraphrases 'indispensable' in the question?",
      options: ["completely optional", "absolutely essential", "recently banned"],
      answerIndex: 1,
      explanation: "'Indispensable' = impossible to do without = absolutely essential."
    },
    {
      id: "dq-10",
      skill: "Vocabulary",
      level: "Standard",
      type: "Writing Academic",
      question: "In a Task 1 Bar Chart showing '25% of adults', which paraphrase is accurate and natural?",
      options: ["one in four adults", "almost half of adults", "a vast majority of adults"],
      answerIndex: 0,
      explanation: "25% = one quarter = one in four."
    }
  ],

  pdfs: [
    {
      id: "pdf-reading-master",
      skill: "Reading",
      level: "Beginner & All Levels",
      title: "All 11 Reading Question Types — One-Page Field Guide",
      summary: "Passage order rules, time allocation (15-20-25), TFNG vs YNNG matrix, and Matching Headings workflow.",
      sections: [
        { heading: "Golden Time Split", points: ["Passage 1: 15–17 mins", "Passage 2: 20 mins", "Passage 3: 23 mins (Transfer answers as you go — NO extra time!)"] },
        { heading: "In-Order vs Out-of-Order", points: ["In Order: TFNG, YNNG, Sentence/Summary Completion, Short Answer, MCQ, Matching Sentence Endings.", "Out of Order: Matching Headings (do FIRST), Matching Features, Matching Information (do LAST)."] },
        { heading: "Matching Headings 4-Step Rule", points: ["1. Read headings first.", "2. Read 1st sentence + Contrast pivot ('However/But') + Last sentence.", "3. Summarize paragraph in 5 simple words.", "4. Avoid 1-word detail traps."] }
      ]
    },
    {
      id: "pdf-writing-pack",
      skill: "Writing",
      level: "Beginner & Band 8+",
      title: "Writing Task 1 & Task 2 Blueprint + Linking Bank",
      summary: "All 15 Task 1 (Acad/GT) and Task 2 essay structures, mandatory Overview rules, and PEEL paragraph checklists.",
      sections: [
        { heading: "Time & Weighting", points: ["Task 2 = 67% of Writing score (Spend 40 mins, min 250 words).", "Task 1 = 33% of Writing score (Spend 20 mins, min 150 words)."] },
        { heading: "Task 1 Academic Checklist", points: ["Intro (Paraphrase)", "Overview (2–3 key trends/stages, NO numbers!)", "Body 1 & Body 2 (Grouped comparisons + exact data)."] },
        { heading: "Task 2 5 Essay Types", points: ["1. Opinion (Agree/Disagree)", "2. Discussion (Both views + opinion)", "3. Adv/Disadv (Watch 'Outweigh'!)", "4. Cause/Problem & Solution", "5. Two-Part Direct Question."] }
      ]
    },
    {
      id: "pdf-listening-traps",
      skill: "Listening",
      level: "Beginner",
      title: "Listening Distractors, Maps & Part 4 Signposting Guide",
      summary: "How to catch self-corrections, master Part 2 map directions, and track Part 4 academic lectures.",
      sections: [
        { heading: "Distractor Red-Flag Words", points: ["Wait / Actually / Sorry / Oh no / Originally / Used to / However.", "Wait 3 seconds after hearing a number or option before locking it in!"] },
        { heading: "Part 2 Map Essentials", points: ["Locate 'You are here' & Compass first.", "Key phrases: adjacent to, diagonally opposite, fork in path, tucked behind."] },
        { heading: "Spelling Watchlist", points: ["accommodation, February, Wednesday, government, environment, necessary, separate."] }
      ]
    },
    {
      id: "pdf-speaking-cuecards",
      skill: "Speaking",
      level: "Beginner & Band 8+",
      title: "Speaking Parts 1–3 Formulas & 2-Minute Cue Card Planner",
      summary: "A.R.E. formula for Part 1, 4-Box 60-second prep grid for Part 2, and O.R.E.C. society zoom-out for Part 3.",
      sections: [
        { heading: "Part 1 (A.R.E.)", points: ["Answer directly → Reason → Mini-example (2–3 sentences)."] },
        { heading: "Part 2 (60s Prep)", points: ["Keywords only: Who/What | Where/When | Vivid Mini-Story | Why it mattered (+ Past-Present-Future backup)."] },
        { heading: "Part 3 (Zoom Out)", points: ["Talk about society, not just yourself. Add nuance: 'Having said that...', 'It largely depends on...'."] }
      ]
    }
  ],

  videos: [
    {
      id: "vid-1",
      skill: "Reading",
      level: "Beginner",
      title: "Reading Mastery: Matching Headings & TFNG Without Running Out of Time",
      duration: "14:20",
      youtubeId: "",
      description: "Full step-by-step walkthrough of Passage 1 & 2 strategies for beginners."
    },
    {
      id: "vid-2",
      skill: "Writing",
      level: "Beginner",
      title: "Writing Task 1 Overview + Task 2 PEEL Essay Blueprint",
      duration: "16:40",
      youtubeId: "",
      description: "How to jump from Band 5.5 to Band 7.5+ using clean paragraph structures."
    },
    {
      id: "vid-3",
      skill: "Listening",
      level: "Standard",
      title: "Beating Part 1 Distractors & Part 3 Agreement Traps",
      duration: "13:05",
      youtubeId: "",
      description: "Real audio breakdown showing why all 3 MCQ options get mentioned."
    },
    {
      id: "vid-4",
      skill: "Speaking",
      level: "Beginner",
      title: "Speak Naturally for 2 Minutes on Any Cue Card (PPF Trick)",
      duration: "14:15",
      youtubeId: "",
      description: "60-second note-taking demo plus Band 8 Part 3 contrast examples."
    }
  ],

  audioTracks: [
    {
      id: "aud-1",
      skill: "Listening",
      level: "Beginner",
      title: "Part 1 Drill: Library Membership & Spelled Names",
      duration: "0:45",
      script:
        "Librarian: Good afternoon, Central Public Library. Would you like to apply for a borrower's card? Visitor: Yes please. Librarian: Great, let's get your details. Surname? Visitor: Fernando—F-E-R-N-A-N-D-O. Librarian: And your date of birth? Visitor: The nineteenth of July, nineteen ninety-eight. Oh, and could I borrow e-books too? Librarian: Absolutely, all memberships include digital audio and e-books up to six items at a time."
    },
    {
      id: "aud-2",
      skill: "Listening",
      level: "Standard",
      title: "Part 4 Lecture Snippet: Urban Heat Islands",
      duration: "0:50",
      script:
        "Today we examine the urban heat island effect. Because dark asphalt roads and concrete roofs absorb solar radiation all day, city centres often stay three to five degrees warmer at night than surrounding rural farmland. One surprisingly cost-effective remedy is painting rooftops with reflective white coatings, which lowers indoor cooling demand by nearly twenty percent during summer peak hours."
    },
    {
      id: "aud-3",
      skill: "Speaking",
      level: "Band 8+ Model",
      title: "Speaking Part 2 Model: A Book That Inspired Me",
      duration: "0:55",
      script:
        "I'd like to talk about a non-fiction book called Atomic Habits by James Clear, which I read two years ago during a busy exam season. Unlike dense academic textbooks, it uses short, memorable stories to show how tiny one-percent daily improvements compound over months. What really stuck with me was the idea of designing your environment—putting your running shoes right beside the door instead of relying purely on willpower. Since reading it, I've applied that exact rule to my daily English practice."
    }
  ]
};
