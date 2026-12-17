/**
 * SANOJZ IELTS STUDIO — Complete Speaking Mastery Data
 * Covers: Skill Approach + Part 1, Part 2 (5 Cue Card Types), Part 3 (5 Abstract Types)
 */
window.IELTS_SPEAKING_DATA = {
  skill: "speaking",
  title: "IELTS Speaking Mastery",
  subtitle: "Parts 1, 2 & 3 — Fluency Formulas, Cue Card 1m/2m Timers, Browser Voice Recorder & Band 8+ Samples",
  accent: "rose",
  overview: {
    duration: "11 – 14 minutes face-to-face (or video call) with a certified examiner",
    questions: "3 Parts: Part 1 (4–5 mins) • Part 2 (3–4 mins) • Part 3 (4–5 mins)",
    timePlan: [
      { label: "Part 1: Intro & Familiar Topics", time: "4–5 mins", note: "10–12 short everyday questions (Home, Work, Hobbies). Give 2–3 natural sentences each!" },
      { label: "Part 2: Cue Card Long Turn", time: "1m Prep + 2m Talk", note: "You speak alone for 1.5–2 minutes. Use bullet points + add a short story!" },
      { label: "Part 3: Two-Way Discussion", time: "4–5 mins", note: "Abstract, society-level questions linked to Part 2. Give 4–5 analytical sentences!" }
    ],
    howToApproach: [
      "SPEAKING IS NOT A MEMORY TEST OR AN IQ TEST: The examiner scores English communication, NOT whether your opinion is 'clever'!",
      "4 Scoring Criteria (25% each): Fluency & Coherence (FC), Lexical Resource (LR), Grammatical Range & Accuracy (GRA), Pronunciation (P).",
      "NEVER give one-word answers ('Yes', 'Colombo', 'Reading books') — always use the A.R.E. rule: Answer + Reason + Example!",
      "Pronunciation does NOT mean copying a British or American accent! Clear word stress, natural intonation, and understandable sounds get Band 8–9 in any Sri Lankan/global accent.",
      "If you make a small grammar slip, correct it calmly ONCE ('I go—sorry, I went there yesterday') and keep flowing!"
    ],
    beginnerGuide: "Afraid of freezing up or running out of ideas? Use simple buying-time phrases ('That's an interesting question—I'd say...', 'Off the top of my head...') and ALWAYS talk about real, specific memories rather than abstract textbook clichés!"
  },
  questionTypes: [
    {
      id: "spk-p1-personal",
      name: "Part 1: Personal, Hometown, Work/Study & Routine Questions",
      badge: "Part 1 • Warm-Up",
      beginnerFriendly: true,
      orderRule: "2–3 Sentences per Answer (Answer + Reason + Mini-Detail)",
      timePerQuestion: "15 – 25 seconds per answer",
      whatItTests: "Natural everyday fluency, present/past/future tense control, and avoiding robotic or memorized answers.",
      howToGetAnswers: [
        "Use the 3-Step A.R.E. Formula: (1) Direct Answer → (2) Reason ('because / mainly since') → (3) Quick Detail/Example ('for instance / especially on weekends').",
        "Keep it conversational — don't deliver a 90-second speech in Part 1 or the examiner will interrupt!",
        "Listen to the TENSE of the question: 'Do you like...' (Present) vs 'Did you use to...' (Past) vs 'Would you like to...' (Conditional)."
      ],
      tipsAndTricks: [
        "Avoid memorized robot openers like 'In this modern era, morning walks are very beneficial for health.' Sound like a friendly human!",
        "If asked about something you dislike ('Do you like cooking?'), honesty is great! ('Not really, to be honest—I'm terrible at timing spices, though I love baking on Sundays.')"
      ],
      strategies: [
        "A.R.E. Formula + Tense Mirroring (match the examiner's verb tense in your very first clause)."
      ],
      example: {
        passageTitle: "Part 1 Sample Q&A: 'Do you prefer mornings or evenings?'",
        paragraphLabel: "Band 8 Natural Response",
        paragraphText:
          "<span class='anno-topic'>I'm definitely more of an evening person.</span> <span class='anno-link'>Mainly because</span> my energy peaks after 6 p.m., when the house finally goes quiet and I can concentrate properly. <span class='anno-vocab'>In fact, I usually save my trickiest study tasks for late at night with a cup of tea.</span>",
        headingsList: [],
        correctAnswer: "3 crisp sentences: Direct Answer + Natural Idiom ('evening person') + Reason + Specific Habit.",
        explanation:
          "Sounds warm, natural, unscripted, and finishes cleanly in ~18 seconds."
      },
      audioTrack: {
        title: "Listen to Band 8 Part 1 Answer: Hometown & Coffee",
        script:
          "Examiner: Tell me about your hometown. Candidate: I'm from Kandy, a lush hill-country city in central Sri Lanka. What I love most about it is the cooler climate and the historic lake right in the middle of town, though traffic can get pretty hectic during festival season. Examiner: Do you drink coffee? Candidate: Yes, almost every morning! I'm not picky about fancy espresso, so a quick mug of black coffee usually gets me going before work."
      },
      exercises: [
        {
          id: "sp1-ex-1",
          level: "Beginner",
          prompt: "Upgrade a weak 4-word beginner answer to 'What do you do in your free time?'",
          passage: "Weak answer: 'I watch YouTube videos.'",
          question: "Which response uses the Band 7–8 A.R.E. formula naturally?",
          options: [
            "A. Yes, I like watching videos every day because free time is important for human health.",
            "B. Whenever I get a spare hour, I usually unwind by watching science documentaries on YouTube, mainly because I love learning how everyday gadgets work.",
            "C. Watching videos. Sometimes movies."
          ],
          answerIndex: 1,
          explanation:
            "Option B gives a direct habit + specific genre ('science documentaries') + personal reason, using natural phrasing ('spare hour', 'unwind')."
        }
      ],
      video: {
        title: "Part 1 Speaking — The 3-Sentence A.R.E. Formula",
        duration: "09:30",
        youtubeId: "",
        lessonSummary: "How long to speak, sounding natural, and avoiding robotic textbook answers."
      },
      resources: {
        pdfTitle: "Top 30 Part 1 Topics & Natural Idioms PDF",
        pdfChecklist: [
          "Answer + Reason + Quick Example (2–3 sentences).",
          "Mirror the tense of the examiner's question.",
          "Don't memorize word-for-word scripts."
        ],
        audioScript:
          "In Speaking Part 1, aim for two to three natural sentences per question using Answer, Reason, and Example. Never give a single-word reply, and never recite a robotic memorized speech."
      }
    },
    {
      id: "spk-p2-cuecard",
      name: "Part 2: Cue Card Long Turn (Person, Place, Object, Event, Media)",
      badge: "Part 2 • 2-Minute Solo",
      beginnerFriendly: true,
      orderRule: "1 Minute Prep + Up to 2 Minutes Speaking",
      timePerQuestion: "Aim for 1m 45s – 2m 00s (stop only when examiner thanks you!)",
      whatItTests: "Sustained storytelling, organizing ideas clearly without pausing awkwardly, and mixing past/present/descriptive vocabulary.",
      howToGetAnswers: [
        "1-MINUTE PREP STRATEGY (Write keywords ONLY, never full sentences!): Draw a quick cross or 4 bullets on your scratch paper: WHO/WHAT • WHEN/WHERE • STORY/DETAILS • WHY IT MATTERED.",
        "Follow the bullet points on the card — they are your FREE outline! Use transitions ('As for how I felt...', 'What made it truly memorable was...').",
        "If you finish the 4 bullets at 1 minute 10 seconds, ADD a 'Before / After' or 'Future wish' ('Looking back, I'd love to...').",
        "Keep talking steadily until the examiner says 'Thank you' — being interrupted at 2:00 is a GOOD sign!"
      ],
      tipsAndTricks: [
        "Use the P.P.F. (Past – Present – Future) expansion trick if you run dry early!",
        "Tell a specific true (or realistic) mini-story — details like colours, weather, or one funny dialogue make your Fluency & Lexical Resource soar!"
      ],
      strategies: [
        "4-Box Note Grid in 60 seconds: 15 seconds per bullet, keywords only, plus 1 high-band adjective per box."
      ],
      example: {
        passageTitle: "Cue Card: 'Describe a skill you learned from an older person'",
        paragraphLabel: "Band 8 Structured Opening + Story Pivot",
        paragraphText:
          "<span class='anno-topic'>I'd like to talk about how my grandfather taught me to repair bicycles when I was about twelve.</span> <span class='anno-link'>Back then</span>, my chain kept slipping off on the way to school, so one Saturday morning he pulled out a rusty toolbox in our veranda. <span class='anno-vocab'>Patiently, he walked me through adjusting the brakes and patching a punctured inner tube</span>, and what struck me most wasn't just the mechanical trick, but his calm attitude whenever something jammed...",
        headingsList: [],
        correctAnswer: "Hits Who + When + Where + Specific Visual Details + Emotional Reflection.",
        explanation:
          "Concrete imagery ('rusty toolbox in our veranda', 'patching a punctured inner tube') naturally displays Band 8 vocabulary without forced big words."
      },
      audioTrack: {
        title: "Listen to Band 8 Part 2 Mini-Talk: A Memorable Place",
        script:
          "One place that left a lasting impression on me is Galle Fort on Sri Lanka's southern coast. I visited it three years ago during a quiet weekend trip with two close friends. Unlike busy commercial cities, the fort has narrow cobblestone streets, colonial-era Dutch architecture, and wide stone ramparts overlooking the Indian Ocean. What made the visit truly unforgettable was walking along the sea wall just before sunset, watching local kids fly kites while the sky turned bright orange. Even today, whenever work feels overwhelming, I picture that peaceful ocean breeze."
      },
      exercises: [
        {
          id: "sp2-ex-1",
          level: "Beginner",
          prompt: "Practice your 1-minute note-taking strategy! What should you write during your 60-second Part 2 prep time?",
          passage: "You only have 60 seconds before you must speak for 2 minutes.",
          question: "Which prep-note style works best?",
          options: [
            "A. Write out a full 12-sentence script word-for-word.",
            "B. Write 4 short keyword clusters (Who/Where, 2 vivid details, Feeling/Why) + 2–3 strong vocab words.",
            "C. Write nothing and try to wing it silently."
          ],
          answerIndex: 1,
          explanation:
            "Writing full sentences wastes all 60 seconds on just the intro; short keyword triggers keep your eyes up and your speech flowing for the full 2 minutes."
        }
      ],
      video: {
        title: "Part 2 Cue Cards — Never Run Out of Things to Say Before 2 Minutes",
        duration: "14:15",
        youtubeId: "",
        lessonSummary: "The 4-Box 60-Second Prep Method and Past-Present-Future expansion."
      },
      resources: {
        pdfTitle: "50 Most Common Part 2 Cue Cards + PPF Planner PDF",
        pdfChecklist: [
          "Write keywords only during the 1-minute prep.",
          "Tell a specific story with sensory details.",
          "Use Past-Present-Future if you finish early."
        ],
        audioScript:
          "In Part 2, never waste your sixty-second prep time writing full sentences. Jot down four quick keyword clusters covering the bullet points, include one concrete mini-story, and keep speaking until the examiner thanks you."
      }
    },
    {
      id: "spk-p3-abstract",
      name: "Part 3: Two-Way Discussion (Opinion, Compare, Predict, Evaluate)",
      badge: "Part 3 • Band 7–9 Decider",
      beginnerFriendly: false,
      orderRule: "4–5 Analytical Sentences (Generalize — DO NOT talk only about yourself!)",
      timePerQuestion: "35 – 50 seconds per answer",
      whatItTests: "Discussing broader societal trends, comparing generations, evaluating pros/cons, and predicting future shifts using complex grammar.",
      howToGetAnswers: [
        "CRITICAL SHIFT FROM PART 1 TO PART 3: Stop talking about 'me / my family' and talk about 'people in general / society / governments / young professionals'!",
        "Use the O.R.E.C. Structure: (1) Opinion/Direct Answer → (2) Reason → (3) Society Example → (4) Contrast/Nuance ('Having said that...').",
        "Match the Question Pattern: Past vs Present ('used to... whereas today...'), Future Prediction ('is likely to...', 'I wouldn't be surprised if...'), Opinion/Why ('One major driver is...').",
        "Need 3 seconds to think? Use natural thinking bridges: 'That's a tough one—I suppose it depends on...'."
      ],
      tipsAndTricks: [
        "Adding a contrast ('On the one hand... Having said that...') instantly unlocks Band 7+ Coherence & Complex Grammar!",
        "Examiners may challenge your answer ('Really? Don't you think...?') — stay calm! They're testing your ability to defend or refine an idea, NOT telling you you're wrong."
      ],
      strategies: [
        "Zoom Out to Society + Give Nuance ('It depends on age/income/country...')."
      ],
      example: {
        passageTitle: "Part 3 Question: 'How has technology changed the way older and younger generations learn skills?'",
        paragraphLabel: "Band 8.5 Analytical Answer",
        paragraphText:
          "<span class='anno-topic'>Well, the contrast is fairly striking.</span> <span class='anno-link'>In the past</span>, older generations relied heavily on hands-on apprenticeships and face-to-face mentoring, which built patience and strong community ties. <span class='anno-vocab'>Nowadays, by contrast, younger learners can pick up almost any practical skill—from coding to carpentry—through short video tutorials on demand.</span> <span class='anno-link'>Having said that</span>, self-taught online learning still lacks personalized feedback from an experienced mentor.",
        headingsList: [],
        correctAnswer: "Compares Past vs Present + Society-level examples + Balanced nuance ('Having said that...').",
        explanation:
          "Stays completely at the societal/generational level and naturally integrates comparison, passive/complex clauses, and discourse markers."
      },
      audioTrack: {
        title: "Listen to Band 8 Part 3 Answer: Remote Work & Cities",
        script:
          "Examiner: Do you think traditional office buildings will disappear in the future? Candidate: I doubt they'll disappear completely, though their role is definitely shifting. On one hand, remote work saves companies huge amounts on rent and spares employees exhausting daily commutes. Having said that, face-to-face collaboration sparks spontaneous ideas and helps junior staff learn by watching senior colleagues. So in the future, I imagine most firms will settle on a hybrid model rather than closing offices altogether."
      },
      exercises: [
        {
          id: "sp3-ex-1",
          level: "Standard",
          prompt: "Spot the most common Part 3 mistake when answering: 'Why do people in cities often feel less connected to their neighbours?'",
          passage: "Remember: Part 3 requires broader societal analysis, not a personal anecdote alone.",
          question: "Which opening sets up a Band 8 Part 3 response?",
          options: [
            "A. My neighbour Mr. Silva never talks to me because he works at a bank.",
            "B. I think there are two main social factors behind this: long working hours and high-rise apartment layouts that offer fewer shared spaces.",
            "C. Yes, neighbours are important."
          ],
          answerIndex: 1,
          explanation:
            "Option B zooms out to society ('long working hours', 'apartment layouts') instead of staying stuck in personal Part 1 mode (Option A)."
        }
      ],
      video: {
        title: "Speaking Part 3 — Zooming Out & Using Contrast for Band 8+",
        duration: "13:50",
        youtubeId: "",
        lessonSummary: "Moving from personal stories to abstract analysis with O.R.E.C."
      },
      resources: {
        pdfTitle: "Part 3 Discourse Markers & Future Prediction Phrases PDF",
        pdfChecklist: [
          "Zoom out: talk about society, not just yourself.",
          "Add contrast: 'Having said that...', 'On the flip side...'.",
          "If challenged by the examiner, defend calmly—it's a normal test technique!"
        ],
        audioScript:
          "The golden rule for Speaking Part 3 is to zoom out from your personal life to society as a whole. Give a clear opinion, explain a wider reason or trend, and add a balanced contrast with phrases like having said that."
      }
    }
  ]
};
