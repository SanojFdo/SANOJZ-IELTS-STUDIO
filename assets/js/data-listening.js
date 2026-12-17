/**
 * SANOJZ IELTS STUDIO — Complete Listening Mastery Data
 * Covers: Skill Approach + ALL 5 Core Listening Question Types across Parts 1–4
 */
window.IELTS_LISTENING_DATA = {
  skill: "listening",
  title: "IELTS Listening Mastery",
  subtitle: "Parts 1–4 & Every Question Type — Distractor Traps, Interactive Audio Studio, Prediction Drills & Strategies",
  accent: "sky",
  overview: {
    duration: "30 minutes audio + 10 mins transfer (Paper) / 2 mins check (Computer)",
    questions: "40 questions across 4 Parts (10 questions each, played ONCE ONLY!)",
    timePlan: [
      { label: "Part 1 (Everyday Dialogue)", time: "Q1–10 • Easiest", note: "Booking, registration, dates, prices, names spelled out. Aim for 9–10/10!" },
      { label: "Part 2 (Everyday Monologue)", time: "Q11–20 • Maps & MCQs", note: "Tour guide, museum, campus layout, facilities. Watch spatial directions!" },
      { label: "Part 3 (Academic Discussion)", time: "Q21–30 • 2–3 Speakers", note: "Students + tutor debating a project. Heavy distractors & speaker agreement traps." },
      { label: "Part 4 (Academic Lecture)", time: "Q31–40 • No Break!", note: "University monologue (note/summary completion). Listen for signposting phrases!" }
    ],
    howToApproach: [
      "USE THE 30-SECOND PREP TIME GOLD: Never sit idle! Underline keywords, predict the word type (Number? Price? Plural noun? Verb?), and check the word limit.",
      "LISTEN FOR DISTRACTORS (Self-Corrections): Speakers constantly say an answer and change it ('Let's meet on Tuesday... oh wait, the hall is booked, make it Thursday!').",
      "WATCH PLURALS & SPELLING: Missing an '-s' on 'tickets' or misspelling 'February / accommodation' costs the full mark!",
      "IF YOU MISS ONE, LET IT GO IMMEDIATELY: Don't freeze on Q14 while Q15 and Q16 pass by!",
      "Listen for SIGNPOSTING phrases in Part 4 ('Moving on to...', 'A second factor is...', 'In contrast to earlier theories...')."
    ],
    beginnerGuide: "Beginners often panic because the audio plays only once. The secret is PREDICTION: before the audio even starts, look at the words around each gap. Knowing whether you're listening for a postcode, a day of the week, or a singular noun makes your ears lock onto the answer automatically!"
  },
  questionTypes: [
    {
      id: "list-form-note",
      name: "Form / Note / Table / Flow-Chart Completion (Parts 1 & 4)",
      badge: "40% of Test!",
      beginnerFriendly: true,
      orderRule: "YES — Strictly in audio order",
      timePerQuestion: "Predict in 20–30s before audio starts",
      whatItTests: "Catching exact factual details (names, dates, phone numbers, prices, single nouns) and ignoring self-correction distractors.",
      howToGetAnswers: [
        "Circle the word/number limit ('ONE WORD AND/OR A NUMBER').",
        "Look at the label BEFORE the blank: 'Date of arrival:', 'Fee: $_____', 'Material used: _____'.",
        "Predict the grammar & category (e.g., if 'a _____' precedes the blank, expect a singular countable noun starting with a consonant sound!).",
        "Write down numbers/letters immediately while listening — especially doubled letters ('double L') and tricky pairs (13 vs 30, 15 vs 50, A vs E, G vs J)."
      ],
      tipsAndTricks: [
        "Part 1 ALWAYS includes a spelled-out surname or street name — practice the alphabet at natural speed!",
        "Zero can be spoken as 'oh', 'zero', or 'nought'. Double numbers like '77' can be spoken 'double seven'.",
        "Currency symbols ($ / £) or units (km / %) printed on the paper mean you DON'T need to write them again, though writing numbers clearly is key."
      ],
      strategies: [
        "Two-Column Eye Tracking: Keep your eyes on the NEXT question as well as the current one so if the speaker jumps fast, you never lose your place."
      ],
      example: {
        passageTitle: "Part 1 Audio Script Excerpt (Sports Centre Membership)",
        paragraphLabel: "Playable Audio Script",
        paragraphText:
          "<strong>Receptionist:</strong> So that's the Silver Plan at £42 a month. Would you like to start on the 14th of October?<br><strong>Caller:</strong> Actually, <span class='evidence-highlight'>I'm away that week—let's make it the 21st of October</span>, please. And my surname is <span class='evidence-highlight'>K-E-L-L-Y</span>, no, sorry, <span class='evidence-highlight'>K-E-L-L-E-Y</span> with an E before the Y.",
        headingsList: [],
        correctAnswer: "Start Date: 21st October (NOT 14th!) | Surname: KELLEY (NOT KELLY!)",
        explanation:
          "Classic IELTS Part 1 double-trap: the speaker rejects the 14th and corrects the spelling of Kelly to K-E-L-L-E-Y."
      },
      audioTrack: {
        title: "Part 1 Sample Dialogue: Gym Registration (With Distractors)",
        script:
          "Receptionist: Good morning, Riverside Fitness. How can I help? Caller: Hi, I'd like to register for the evening swimming pass. Receptionist: Certainly. Is that the standard thirty-five pound monthly option? Caller: Actually, I saw your student rate online—twenty-four pounds per month. Receptionist: Right, twenty-four pounds it is! Can I take your surname? Caller: Yes, it's Hargrave, spelled H-A-R-G-R-A-V-E. Receptionist: And your street address? Caller: Fourteen Oakwood Avenue. Oh, wait—we moved last Tuesday! It's now forty-two Oakwood Avenue."
      },
      exercises: [
        {
          id: "lf-ex-1",
          level: "Beginner",
          prompt: "Press 'Play Audio' above (or read the dialogue carefully) and answer the Part 1 form fields! Watch the distractors.",
          passage: "Listen carefully for the final confirmed price and final street number.",
          question: "What is the FINAL monthly fee the caller will pay?",
          options: ["£35", "£24", "£42"],
          answerIndex: 1,
          explanation:
            "£35 was the standard rate, but the caller switched to the £24 student rate! (£42 was the new house number, 42 Oakwood Avenue!)"
        },
        {
          id: "lf-ex-2",
          level: "Beginner",
          prompt: "From the same Part 1 Audio Track above, type the FINAL house number.",
          passage: "Remember: 'Fourteen Oakwood Avenue. Oh, wait—we moved last Tuesday! It's now forty-two Oakwood Avenue.'",
          question: "Current house number (NUMBER ONLY):",
          type: "text",
          acceptedAnswers: ["42", "forty-two"],
          displayAnswer: "42",
          explanation:
            "14 was their old address before moving last Tuesday; 42 is the current confirmed number."
        }
      ],
      video: {
        title: "Part 1 & Part 4 Completion — Beating Self-Correction Traps",
        duration: "13:05",
        youtubeId: "",
        lessonSummary: "Predicting parts of speech, surviving fast Part 4 lectures, and number/spelling drills."
      },
      resources: {
        pdfTitle: "IELTS Listening Spelling & Number Traps List (100 Words)",
        pdfChecklist: [
          "Top misspelled words: accommodation, Wednesday, February, library, environment, government.",
          "Always listen past 'Actually / Sorry / Wait' for the real answer.",
          "Check singular vs plural (-s) using grammar clues."
        ],
        audioScript:
          "In Form and Note completion, your best friend is prediction. Use the 30-second preparation gap to guess whether each blank is a number, a date, or a plural noun, and stay alert after words like wait, sorry, or actually."
      }
    },
    {
      id: "list-mcq",
      name: "Multiple Choice Questions (Parts 2 & 3)",
      badge: "Distractor Heavy",
      beginnerFriendly: false,
      orderRule: "YES — Follows audio order",
      timePerQuestion: "Use prep time to underline differences between A, B, C",
      whatItTests: "Understanding speaker agreement, reasons, attitudes, and catching subtle paraphrases when ALL 3 options are mentioned in the audio!",
      howToGetAnswers: [
        "In Parts 2 & 3, the speakers will almost ALWAYS mention words from ALL three options (A, B, and C)!",
        "During prep time, read the question STEM carefully and underline the 1–2 key words that separate A, B, and C.",
        "Listen for NEGATIVE / REJECTION markers on wrong options: 'used to be', 'too expensive', 'unfortunately cancelled', 'I disagree'.",
        "In Part 3 (two students talking), wait until BOTH speakers agree on the final decision — Student A might suggest Option A, and Student B says 'Hmm, no, let's do Option C instead' -> 'Good point!'."
      ],
      tipsAndTricks: [
        "DON'T tick Option A the instant you hear a word from Option A! Wait 5 seconds for the 'but / however / on the other hand'!",
        "Look out for synonyms: Audio says 'was far too noisy' -> Option says 'lack of quiet space'."
      ],
      strategies: [
        "Cross-Out While Listening: Physically cross out eliminated options A/B/C as soon as speakers reject them."
      ],
      example: {
        passageTitle: "Part 3 Discussion Excerpt (Choosing a Research Topic)",
        paragraphLabel: "Agreement Trap",
        paragraphText:
          "<strong>Maya:</strong> I thought we could research electric buses, since the council just bought ten.<br><strong>Liam:</strong> True, though <span class='evidence-highlight'>Prof. Grant warned there isn't enough local data yet</span>. What about bicycle lanes?<br><strong>Maya:</strong> Actually, another group took cycling yesterday. <span class='evidence-highlight'>Rainwater harvesting on campus has loads of records—let's lock that in.</span><br><strong>Liam:</strong> <span class='evidence-highlight'>Perfect, agreed!</span>",
        headingsList: [],
        correctAnswer: "Which topic do the students decide to study? → C. Campus rainwater harvesting (A rejected: lack of data; B rejected: taken by another group).",
        explanation:
          "All three topics are spoken aloud! Only Option C receives mutual agreement."
      },
      audioTrack: {
        title: "Part 3 Sample: Two Students Discussing a Field Trip",
        script:
          "Elena: So for Saturday's geography trip, should we take the morning train? Tom: Well, the nine o'clock train is fast, but the engineering works mean we'd have to switch to a replacement bus halfway. Elena: Ugh, hassle! What about hiring bikes from the station? Tom: Too risky if it rains—look at the forecast. Honestly, the direct coach leaves at eight-thirty and drops us right outside the museum gates. Elena: Good call, let's book the coach tickets tonight."
      },
      exercises: [
        {
          id: "lmcq-ex-1",
          level: "Standard",
          prompt: "Listen to the Part 3 Audio Track above (or check the script) and identify the agreed transport.",
          passage: "All three transport options are mentioned. Listen for why two are rejected.",
          question: "How do Elena and Tom decide to travel to the museum?",
          options: ["A. By train", "B. By hired bicycle", "C. By direct coach"],
          answerIndex: 2,
          explanation:
            "Train is rejected (engineering works/replacement bus); bicycles are rejected (rain forecast); direct coach is agreed ('Good call, let's book the coach')."
        }
      ],
      video: {
        title: "Part 3 Listening MCQs — Tracking Agreement & Paraphrase",
        duration: "14:50",
        youtubeId: "",
        lessonSummary: "Why all 3 options are always mentioned and how to spot final agreement."
      },
      resources: {
        pdfTitle: "Part 3 Agreement & Rejection Phrases PDF",
        pdfChecklist: [
          "Underline differences between A, B, and C before audio starts.",
          "Never pick the first option you hear mentioned.",
          "Wait for mutual agreement in 2-speaker Part 3 discussions."
        ],
        audioScript:
          "In IELTS Listening multiple choice, every wrong option is usually spoken out loud as a trap. Listen past the first mention and wait for rejection phrases or mutual agreement between the speakers."
      }
    },
    {
      id: "list-map-plan",
      name: "Map / Plan / Diagram Labelling (Part 2)",
      badge: "Spatial Tracking",
      beginnerFriendly: true,
      orderRule: "YES — Follows the speaker's walking tour in order!",
      timePerQuestion: "30s prep to locate 'You Are Here' & Compass",
      whatItTests: "Following spoken directions ('turn left', 'opposite', 'just past', 'in the far corner') around a building floorplan or town map.",
      howToGetAnswers: [
        "Find the STARTING POINT immediately ('Main Entrance', 'Reception', 'You are here', or Compass N/S/E/W).",
        "Trace the speaker's path with your PENCIL TIP (or cursor) as they walk! Never take your eyes off the map.",
        "Note the already-labelled landmarks around each letter A–H (e.g., 'Letter C is across from the Café').",
        "Watch out for 'Before we go in...' or 'If you look back towards the gate...' resets!"
      ],
      tipsAndTricks: [
        "Know these essential spatial phrases cold: 'adjacent to', 'diagonally opposite', 'clockwise', 'further along', 'fork in the path', 'tucked behind'.",
        "Notice whether the map has a Compass Rose — speakers sometimes switch between 'to your left' and 'on the northern side'."
      ],
      strategies: [
        "Pencil-Follow Method: Physically move your pen along the corridors/paths while the speaker talks so you never lose orientation."
      ],
      example: {
        passageTitle: "Part 2 Museum Tour Excerpt",
        paragraphLabel: "Playable Audio Script",
        paragraphText:
          "Welcome inside the Main Foyer. <span class='evidence-highlight'>Directly ahead of you is the Ticket Desk, and if you turn right down the East Corridor, the Gift Shop is the first room on your left, right opposite the cloakroom.</span>",
        headingsList: [],
        correctAnswer: "Path: Main Foyer → Turn Right (East Corridor) → First room on LEFT (opposite cloakroom) = Gift Shop.",
        explanation:
          "Tracing step-by-step from the Main Foyer prevents left/right confusion."
      },
      audioTrack: {
        title: "Part 2 Sample: Botanical Garden Map Tour",
        script:
          "Let's look at your map of the Botanical Gardens. We're standing right now at the South Gate. Walk straight north up the central path past the fountain on your left. Just before you reach the large Glasshouse ahead, take the narrow trail branching off to the right. Follow that path for fifty metres, and you'll see the Butterfly Pavilion tucked neatly on your right-hand side, overlooking the Lily Pond."
      },
      exercises: [
        {
          id: "lmap-ex-1",
          level: "Beginner",
          prompt: "Trace the spoken directions carefully from the South Gate.",
          passage: "Start: South Gate → Walk north past fountain (left) → Before Glasshouse, turn right → 50m → on your right overlooking Lily Pond.",
          question: "Which sequence accurately locates the Butterfly Pavilion?",
          options: [
            "A. To the left of the central path, beside the fountain.",
            "B. Inside the large Glasshouse at the north end.",
            "C. Down the right-hand branch trail before the Glasshouse, beside the Lily Pond."
          ],
          answerIndex: 2,
          explanation:
            "The speaker says 'take the narrow trail branching off to the right' just before the Glasshouse, and the Pavilion is on the right overlooking the Lily Pond."
        }
      ],
      video: {
        title: "Listening Maps — Never Get Lost on Part 2 Tours Again",
        duration: "10:45",
        youtubeId: "",
        lessonSummary: "Orientation check, compass vs left/right, and pre-labelled landmark anchors."
      },
      resources: {
        pdfTitle: "Top 25 Listening Map Direction Phrases PDF",
        pdfChecklist: [
          "Locate 'You are here' / Entrance / Compass before audio begins.",
          "Move your pencil along the map as the speaker walks.",
          "Check landmarks opposite or next to each letter."
        ],
        audioScript:
          "On Listening map questions, always find the starting point and compass during preparation time, then move your pencil tip along the route in real time as the guide speaks."
      }
    },
    {
      id: "list-matching",
      name: "Matching Questions (Parts 2 & 3)",
      badge: "Synonym Heavy",
      beginnerFriendly: true,
      orderRule: "Numbered items (e.g. Q21–25) are IN ORDER; Box options (A–G) are NOT!",
      timePerQuestion: "Prep by reading the Box options A–G carefully",
      whatItTests: "Matching a sequence of items (e.g. hotel facilities, course modules, book titles) to opinions, problems, or features from a lettered box.",
      howToGetAnswers: [
        "CRITICAL: The NUMBERED list (Q21, Q22, Q23...) is ALWAYS spoken in order! Keep your finger on the numbered items.",
        "Before audio starts, read the LETTERED BOX (A–G) and think of simple synonyms (e.g., 'needs repair' -> 'broken / leaking / out of order'; 'too crowded' -> 'packed / no seats').",
        "When the speaker mentions Q21 (e.g., 'Module 1: Coastal Erosion'), focus 100% on what they say ABOUT it, then pick the matching letter from the box!"
      ],
      tipsAndTricks: [
        "The numbered items are your timeline! You'll never miss your place if you track Q21 → Q22 → Q23 in order.",
        "Check if letters can be used MORE THAN ONCE (or only once) in the instructions."
      ],
      strategies: [
        "Synonym Pre-Translation of the A–G Box during the 30-second prep time."
      ],
      example: {
        passageTitle: "Part 3 Excerpt (Evaluating Study Apps)",
        paragraphLabel: "Paraphrase Match",
        paragraphText:
          "<strong>Q21 FlashMind:</strong> 'Great colours, <span class='evidence-highlight'>though you have to pay $15 every month after day three</span>.'<br><strong>Box Options:</strong> A. Poor design | B. Expensive subscription | C. Helpful audio.",
        headingsList: [],
        correctAnswer: "Q21 FlashMind → B. Expensive subscription",
        explanation:
          "'Pay $15 every month' paraphrases 'Expensive subscription'."
      },
      audioTrack: {
        title: "Part 2 Sample: Community Sports Facilities Update",
        script:
          "First, the swimming pool: we've installed brand-new solar heaters, so the water temperature is much warmer, though note it now closes an hour earlier at eight p.m. Next, the tennis courts: unfortunately, heavy rain cracked the surface last month, so courts three and four are closed for resurfacing until Friday. Finally, the climbing wall: we've hired two certified instructors to run beginner safety workshops every Saturday morning."
      },
      exercises: [
        {
          id: "lmat-ex-1",
          level: "Beginner",
          prompt: "Match the facility from the audio track above to its current status.",
          passage: "Swimming pool: closes at 8pm (new solar heaters). Tennis courts: closed for resurfacing. Climbing wall: beginner workshops.",
          question: "Which facility is currently partially closed due to surface damage?",
          options: ["Swimming pool", "Tennis courts", "Climbing wall"],
          answerIndex: 1,
          explanation:
            "Heavy rain cracked the surface of the tennis courts, closing courts 3 and 4 for resurfacing."
        }
      ],
      video: {
        title: "Listening Matching — Tracking Numbered Items & Box Synonyms",
        duration: "10:15",
        youtubeId: "",
        lessonSummary: "Why numbered questions keep you locked in order while box letters use synonyms."
      },
      resources: {
        pdfTitle: "Matching Synonyms Practice Bank",
        pdfChecklist: [
          "Track numbered questions in spoken order.",
          "Pre-translate box options into everyday synonyms.",
          "Check if options may repeat."
        ],
        audioScript:
          "In Listening Matching tasks, the numbered questions always follow the audio order, while the lettered box options use synonyms. Pre-translate the box options during your thirty seconds of prep time."
      }
    },
    {
      id: "list-short-sentence",
      name: "Sentence / Summary Completion & Short Answers",
      badge: "Part 4 Academic",
      beginnerFriendly: true,
      orderRule: "YES — Strictly in audio order",
      timePerQuestion: "Check grammar fit + word limit",
      whatItTests: "Catching key nouns/verbs/adjectives during fast explanations and fitting them grammatically into summarized sentences.",
      howToGetAnswers: [
        "Notice how IELTS paraphrases the words AROUND the blank: if the paper says 'allows researchers to measure _____', the audio might say 'enables scientists to calculate soil moisture'.",
        "Check the word right BEFORE the blank (prepositions like 'in / on / by / with' and articles 'a / an / the' protect your grammar!).",
        "Listen for stress/intonation: speakers naturally stress key content words!"
      ],
      tipsAndTricks: [
        "Never write a word that makes the printed sentence grammatically broken (e.g., 'increase of _____' needs a noun, not a verb!).",
        "In Part 4, use the Bullet Headings as landmarks so you know immediately when the lecturer moves to the next subsection."
      ],
      strategies: [
        "Preposition & Grammar Guardrail + Signpost Listening."
      ],
      example: {
        passageTitle: "Part 4 Lecture Excerpt (Ancient Bridges)",
        paragraphLabel: "Paraphrased Audio",
        paragraphText:
          "Audio: 'Rather than using mortar, Roman engineers relied on <span class='evidence-highlight'>gravity</span> and tightly wedged stones to keep arches standing.'<br>Question (ONE WORD): 'Roman arches stayed upright without mortar thanks to _____.'",
        headingsList: [],
        correctAnswer: "gravity",
        explanation:
          "'Relied on' = 'thanks to'; 'keep arches standing' = 'stayed upright'. Exact ONE WORD answer: gravity."
      },
      audioTrack: {
        title: "Part 4 Mini-Lecture: Deep-Sea Bioluminescence",
        script:
          "Moving on to why deep-sea creatures produce their own light. Around eighty percent of organisms living below two hundred metres glow through a chemical reaction called bioluminescence. While predators use glowing lures to attract prey, smaller fish rely on faint blue belly lights as camouflage, matching the dim sunlight filtering from above so hunters beneath cannot spot their shadows."
      },
      exercises: [
        {
          id: "lss-ex-1",
          level: "Beginner",
          prompt: "Complete the Part 4 lecture note using ONE WORD ONLY from the audio track.",
          passage: "Sentence: 'Small deep-sea fish use faint blue lights on their bellies as _____ to hide their shadows from hunters.'",
          question: "Missing ONE WORD:",
          type: "text",
          acceptedAnswers: ["camouflage"],
          displayAnswer: "camouflage",
          explanation:
            "Audio: 'rely on faint blue belly lights as camouflage'. Exact word = camouflage."
        }
      ],
      video: {
        title: "Surviving Part 4 Lectures Without Losing Your Place",
        duration: "12:55",
        youtubeId: "",
        lessonSummary: "Signposting phrases, paraphrased pre-blank words, and spelling accuracy."
      },
      resources: {
        pdfTitle: "Part 4 Academic Lecture Signposting Phrases PDF",
        pdfChecklist: [
          "Topic shift cues: 'Turning now to...', 'Another aspect is...', 'However, recent studies...'",
          "Check word limit + grammar fit after every answer.",
          "Double-check spelling during the transfer/check minutes."
        ],
        audioScript:
          "Part 4 has no pause in the middle, so follow the printed bullet headings as landmarks and listen for lecture signposts like turning now to or another crucial factor."
      }
    }
  ]
};
