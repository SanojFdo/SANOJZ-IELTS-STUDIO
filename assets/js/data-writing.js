/**
 * SANOJZ IELTS STUDIO — Complete Writing Mastery Data
 * Covers: Skill Approach + Task 1 Academic (7), Task 1 GT (3), Task 2 Essays (5) = 15 Types
 */
window.IELTS_WRITING_DATA = {
  skill: "writing",
  title: "IELTS Writing Mastery",
  subtitle: "Task 1 (Academic & General Training) + Task 2 Essays — Structures, Band 8+ Models, Time Management & Practice Pad",
  accent: "amber",
  overview: {
    duration: "60 minutes total (Task 1: 20 mins | Task 2: 40 mins)",
    questions: "Task 1 (min. 150 words, 33% of score) & Task 2 (min. 250 words, 67% of score)",
    timePlan: [
      { label: "Task 2 FIRST (Recommended!)", time: "40 mins", note: "Task 2 is worth DOUBLE Task 1 (67% of your Writing band). Plan 5m + Write 30m + Check 5m." },
      { label: "Task 1 SECOND", time: "20 mins", note: "Plan 3m + Write 14m + Check 3m. Never skip the Overview paragraph!" },
      { label: "4 Marking Criteria (25% each)", time: "TA/TR • CC • LR • GRA", note: "Task Achievement/Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy." }
    ],
    howToApproach: [
      "ALWAYS write Task 2 first if you struggle with time — losing 5 mins on Task 1 hurts far less than leaving Task 2 unfinished!",
      "In Task 1 Academic, NEVER give personal opinions or invent reasons ('maybe because the economy was bad'). Report ONLY what is shown.",
      "In Task 1 Academic, the OVERVIEW paragraph (2 sentences summarizing main trends/stages WITHOUT numbers) is mandatory — without an Overview, Task Achievement caps at Band 5.0!",
      "In Task 2, spend 5 minutes planning 2 clear body ideas + examples BEFORE writing a single word.",
      "Aim for 165–185 words (Task 1) and 270–300 words (Task 2). Quality + clarity beats 450-word rambling."
    ],
    beginnerGuide: "Beginners often try to memorize giant complex words and make grammar mistakes. Remember: clear structure (4 paragraphs), direct answers to every part of the prompt, and accurate everyday academic phrasing score Band 7+ much faster than forced vocabulary."
  },
  questionTypes: [
    {
      id: "t1-line-graph",
      name: "Task 1 Academic: Line Graph (Trends Over Time)",
      badge: "Task 1 • High Frequency",
      beginnerFriendly: true,
      orderRule: "4-Paragraph Structure (Intro → Overview → Body 1 → Body 2)",
      timePerQuestion: "20 mins (3m plan + 14m write + 3m check)",
      whatItTests: "Describing upward/downward/fluctuating trends over years/months, comparing peaks, lows, and rates of change.",
      howToGetAnswers: [
        "Paragraph 1 (Introduction): Paraphrase the prompt + X/Y axes ('The line graph illustrates the proportion of... between 2000 and 2020').",
        "Paragraph 2 (Overview): Summarize 2 biggest trends WITHOUT numbers ('Overall, while X rose steadily over the period, Y experienced a sharp decline...').",
        "Paragraph 3 (Body 1): Group similar lines (e.g., all rising lines) or first half of timeline, quoting exact start/peak/end figures.",
        "Paragraph 4 (Body 2): Group remaining/contrasting lines or second half, using comparison language ('by contrast', 'overtook', 'reached a trough')."
      ],
      tipsAndTricks: [
        "Use verb+adverb AND adjective+noun variety: 'rose sharply' AND 'experienced a sharp rise'.",
        "Include approximate qualifiers when points sit between grid lines: 'roughly', 'just under', 'approximately', 'slightly over'.",
        "Check the time axis! Past years = Past Simple ('increased'); Future projections = 'is predicted/projected to increase'."
      ],
      strategies: [
        "3-Point Anchor Rule per line: Start value → Peak/Turning point → End value. Don't list every single year mechanically!"
      ],
      example: {
        passageTitle: "Annotated Band 8+ Sample (Electricity Generation 1990–2020)",
        paragraphLabel: "Introduction + Overview + Body Snippet",
        paragraphText:
          "<span class='anno-topic'>The line graph compares the amount of electricity generated from coal, solar, and wind in a European nation between 1990 and 2020.</span><br><br><strong>Overview:</strong> Overall, <span class='anno-link'>whereas</span> coal power declined markedly over the three decades, renewable sources—particularly wind—<span class='anno-vocab'>witnessed substantial growth</span>, eventually <span class='anno-vocab'>surpassing</span> fossil fuels.<br><br><strong>Body 1:</strong> In 1990, coal dominated production at roughly 120 terawatt-hours (TWh). <span class='anno-link'>However</span>, output <span class='anno-vocab'>plateaued</span> until 2000 before <span class='anno-vocab'>plummeting</span> to a low of 35 TWh by 2020.",
        headingsList: [],
        correctAnswer: "Key Features Highlighted: Blue = Paraphrased Topic | Amber = Linking Contrast | Green = High-Band Trend Verbs",
        explanation:
          "Notice the Overview contains ZERO numbers, while Body 1 selects exact key figures (1990, 2000, 2020) rather than reading every dot."
      },
      exercises: [
        {
          id: "w-line-1",
          level: "Beginner",
          prompt: "Choose the BEST Overview sentence for a line graph showing internet usage rising from 10% to 90% and newspaper reading falling from 75% to 20%.",
          passage: "Remember: A Task 1 Overview must NOT contain specific numbers and must capture the main opposing trends.",
          question: "Which Overview sentence scores highest?",
          options: [
            "A. Overall, internet usage rose from 10% in 2000 to 90% in 2020, while newspapers fell from 75% to 20%.",
            "B. Overall, internet adoption surged dramatically over the period, whereas print newspaper readership experienced a steady decline.",
            "C. In my opinion, people prefer the internet because newspapers are too slow."
          ],
          answerIndex: 1,
          explanation:
            "Option B summarizes the big picture without dumping specific statistics (saved for Body paragraphs) and avoids personal opinion (Option C is a major penalty)."
        }
      ],
      video: {
        title: "Task 1 Line Graph — Band 8 Overview & Trend Vocabulary",
        duration: "15:10",
        youtubeId: "",
        lessonSummary: "Step-by-step grouping method and 12 essential trend verbs/adverbs."
      },
      resources: {
        pdfTitle: "Task 1 Trend Verbs & Prepositions Cheat Sheet",
        pdfChecklist: [
          "rise/fall BY 20% (difference) vs rise/fall TO 80% (final figure).",
          "stand AT 50% (static starting/ending point).",
          "Always write an Overview with NO numbers and NO opinions."
        ],
        audioScript:
          "For Task 1 Line Graphs, never list every year one by one. Group lines logically, include a clear two-sentence overview without figures, and select start, peak, and end data points."
      }
    },
    {
      id: "t1-bar-pie-table",
      name: "Task 1 Academic: Bar Chart, Pie Chart & Table (Static & Dynamic)",
      badge: "Task 1 • Comparison",
      beginnerFriendly: true,
      orderRule: "Intro → Overview (Highest/Lowest) → Grouped Body 1 → Grouped Body 2",
      timePerQuestion: "20 mins",
      whatItTests: "Grouping data by highest/lowest/similar categories and making accurate comparisons ('twice as high as', 'accounted for').",
      howToGetAnswers: [
        "First check: Is there a TIME change (2+ years) or is it STATIC (1 year only)? Use comparison language for static charts!",
        "Overview: Highlight the largest category, the smallest category, and any dramatic contrast.",
        "Group into Body 1 (top/largest items or Year 1) and Body 2 (smaller items or Year 2 / major shifts).",
        "Vary proportion phrasing: '25%', 'a quarter', 'one in four', 'accounted for a fifth', 'the least popular at just 4%'."
      ],
      tipsAndTricks: [
        "Do NOT describe Pie Charts slice-by-slice in clockwise order! Group from biggest to smallest.",
        "In large Tables (20+ numbers), NEVER report every cell — pick highs, lows, and outliers."
      ],
      strategies: [
        "Multiplier Comparisons boost Lexical/Grammar: 'spent nearly three times as much on housing as on transport'."
      ],
      example: {
        passageTitle: "Household Spending (Pie Chart Comparison)",
        paragraphLabel: "Model Comparison Sentence",
        paragraphText:
          "<span class='anno-topic'>Housing constituted the single largest expenditure in both countries</span>, <span class='anno-vocab'>accounting for</span> 32% of budgets in Japan and <span class='anno-link'>slightly more</span> at 36% in the UK—<span class='anno-vocab'>more than double</span> the proportion allocated to healthcare.",
        headingsList: [],
        correctAnswer: "Notice how 3 numbers are woven into ONE natural comparison sentence instead of 3 choppy sentences.",
        explanation:
          "Combining figures using 'more than double' and 'slightly more' demonstrates Band 8 Grammatical Range and Lexical Resource."
      },
      exercises: [
        {
          id: "w-bar-1",
          level: "Beginner",
          prompt: "Fix the grammar in a static bar chart comparison.",
          passage: "Data: Coffee sales = 60%, Tea sales = 20% in 2023 (one single year).",
          question: "Which sentence uses the best Task 1 academic comparison?",
          options: [
            "A. Coffee was 60% and Tea was 20%.",
            "B. Coffee was three times more popular than tea, representing 60% and 20% of sales respectively.",
            "C. Coffee increased to 60%."
          ],
          answerIndex: 1,
          explanation:
            "Option B uses 'three times more popular' and 'respectively'. Option C is wrong because a single-year static chart does NOT show an increase!"
        }
      ],
      video: {
        title: "Pie Charts & Tables — Grouping Highs and Lows Like a Pro",
        duration: "13:40",
        youtubeId: "",
        lessonSummary: "How to summarize 20-cell tables without drowning in numbers."
      },
      resources: {
        pdfTitle: "Fractions, Multipliers & Proportions Reference PDF",
        pdfChecklist: [
          "50% = half | 33% = a third | 25% = a quarter | 20% = a fifth.",
          "Use 'respectively' correctly to pair 2 items and 2 numbers.",
          "Never use trend verbs ('increased') on a single-year static chart!"
        ],
        audioScript:
          "When tackling a static bar chart, pie chart, or table, avoid trend verbs like increased or fell. Focus on ranking, multipliers like twice as much, and the word respectively."
      }
    },
    {
      id: "t1-process",
      name: "Task 1 Academic: Process / Cycle Diagram",
      badge: "Task 1 • Passive Voice",
      beginnerFriendly: true,
      orderRule: "Intro → Overview (Stage count + Start/End) → Stage Group 1 → Stage Group 2",
      timePerQuestion: "20 mins",
      whatItTests: "Sequencing steps clearly using Present Simple PASSIVE voice ('are washed', 'is heated') and time linkers.",
      howToGetAnswers: [
        "Count the total number of steps and identify whether it is a LINEAR process (start → finished product) or CYCLICAL process (repeats endlessly).",
        "Overview: State total stages + starting raw material + final output ('Overall, the linear manufacturing process consists of eight main stages, beginning with... and culminating in...').",
        "Use PASSIVE VOICE for man-made steps ('The beans are roasted') and ACTIVE VOICE for natural cycles ('Water evaporates').",
        "Connect EVERY stage with clear sequencers: 'Initially', 'Subsequently', 'Once this is complete', 'At the final stage'."
      ],
      tipsAndTricks: [
        "DO NOT skip any label shown in the diagram — every stage box must be mentioned!",
        "Use participle clauses for Band 8 grammar: 'Once dried, the leaves are crushed into powder.'"
      ],
      strategies: [
        "Split the process cleanly at a logical midpoint (e.g., harvesting/preparation in Body 1, factory processing/packaging in Body 2)."
      ],
      example: {
        passageTitle: "Glass Bottle Recycling Process",
        paragraphLabel: "Model Body Paragraph",
        paragraphText:
          "<span class='anno-link'>Initially</span>, discarded bottles <span class='anno-vocab'>are collected</span> from public recycling bins and transported by truck to a treatment plant. <span class='anno-link'>Once sorted by colour</span>, the glass <span class='anno-vocab'>is crushed</span> into fine pieces and melted in a high-temperature furnace.",
        headingsList: [],
        correctAnswer: "Grammar Highlight: Present Simple Passive ('are collected', 'is crushed') + Sequencers ('Initially', 'Once sorted').",
        explanation:
          "Because the process happens regularly rather than in one past year, Present Simple Passive is mandatory for manufacturing steps."
      },
      exercises: [
        {
          id: "w-proc-1",
          level: "Beginner",
          prompt: "Choose the correct grammatical structure for a man-made manufacturing step.",
          passage: "Diagram label: 'workers heat mixture to 200°C' (focus on the mixture).",
          question: "Which sentence fits a formal IELTS Process report?",
          options: [
            "A. Then the mixture heats to 200°C.",
            "B. Subsequently, the mixture is heated to 200°C.",
            "C. Later, they was heating the mixture to 200°C."
          ],
          answerIndex: 1,
          explanation:
            "Option B uses formal sequencer 'Subsequently' + correct Present Simple Passive ('is heated')."
        }
      ],
      video: {
        title: "Process Diagrams — Mastering Passive Voice & Sequencers",
        duration: "12:00",
        youtubeId: "",
        lessonSummary: "Natural vs manufacturing processes and turning diagram labels into smooth clauses."
      },
      resources: {
        pdfTitle: "Process Diagram Sequencers & Passive Pack",
        pdfChecklist: [
          "Count stages + identify start and end for the Overview.",
          "Man-made = Passive ('is/are + past participle').",
          "Natural cycle = Active ('rains, flows, evaporates')."
        ],
        audioScript:
          "Process diagrams look intimidating to beginners, but they are actually the easiest Task 1 type once you follow the arrows. State the number of stages in your overview, use present simple passive for factory steps, and never omit a labelled step."
      }
    },
    {
      id: "t1-map",
      name: "Task 1 Academic: Map Comparison (Past vs Present / Future)",
      badge: "Task 1 • Spatial Language",
      beginnerFriendly: true,
      orderRule: "Intro → Overview (Main Transformation) → Area/Zone 1 → Area/Zone 2",
      timePerQuestion: "20 mins",
      whatItTests: "Describing changes to places over time using compass directions (north-west, south) and redevelopment verbs.",
      howToGetAnswers: [
        "Look at the COMPASS ROSE (N/S/E/W) and Legend/Scale immediately.",
        "Overview: Summarize the overall transformation ('Overall, the quiet rural village was transformed into a modern tourist resort, with farmland replaced by leisure facilities').",
        "Check verb tenses carefully: Past → Present uses Past Simple / Present Perfect Passive ('was demolished', 'has been constructed'). Present → Future uses 'is planned to be built / will replace'.",
        "Divide the map logically (e.g., Northern half vs Southern half, or Coastal area vs Inland area)."
      ],
      tipsAndTricks: [
        "Upgrade basic verbs: replaced 'built' with 'erected / constructed / established'; 'destroyed' with 'demolished / cleared / knocked down'; 'stayed same' with 'remained intact / unchanged'."
      ],
      strategies: [
        "Use 'in place of', 'to the east of', 'adjacent to', and 'alongside' to anchor every feature precisely."
      ],
      example: {
        passageTitle: "Town Centre Redevelopment (1995 vs Today)",
        paragraphLabel: "Model Map Description",
        paragraphText:
          "<span class='anno-link'>In the north-eastern corner</span>, the old textile factory <span class='anno-vocab'>was demolished</span> to make way for a multi-storey car park. <span class='anno-link'>Meanwhile</span>, the central park <span class='anno-vocab'>remained largely unchanged</span>, <span class='anno-link'>although</span> a cafe was added <span class='anno-vocab'>adjacent to</span> its southern entrance.",
        headingsList: [],
        correctAnswer: "Spatial & Change Language: 'north-eastern corner', 'was demolished to make way for', 'remained unchanged', 'adjacent to'.",
        explanation:
          "Every change has both a location (compass/preposition) and an accurate passive transformation verb."
      },
      exercises: [
        {
          id: "w-map-1",
          level: "Beginner",
          prompt: "Select the best IELTS verb for removing trees to build houses.",
          passage: "Map 1 (1980): Forest in the north. Map 2 (2020): Housing estate in the north.",
          question: "Which sentence describes this transformation accurately?",
          options: [
            "A. The forest was cleared in order to construct a residential housing estate.",
            "B. The forest was demolished to build houses.",
            "C. The forest stayed in the north with houses."
          ],
          answerIndex: 0,
          explanation:
            "Trees/forests are 'cleared' or 'cut down' (buildings are 'demolished'). Accuracy of collocation boosts Lexical Resource!"
        }
      ],
      video: {
        title: "IELTS Map Changes — Compass Directions & Passive Verbs",
        duration: "11:25",
        youtubeId: "",
        lessonSummary: "How to organize Map 1 vs Map 2 cleanly without repeating 'on the left'."
      },
      resources: {
        pdfTitle: "Map Redevelopment Verbs & Compass Phrases PDF",
        pdfChecklist: [
          "Buildings: demolished, converted into, renovated, expanded.",
          "Trees/Farms: cleared, replaced by, made way for.",
          "Use compass directions (to the north-west of) instead of left/right."
        ],
        audioScript:
          "On IELTS map questions, ditch left and right and use compass points like north-west or south-east. Use cleared for trees, demolished for old buildings, and converted into when a building changes purpose."
      }
    },
    {
      id: "t1-mixed",
      name: "Task 1 Academic: Mixed / Multiple Charts",
      badge: "Task 1 • Band 7+ Challenge",
      beginnerFriendly: false,
      orderRule: "Intro (Both charts) → Overview (Link between both) → Body 1 (Chart 1) → Body 2 (Chart 2)",
      timePerQuestion: "20 mins",
      whatItTests: "Synthesizing two different visuals (e.g., a Pie Chart + a Table, or a Line Graph + a Bar Chart) smoothly.",
      howToGetAnswers: [
        "Intro: Mention BOTH charts clearly ('The bar chart illustrates..., while the table provides data on...').",
        "Overview: Give ONE main takeaway from Chart 1 AND ONE main takeaway from Chart 2 — and mention how they relate if obvious.",
        "Body 1: Summarize Chart 1 cleanly with key numbers.",
        "Body 2: Summarize Chart 2 cleanly with key numbers."
      ],
      tipsAndTricks: [
        "Don't try to mix numbers from Chart 1 and Chart 2 inside every sentence — dedicating Body 1 to Visual 1 and Body 2 to Visual 2 keeps your essay crystal clear!"
      ],
      strategies: [
        "Keep word budget balanced: ~75 words per body paragraph so neither chart is under-described."
      ],
      example: {
        passageTitle: "Pie Chart (Water Use) + Table (Water Cost)",
        paragraphLabel: "Model Overview",
        paragraphText:
          "Overall, agriculture <span class='anno-vocab'>accounts for the vast majority</span> of global water consumption, <span class='anno-link'>while</span> the table reveals that industrial nations pay <span class='anno-vocab'>substantially higher</span> tariffs per cubic metre than developing regions.",
        headingsList: [],
        correctAnswer: "Cleanly covers BOTH visuals in one balanced Overview sentence.",
        explanation:
          "If you only summarize one of the two charts in your Overview, Task Achievement drops!"
      },
      exercises: [
        {
          id: "w-mix-1",
          level: "Standard",
          prompt: "Check what makes a Mixed Chart Overview valid.",
          passage: "Prompt gives a Line Graph (tourist arrivals) and a Pie Chart (tourist spending categories).",
          question: "What MUST the Overview paragraph include?",
          options: [
            "A. Only the highest number from the Pie Chart.",
            "B. One core overall trend/feature from the Line Graph AND one from the Pie Chart.",
            "C. Detailed percentages for all 6 pie slices."
          ],
          answerIndex: 1,
          explanation:
            "Both charts must be represented in the Overview without detailed figures."
        }
      ],
      video: {
        title: "Handling 2 Charts in 20 Minutes (Mixed Task 1)",
        duration: "10:15",
        youtubeId: "",
        lessonSummary: "Balancing word count and writing a unified Overview for double visuals."
      },
      resources: {
        pdfTitle: "Mixed Charts 4-Paragraph Template",
        pdfChecklist: [
          "Intro names both chart types.",
          "Overview summarizes both charts.",
          "Body 1 = Chart A; Body 2 = Chart B."
        ],
        audioScript:
          "When faced with two charts in Task 1, dedicate Body 1 to the first visual and Body 2 to the second, but make sure both your introduction and your overview cover both visuals."
      }
    },
    {
      id: "t1-gt-letters",
      name: "Task 1 General Training: Formal, Semi-Formal & Informal Letters",
      badge: "General Training Only",
      beginnerFriendly: true,
      orderRule: "Greeting → Purpose → Bullet 1 → Bullet 2 → Bullet 3 → Sign-off",
      timePerQuestion: "20 mins (min. 150 words)",
      whatItTests: "Matching tone/register (Formal vs Informal) and covering ALL 3 bullet points thoroughly.",
      howToGetAnswers: [
        "Identify the TONE immediately: Stranger/Company/Official = Formal ('Dear Sir or Madam, ... Yours faithfully,'); Neighbour/Colleague = Semi-Formal ('Dear Mr. Perera, ... Yours sincerely,'); Close Friend = Informal ('Dear Kasun, ... Best wishes,').",
        "State your purpose in the opening 1–2 sentences ('I am writing to complain about / apply for / invite you to...').",
        "Write ONE clear paragraph for EACH of the 3 bullet points in the prompt — never skip or merge away a bullet point!",
        "Add polite closing line before sign-off ('I look forward to hearing from you soon.')."
      ],
      tipsAndTricks: [
        "Formal letters: NO contractions ('I am' not 'I'm'). Informal letters: Contractions ARE expected and natural ('I'm writing', 'can't wait')!",
        "Don't forget a realistic invented detail (dates, flight numbers, items) to make each bullet feel real."
      ],
      strategies: [
        "Bullet-Point Checklist: Tick off Bullet 1, Bullet 2, Bullet 3 physically on your question paper before finishing."
      ],
      example: {
        passageTitle: "Formal Complaint Letter Opening & Sign-Off",
        paragraphLabel: "Register Comparison",
        paragraphText:
          "<strong>Formal:</strong> Dear Sir or Madam,<br>I am writing to <span class='anno-vocab'>express my dissatisfaction</span> regarding a faulty laptop purchased from your Colombo branch on 12 May...<br><em>Yours faithfully,</em><br><br><strong>Informal:</strong> Dear Nimal,<br>I'm so sorry I <span class='anno-vocab'>haven't been in touch</span> lately—things have been hectic at work! Let me tell you about...<br><em>Warm regards,</em>",
        headingsList: [],
        correctAnswer: "Rule: 'Dear Sir/Madam' pairs with 'Yours faithfully'; 'Dear [Name]' pairs with 'Yours sincerely' (formal) or 'Best wishes' (informal).",
        explanation:
          "Mixing formal and informal tone (like writing 'Hey Sir, I'm super mad') severely hurts Task Achievement."
      },
      exercises: [
        {
          id: "w-gt-1",
          level: "Beginner",
          prompt: "Pick the right sign-off for a Formal letter addressed to 'Dear Sir or Madam'.",
          passage: "You are writing a formal complaint to a hotel manager whose name you do not know.",
          question: "Which sign-off is correct?",
          options: ["Yours sincerely,", "Yours faithfully,", "Lots of love,"],
          answerIndex: 1,
          explanation:
            "Unknown name ('Dear Sir or Madam') -> 'Yours faithfully,'. Known surname ('Dear Ms. Fernando') -> 'Yours sincerely,'."
        }
      ],
      video: {
        title: "GT Letter Writing — Tone, Bullet Points & Band 8 Openings",
        duration: "12:30",
        youtubeId: "",
        lessonSummary: "Master Formal, Semi-formal, and Informal letters in one clear blueprint."
      },
      resources: {
        pdfTitle: "GT Letter Openers, Closings & Register Table PDF",
        pdfChecklist: [
          "Cover ALL 3 bullet points equally.",
          "Formal = no contractions; Informal = natural contractions.",
          "Dear Sir/Madam -> Yours faithfully | Dear Mr/Ms X -> Yours sincerely."
        ],
        audioScript:
          "In General Training Task 1, tone is everything. Always dedicate one clear paragraph to each of the three bullet points and match your greeting and sign-off to the relationship."
      }
    },
    {
      id: "t2-opinion",
      name: "Task 2 Essay: Opinion (Agree or Disagree / To What Extent)",
      badge: "Task 2 • Most Common",
      beginnerFriendly: true,
      orderRule: "Intro (Paraphrase + Clear Thesis) → Body 1 → Body 2 → Conclusion",
      timePerQuestion: "40 mins (min. 250 words)",
      whatItTests: "Taking a crystal-clear position from sentence 2 and defending it logically with developed reasons and specific examples.",
      howToGetAnswers: [
        "Decide your stance BEFORE writing: 100% Agree, 100% Disagree, or Balanced (e.g. 'largely agree, though...'). For beginners, a clear 100% Agree or 100% Disagree is easiest to keep coherent!",
        "Intro: Sentence 1 = Paraphrase the topic; Sentence 2 = Clear Thesis ('I strongly agree that... because of X and Y').",
        "Body 1: Topic Sentence (Reason 1) → Explanation (Why/How?) → Concrete Example → Mini-conclusion.",
        "Body 2: Topic Sentence (Reason 2 — or Counter-argument + Rebuttal if balanced) → Explanation → Example.",
        "Conclusion: Restate your stance + summarize both reasons (NO brand-new ideas!)."
      ],
      tipsAndTricks: [
        "Never sit on the fence! If you write 'It has advantages and disadvantages' on an 'Agree/Disagree' prompt without taking a stance, Task Response caps at Band 5.5!",
        "Explain WHY your example proves your point — don't drop fake statistics like '87% of scientists say'."
      ],
      strategies: [
        "PEEL Paragraph Formula: Point → Explain → Example → Link back to thesis."
      ],
      example: {
        passageTitle: "Prompt: Governments should invest more in public transport than new roads.",
        paragraphLabel: "Band 8 Intro + Body 1 Snippet",
        paragraphText:
          "<span class='anno-topic'>While expanding highway networks is often proposed to ease urban gridlock, I firmly believe that public funding is far better directed toward mass transit systems.</span><br><br>First and foremost, <span class='anno-vocab'>reliable rail and bus networks</span> move dramatically more commuters per square metre than private cars. <span class='anno-link'>For instance</span>, cities such as Singapore have kept congestion manageable by pairing frequent metro lines with affordable fares, <span class='anno-vocab'>thereby reducing</span> reliance on single-occupancy vehicles.",
        headingsList: [],
        correctAnswer: "Notice the crystal-clear thesis in sentence 1 and the PEEL structure in Body 1.",
        explanation:
          "The examiner knows the writer's exact opinion immediately in the introduction, and Body 1 develops one strong idea deeply rather than listing 5 shallow bullets."
      },
      exercises: [
        {
          id: "w-op-1",
          level: "Beginner",
          prompt: "Identify the strongest Thesis Statement for 'To what extent do you agree or disagree that university education should be free for everyone?'",
          passage: "An Opinion Thesis must directly state whether you agree or disagree.",
          question: "Which thesis statement will score highest for Task Response?",
          options: [
            "A. This essay will discuss both sides of free university education.",
            "B. I completely agree that tertiary education should be publicly funded, as it promotes social mobility and builds a more skilled workforce.",
            "C. University is very expensive nowadays in many countries around the world."
          ],
          answerIndex: 1,
          explanation:
            "Option B directly answers 'to what extent' AND previews the two body paragraph ideas. Option A answers the wrong question type (Discussion)."
        }
      ],
      video: {
        title: "Agree / Disagree Essays — The Band 8 PEEL Blueprint",
        duration: "16:40",
        youtubeId: "",
        lessonSummary: "How to write clear thesis statements and develop deep body paragraphs."
      },
      resources: {
        pdfTitle: "Task 2 Opinion Essay Structure & Linking Pack",
        pdfChecklist: [
          "State your opinion clearly in BOTH the Intro and Conclusion.",
          "Use PEEL: Point, Explain, Example, Link.",
          "Target 270–295 words."
        ],
        audioScript:
          "For an Agree or Disagree essay, state your exact opinion right in the introduction and stick to it all the way to the conclusion. Use the PEEL method to develop one strong idea per body paragraph."
      }
    },
    {
      id: "t2-discussion",
      name: "Task 2 Essay: Discussion (Discuss Both Views & Give Your Opinion)",
      badge: "Task 2 • High Frequency",
      beginnerFriendly: true,
      orderRule: "Intro (Both views + Your view) → Body 1 (Other view) → Body 2 (Your preferred view) → Conclusion",
      timePerQuestion: "40 mins",
      whatItTests: "Fairly explaining TWO opposing viewpoints AND making your personal opinion unmistakable.",
      howToGetAnswers: [
        "Intro: Paraphrase both viewpoints + state your own opinion clearly ('While some argue X, I believe Y is more persuasive').",
        "Body 1 (The view you disagree with / first view): Use distancing language ('Proponents of X argue that...'). Give a real reason why reasonable people hold this view.",
        "Body 2 (The view you support): Use stronger endorsement ('On the other hand, I contend that Y...'). Develop why this view is stronger.",
        "Conclusion: Summarize both views and firmly restate your own."
      ],
      tipsAndTricks: [
        "A common Band 5/6 mistake: forgetting to give YOUR OWN opinion! Check the prompt — it almost always says 'and give your own opinion'.",
        "Put YOUR preferred view in Body 2 so your argument flows naturally into your Conclusion!"
      ],
      strategies: [
        "Distancing Phrases for Body 1: 'Advocates contend that...', 'From this perspective...', 'It is frequently argued that...'."
      ],
      example: {
        passageTitle: "Prompt: Some say children should start school early; others say play until age 7.",
        paragraphLabel: "Model Intro",
        paragraphText:
          "<span class='anno-topic'>Views differ on whether formal schooling should begin at age four or be delayed until seven.</span> <span class='anno-link'>Although</span> early classroom instruction can build basic literacy sooner, <span class='anno-vocab'>I believe</span> postponing formal academics allows healthier social and emotional development.",
        headingsList: [],
        correctAnswer: "Covers View A + View B + Personal Opinion in 2 clean sentences.",
        explanation:
          "Clear contrast ('Although...') sets up Body 1 (early literacy) and Body 2 (healthy play-based development = writer's stance)."
      },
      exercises: [
        {
          id: "w-disc-1",
          level: "Beginner",
          prompt: "Check paragraph order for a Discussion + Opinion essay.",
          passage: "You agree with View B (working from home is better than office work).",
          question: "Where should you explain View A (office work)?",
          options: [
            "A. Skip View A completely so your opinion is stronger.",
            "B. Explain View A fairly in Body 1 using distancing language, then argue View B in Body 2.",
            "C. Put View A only in the Conclusion."
          ],
          answerIndex: 1,
          explanation:
            "You MUST discuss BOTH views equally in the body paragraphs; putting your preferred view in Body 2 makes the essay flow seamlessly."
        }
      ],
      video: {
        title: "Discuss Both Views + Opinion — Avoiding the Missing-Opinion Trap",
        duration: "14:05",
        youtubeId: "",
        lessonSummary: "Distancing phrases and structuring Body 1 vs Body 2 cleanly."
      },
      resources: {
        pdfTitle: "Discussion Essay Phrases & Blueprint PDF",
        pdfChecklist: [
          "Discuss BOTH views in separate body paragraphs.",
          "Include YOUR opinion in Intro, Body 2, and Conclusion.",
          "Never introduce a new view in the Conclusion."
        ],
        audioScript:
          "In a Discuss Both Views essay, make sure you never skip either side. Put the view you disagree with in Body 1 using neutral phrasing like advocates argue, and put your preferred view in Body 2."
      }
    },
    {
      id: "t2-adv-disadv",
      name: "Task 2 Essay: Advantages & Disadvantages",
      badge: "Task 2 • 2 Sub-Types!",
      beginnerFriendly: true,
      orderRule: "Intro → Body 1 (Advantages) → Body 2 (Disadvantages) → Conclusion",
      timePerQuestion: "40 mins",
      whatItTests: "Evaluating benefits and drawbacks — AND spotting whether the prompt asks 'Do advantages OUTWEIGH disadvantages?' (which demands a judgement!).",
      howToGetAnswers: [
        "CHECK THE EXACT QUESTION: Type A ('What are the advantages and disadvantages?') = Objective overview. Type B ('Do the advantages outweigh the disadvantages?') = You MUST state which side is stronger!",
        "Intro: Paraphrase topic + outline (or state which side outweighs in Type B).",
        "Body 1: 1–2 well-explained Advantages with examples.",
        "Body 2: 1–2 well-explained Disadvantages with examples (if Type B and Advantages outweigh, frame disadvantages as manageable/minor).",
        "Conclusion: Restate summary (and verdict for Outweigh prompts)."
      ],
      tipsAndTricks: [
        "For 'Outweigh' prompts, failing to declare which side is greater drops Task Response significantly!"
      ],
      strategies: [
        "Quality over quantity: 2 deeply explained advantages beat a shopping list of 5 un-explained points."
      ],
      example: {
        passageTitle: "Prompt: Remote work has become common. Do the advantages outweigh the disadvantages?",
        paragraphLabel: "Model Outweigh Thesis",
        paragraphText:
          "While working from home can trigger feelings of isolation, <span class='anno-topic'>I believe its benefits—namely lower commuting stress and greater schedule flexibility—decisively outweigh these drawbacks.</span>",
        headingsList: [],
        correctAnswer: "Clear Outweigh Verdict in the Introduction.",
        explanation:
          "Uses 'decisively outweigh' to directly answer the prompt's comparative question."
      },
      exercises: [
        {
          id: "w-adv-1",
          level: "Beginner",
          prompt: "Spot the difference between Type A and Type B prompts.",
          passage: "Prompt: 'Many cities now rent e-scooters. Do the advantages outweigh the disadvantages?'",
          question: "What happens if you list 2 pros and 2 cons WITHOUT saying which side is bigger?",
          options: [
            "A. You still get Band 8 because you gave both sides.",
            "B. Your Task Response is penalized because you didn't answer 'outweigh'.",
            "C. The examiner decides for you."
          ],
          answerIndex: 1,
          explanation:
            "Every word of the prompt must be answered: 'outweigh' requires an explicit comparison judgement."
        }
      ],
      video: {
        title: "Advantages & Disadvantages vs Outweigh Prompts",
        duration: "11:45",
        youtubeId: "",
        lessonSummary: "How one word ('outweigh') changes your thesis and conclusion."
      },
      resources: {
        pdfTitle: "Pros & Cons / Outweigh Vocabulary Sheet",
        pdfChecklist: [
          "Check if 'outweigh' appears in the prompt.",
          "Pros vocab: primary benefit, merit, upside, advantageous.",
          "Cons vocab: drawback, pitfall, downside, shortcoming."
        ],
        audioScript:
          "Always read the end of an Advantages and Disadvantages prompt carefully. If it asks whether advantages outweigh disadvantages, you must clearly declare which side is stronger in both your introduction and conclusion."
      }
    },
    {
      id: "t2-problem-solution",
      name: "Task 2 Essay: Problem & Solution / Cause & Effect",
      badge: "Task 2 • Logical Mapping",
      beginnerFriendly: true,
      orderRule: "Intro → Body 1 (Causes/Problems) → Body 2 (Solutions/Effects) → Conclusion",
      timePerQuestion: "40 mins",
      whatItTests: "Linking root causes or problems logically to realistic, targeted solutions (avoiding vague 'government should fix everything' clichés).",
      howToGetAnswers: [
        "Notice what the prompt pairs: Causes + Solutions? Problems + Solutions? Causes + Effects?",
        "Intro: Paraphrase situation + state there are clear causes/problems and workable remedies.",
        "Body 1: Explain 2 clear Causes (or Problems) with why they happen.",
        "Body 2: Match EACH cause in Body 1 with a specific Solution (who does it: governments, schools, individuals, companies + how it works!).",
        "Conclusion: Summarize causes and emphasize that coordinated action solves the issue."
      ],
      tipsAndTricks: [
        "Make solutions SPECIFIC: Instead of 'The government should educate people', write 'Municipal authorities should run awareness campaigns in secondary schools and subsidize...'.",
        "Link Body 2 directly back to Body 1 ('To address the rising cost mentioned above, subsidies could...')."
      ],
      strategies: [
        "Cause-to-Solution Mirror: Cause A → Solution A; Cause B → Solution B. Instant Band 8 Coherence!"
      ],
      example: {
        passageTitle: "Prompt: Plastic waste in oceans is rising. What are the causes and solutions?",
        paragraphLabel: "Matched Cause → Solution",
        paragraphText:
          "<strong>Cause:</strong> A major driver is manufacturers' reliance on cheap, single-use packaging.<br><strong>Matched Solution:</strong> <span class='anno-link'>To curb this</span>, governments can impose <span class='anno-vocab'>extended producer responsibility fees</span> on non-recyclable plastics, incentivizing firms to adopt biodegradable alternatives.",
        headingsList: [],
        correctAnswer: "Mirror Link: Packaging cause → Producer fee solution (specific actor + specific policy).",
        explanation:
          "Matching each solution to its corresponding cause creates effortless flow and strong Task Response."
      },
      exercises: [
        {
          id: "w-ps-1",
          level: "Beginner",
          prompt: "Upgrade a vague solution into a Band 8 specific solution.",
          passage: "Problem: Young adults are experiencing high stress due to heavy screen use and irregular sleep.",
          question: "Which solution is most specific and well-developed?",
          options: [
            "A. People should stop being stressed.",
            "B. Tech firms could introduce mandatory bedtime screen-dimming reminders while workplaces restrict non-urgent emails after 7 p.m.",
            "C. The government must ban all smartphones immediately."
          ],
          answerIndex: 1,
          explanation:
            "Option B names realistic actors (tech firms, workplaces) and realistic mechanisms targeting the exact cause (late-night screen use)."
        }
      ],
      video: {
        title: "Cause & Solution Essays — Mirror Mapping Method",
        duration: "12:10",
        youtubeId: "",
        lessonSummary: "How to stop writing vague solutions and match every cause cleanly."
      },
      resources: {
        pdfTitle: "Problem-Solution Actor & Policy Matrix",
        pdfChecklist: [
          "Check exact pair: Causes+Solutions vs Problems+Solutions vs Causes+Effects.",
          "Mirror Causes 1 & 2 with Solutions 1 & 2.",
          "Name WHO acts and HOW it works."
        ],
        audioScript:
          "In Problem and Solution essays, mirror your paragraphs. If Body 1 presents two root causes, Body 2 should present two targeted solutions that directly fix those exact causes."
      }
    },
    {
      id: "t2-double-question",
      name: "Task 2 Essay: Two-Part / Double Direct Question",
      badge: "Task 2 • Direct Answers",
      beginnerFriendly: true,
      orderRule: "Intro (Answers BOTH Qs briefly) → Body 1 (Question 1) → Body 2 (Question 2) → Conclusion",
      timePerQuestion: "40 mins",
      whatItTests: "Answering TWO distinct direct questions equally without accidentally ignoring the second question.",
      howToGetAnswers: [
        "Split the prompt into Question 1 and Question 2 (e.g. Q1: 'Why do people buy so many things?' + Q2: 'Is this a positive or negative development?').",
        "Intro: Paraphrase topic + answer BOTH Q1 and Q2 concisely.",
        "Body 1: Answer Question 1 completely (1–2 developed points + example).",
        "Body 2: Answer Question 2 completely (1–2 developed points + example).",
        "Conclusion: Summarize your answers to BOTH questions."
      ],
      tipsAndTricks: [
        "This is actually the easiest structure to organize because IELTS literally hands you your Body 1 topic (Q1) and Body 2 topic (Q2)!"
      ],
      strategies: [
        "Keep both body paragraphs roughly equal in length (~100 words each) so neither question feels underdeveloped."
      ],
      example: {
        passageTitle: "Prompt: Many people change careers more than once. Why? Is this positive or negative?",
        paragraphLabel: "Model Intro",
        paragraphText:
          "<span class='anno-topic'>Switching professions multiple times has become increasingly common.</span> This trend is largely driven by rapid technological shifts and the desire for higher pay, and <span class='anno-vocab'>overall, I view it as a predominantly positive development</span> that fosters adaptability.",
        headingsList: [],
        correctAnswer: "Answers Q1 ('technological shifts & pay') AND Q2 ('predominantly positive') right in the Intro.",
        explanation:
          "Gives the examiner a clear roadmap: Body 1 = reasons for career changes; Body 2 = why it is positive."
      },
      exercises: [
        {
          id: "w-dq-1",
          level: "Beginner",
          prompt: "Plan paragraph allocation for a Two-Part prompt.",
          passage: "Prompt: 'Why is fast food so popular today? What can schools do to encourage healthier eating?'",
          question: "How should you structure the body paragraphs?",
          options: [
            "A. Body 1: Reasons fast food is popular | Body 2: Practical steps schools can take.",
            "B. Body 1: Advantages of fast food | Body 2: Disadvantages of fast food.",
            "C. Write 3 paragraphs about fast food and 1 sentence about schools."
          ],
          answerIndex: 0,
          explanation:
            "Follow the two direct questions 1-to-1: Body 1 answers Q1, Body 2 answers Q2 equally."
        }
      ],
      video: {
        title: "Two-Part Direct Questions — Fastest Essay Planning Method",
        duration: "09:55",
        youtubeId: "",
        lessonSummary: "Turning Question 1 and Question 2 directly into Body 1 and Body 2."
      },
      resources: {
        pdfTitle: "Task 2 All 5 Essay Types Comparison Chart",
        pdfChecklist: [
          "Identify which of the 5 types the prompt belongs to before planning.",
          "Intro answers BOTH questions directly.",
          "Balance Body 1 and Body 2 equally."
        ],
        audioScript:
          "Two-part direct questions give you a ready-made outline. Answer Question 1 in Body 1, answer Question 2 in Body 2, and make sure your introduction summarizes your answers to both."
      }
    }
  ]
};
