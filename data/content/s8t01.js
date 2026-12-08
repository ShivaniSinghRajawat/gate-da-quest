// Topic pack: s8t01 Verbal aptitude: grammar, vocabulary, reading comprehension  (Light tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s8t01"] = {
  id: "s8t01",
  title: "Verbal aptitude: grammar, vocabulary, reading comprehension",
  whyItMatters: "General Aptitude is 15 fixed marks and roughly a third of it is verbal: fill-in-the-blank grammar, word meaning and analogy, sentence correction, and a short passage with one or two inference questions. The questions are quick if you know the handful of grammar rules GATE loves (subject–verb agreement, tenses, prepositions, articles) and read passages for what they actually say.",

  surveyQuestions: [
    "Which grammar rules appear most: subject–verb agreement, tense consistency, articles, prepositions, parallelism, pronoun reference?",
    "How do I attack a word-analogy or synonym/antonym question when I do not know the word?",
    "What is the difference between what a passage states, what it implies, and what it assumes?",
    "How do 'only', 'unless', 'not until' and double negatives change meaning?",
    "How are idioms and phrasal verbs tested, and what are the common confusables (affect/effect, its/it's, fewer/less)?"
  ],

  mindmap: {
    label: "Verbal aptitude",
    children: [
      { label: "Grammar", children: [
        { label: "subject–verb agreement: 'each/every/either' singular; 'a number of' plural; 'the number of' singular" },
        { label: "tenses: sequence; 'since' + perfect; 'had' before a past event" },
        { label: "articles: a/an by sound; the for specific/unique" },
        { label: "prepositions: different from, superior to, prefer X to Y, comprised of (avoid), consist of" },
        { label: "parallel structure in lists" },
        { label: "pronoun agreement & ambiguity" },
        { label: "conditionals: if + past → would" }
      ]},
      { label: "Vocabulary", children: [
        { label: "synonyms / antonyms; context clues" },
        { label: "analogies: part–whole, cause–effect, degree, worker–tool" },
        { label: "confusables: affect/effect, principal/principle, complement/compliment, fewer/less, further/farther" },
        { label: "idioms: hit the nail on the head, bite the bullet…" },
        { label: "roots & prefixes: bene-, mal-, -cide, omni-, ambi-" }
      ]},
      { label: "Sentence correction", children: [
        { label: "find the error: agreement, tense, modifier, redundancy" },
        { label: "dangling / misplaced modifiers" },
        { label: "concise > wordy; avoid double negatives" }
      ]},
      { label: "Reading comprehension", children: [
        { label: "main idea vs detail" },
        { label: "stated vs implied vs assumed" },
        { label: "'which CANNOT be inferred' questions" },
        { label: "tone: critical, neutral, ironic" },
        { label: "logical connectives: however, therefore, although, unless" }
      ]},
      { label: "Critical reasoning", children: [
        { label: "premise → conclusion; find the assumption" },
        { label: "strengthen / weaken" },
        { label: "'only if' vs 'if'; necessary vs sufficient" }
      ]}
    ]
  },

  notes: [
    { cue: "Grammar rules that GATE tests", items: [
      { t: "formula", x: "Subject–verb agreement: the verb agrees with the head noun, not the nearest noun ('The quality of the samples IS poor'). 'Each', 'every', 'either', 'neither', 'anyone', 'none of' (usually) take singular verbs. 'A number of students ARE' but 'The number of students IS'. Compound subjects with 'and' are plural; with 'or'/'nor' the verb agrees with the nearer subject. Collective nouns (team, committee) are singular in American usage; British/Indian usage allows a plural verb when the members act individually — in GATE, keep the verb and the pronoun consistent (the committee has submitted its report)." },
      { t: "formula", x: "Tenses: use the past perfect for the earlier of two past events ('She HAD left before he arrived'). 'Since' + point in time pairs with the present perfect ('has lived here since 2010'); 'for' + duration. Reported speech shifts tense back one step. Conditionals: 'If I were you, I WOULD' (unreal present); 'If he HAD studied, he WOULD HAVE passed' (unreal past). Never 'would' in the if-clause." },
      { t: "formula", x: "Articles: 'a' before consonant SOUNDS ('a university', 'a one-rupee coin'), 'an' before vowel sounds ('an hour', 'an MBA'). 'The' for something specific or unique (the sun, the first chapter); no article with general plurals or uncountables ('Honesty is valued'). Prepositions: different FROM, superior/inferior/prior TO, prefer tea TO coffee, consist OF, capable OF, abide BY, angry WITH a person / AT a thing, in search OF, on behalf OF." },
      { t: "trap", x: "Dangling modifier: 'Walking to the station, the rain started' (the rain was not walking). Parallelism: 'She likes reading, swimming and TO PAINT' is wrong — match forms. Redundancy: 'return back', 'revert back', 'repeat again', 'ATM machine'. Double negatives: 'I don't need no help' means the opposite of what is intended. 'Fewer' for countables, 'less' for uncountables; 'between' two, 'among' three or more; 'farther' for distance, 'further' for degree." }
    ]},
    { cue: "Vocabulary and analogies", items: [
      { t: "def", x: "Analogy questions ask for a pair with the SAME relationship as the given pair. Name the relationship first: part : whole (petal : flower), worker : tool (surgeon : scalpel), degree (warm : scorching), cause : effect (virus : infection), object : function (knife : cut), antonyms (brave : cowardly), category member (sparrow : bird). Then test each option against that sentence. Watch the ORDER of the pair." },
      { t: "example", x: "Confusables: AFFECT (verb, to influence) / EFFECT (noun, result; verb, to bring about). PRINCIPAL (chief, head) / PRINCIPLE (rule). COMPLEMENT (completes) / COMPLIMENT (praise). STATIONARY (not moving) / STATIONERY (paper). ITS (possessive) / IT'S (it is). ELICIT (draw out) / ILLICIT (illegal). Common GATE words: ubiquitous (everywhere), candid (frank), ephemeral (short-lived), pragmatic (practical), ambivalent (mixed feelings), meticulous (careful), lucid (clear), tenacious (persistent), benevolent (kind), circumspect (cautious)." },
      { t: "trap", x: "Idioms are tested for meaning, not literal reading: 'to bite the bullet' = face something unpleasant; 'a red herring' = a misleading distraction; 'to sit on the fence' = avoid committing; 'in the same boat' = in the same situation; 'the last straw' = the final problem that makes things unbearable. Prefix clues: bene- (good), mal- (bad), omni- (all), ambi- (both), circum- (around), -cide (killing), -phobia (fear)." }
    ]},
    { cue: "Reading comprehension and critical reasoning", items: [
      { t: "def", x: "Read the question stem first, then the passage. STATED: the text says it directly. IMPLIED (inferred): follows necessarily from what is said. ASSUMED: unstated but required for the argument to hold. Answer only from the passage — outside knowledge and plausible-sounding extras are the standard wrong options. For 'which CANNOT be inferred', three options follow from the text and one adds something new or contradicts it." },
      { t: "formula", x: "Connectives flip or extend meaning: 'however/but/although' signal contrast; 'therefore/hence/thus' a conclusion; 'unless X' = 'if not X'; 'only if X' makes X NECESSARY; 'if X' makes X SUFFICIENT. 'Not until Monday' = at the earliest Monday. 'Not all A are B' means some A are not B — it does NOT mean no A is B. 'Few' (almost none) differs from 'a few' (some). Argument structure: premises support a conclusion; the assumption is the missing link; a statement WEAKENS the argument if it attacks the link or a premise." },
      { t: "example", x: "'All the shops on this street close by 8 pm. Ravi's shop is on this street.' Inferable: Ravi's shop closes by 8 pm. Not inferable: Ravi's shop opens at 9 am; shops elsewhere stay open later. 'Unless it rains, the match will be held' means: if it does not rain, the match is held; if it rains, the sentence says nothing certain (the match might still be held)." }
    ]}
  ],

  summary: "Agreement: head noun governs the verb; each/every/either singular; 'a number of' plural, 'the number of' singular; or/nor → nearer subject. Tenses: past perfect for the earlier past event; since + present perfect; unreal conditionals use were/would, had/would have. Articles by sound; 'the' for specific. Prepositions: different from, superior to, prefer to, consist of. Avoid dangling modifiers, broken parallelism, redundancy, double negatives; fewer/less, between/among, farther/further. Analogies: name the relation, keep the order. Confusables and idioms by meaning. RC: stated vs implied vs assumed; answer only from the passage; connectives (unless = if not; only if = necessary; not all ≠ none; few vs a few); find the assumption; weaken by attacking the link.",

  examples: [
    { q: "Choose the correct verb: 'The list of candidates who have cleared the examination ___ (has / have) been published.'",
      a: "HAS — the subject is 'the list' (singular); 'candidates' sits inside a prepositional phrase and does not govern the verb." },
    { q: "Complete the analogy: CARPENTER : SAW :: SURGEON : ___ (a) hospital (b) scalpel (c) patient (d) medicine.",
      a: "Worker : tool. A surgeon's tool is a scalpel (b). 'Hospital' is a workplace, 'patient' an object of work, 'medicine' a means but not a hand tool." },
    { q: "Passage: 'Although solar panels have become cheaper every year, their adoption in rural areas remains slow, mainly because households lack access to financing.' Which can be inferred? (a) Solar panels are now cheap. (b) Rural households would adopt panels faster if financing were available. (c) Urban adoption is fast. (d) Prices will keep falling.",
      a: "(b) — the passage attributes the slow adoption MAINLY to lack of financing, so improved financing would plausibly speed it. (a) says 'cheaper', not 'cheap'; (c) and (d) add claims the passage never makes." }
  ],

  videos: [
    { title: "NPTEL — Enhancing Soft Skills and Personality / English language courses (IIT Kanpur) — grammar and comprehension modules", url: "https://onlinecourses.nptel.ac.in/noc23_hs67/preview", note: "Grammar refreshers; use the units on tenses, agreement and articles." },
    { title: "NPTEL GATE portal — General Aptitude section", url: "https://gate.nptel.ac.in/", note: "Official listing of GA-relevant lectures and previous-year patterns." },
    { title: "Purdue OWL — Grammar (subject–verb agreement, articles, prepositions, parallel structure)", url: "https://owl.purdue.edu/owl/general_writing/grammar/index.html", note: "Concise reference pages with examples for every rule in this pack." }
  ],

  flashcards: [
    { f: "'The number of' vs 'a number of'", b: "the number of … IS (singular); a number of … ARE (plural)" },
    { f: "Each / every / either / neither take", b: "a singular verb" },
    { f: "Verb after 'X or Y' / 'neither X nor Y'", b: "agrees with the nearer subject" },
    { f: "Past perfect is used for", b: "the earlier of two past events ('had left before he arrived')" },
    { f: "'Since 2010' pairs with", b: "the present perfect ('has worked here since 2010')" },
    { f: "Unreal past conditional", b: "If he HAD …, he WOULD HAVE …" },
    { f: "'a' vs 'an'", b: "by SOUND: a university, an hour, an MBA" },
    { f: "different ___ / superior ___ / prefer X ___ Y", b: "from / to / to" },
    { f: "fewer vs less; between vs among", b: "fewer = countable, less = uncountable; between two, among three+" },
    { f: "'Unless X, Y' means", b: "if not X then Y (Y may still happen if X)" },
    { f: "'Only if' vs 'if'", b: "only if = necessary condition; if = sufficient condition" },
    { f: "'Not all A are B' means", b: "some A are not B (not 'no A is B')" }
  ],

  questions: [
    // ---------- Level 1 (5) ----------
    { id: "s8t01-L1-1", level: 1, type: "mcq", marks: 1, q: "Choose the correct option: 'Each of the players ___ given a jersey.'", options: ["was", "are", "were", "have been"], answer: 0,
      why: "'Each' is singular." },
    { id: "s8t01-L1-2", level: 1, type: "mcq", marks: 1, q: "The word 'succinct' is closest in meaning to", options: ["uncertain", "brief and clear", "loud", "lengthy"], answer: 1,
      why: "Succinct = expressed clearly in few words." },
    { id: "s8t01-L1-3", level: 1, type: "mcq", marks: 1, q: "Choose the correct article: 'She is ___ honest person.'", options: ["no article", "the", "an", "a"], answer: 2,
      why: "'Honest' begins with a vowel SOUND (silent h)." },
    { id: "s8t01-L1-4", level: 1, type: "mcq", marks: 1, q: "The opposite of 'frugal' is", options: ["modest", "thrifty", "fragile", "extravagant"], answer: 3,
      why: "Frugal = sparing with money; extravagant = spending freely. Thrifty is a synonym, not an opposite." },
    { id: "s8t01-L1-5", level: 1, type: "mcq", marks: 1, q: "Fill in: 'There are ___ chairs than people in the hall.'", options: ["little", "lesser", "less", "fewer"], answer: 3,
      why: "Chairs are countable." },

    // ---------- Level 2 (6) ----------
    { id: "s8t01-L2-1", level: 2, type: "mcq", marks: 1, q: "Complete the analogy: WHEEL : CAR :: ___", options: ["road : traffic", "page : book", "fuel : engine", "driver : car"], answer: 1,
      why: "Part : whole, in that order. A driver operates a car and fuel powers an engine — neither is a component of it." },
    { id: "s8t01-L2-2", level: 2, type: "mcq", marks: 1, q: "Which sentence is grammatically correct?", options: ["Neither the manager or the clerks were present.", "Neither of the manager nor the clerks were present.", "Neither the manager nor the clerks were present.", "Neither the manager nor the clerks was present."], answer: 2,
      why: "With 'neither … nor' the verb agrees with the nearer subject, 'clerks' (plural)." },
    { id: "s8t01-L2-3", level: 2, type: "mcq", marks: 1, q: "Choose the correct word: 'The new policy will ___ every department.'", options: ["affect", "effected", "affective", "effect"], answer: 0,
      why: "'Affect' is the verb meaning to influence." },
    { id: "s8t01-L2-4", level: 2, type: "mcq", marks: 1, q: "'Unless the shipment arrives by Friday, the launch will be postponed.' Which statement must be TRUE?", options: ["The launch has been postponed.", "If the shipment does not arrive by Friday, the launch will be postponed.", "The shipment will arrive by Friday.", "If the shipment arrives by Friday, the launch will not be postponed."], answer: 1,
      why: "'Unless X, Y' = 'if not X, then Y'; arrival by Friday guarantees nothing about the launch." },
    { id: "s8t01-L2-5", level: 2, type: "mcq", marks: 1, q: "Identify the error: 'Having finished the report, the printer was switched on by Priya.'", options: ["no error", "wrong tense", "subject–verb disagreement", "dangling modifier — the printer did not finish the report"], answer: 3,
      why: "The participial phrase must modify the doer, Priya." },
    { id: "s8t01-L2-6", level: 2, type: "msq", marks: 2, q: "Which of the following sentences are correct?", options: ["The committee has submitted its report.", "A number of students have complained.", "Each of the boys have a bat.", "She is superior in skill to her peers."], answer: [0, 1, 3],
      why: "'Each' takes a singular verb: each of the boys HAS a bat. 'Superior' pairs with 'to', so the last sentence is correct." },

    // ---------- Level 3 (6) ----------
    { id: "s8t01-L3-1", level: 3, type: "mcq", marks: 2, q: "Passage: 'Despite record rainfall this monsoon, reservoir levels in the district are lower than last year because much of the water drained into the sea before it could be captured.' Which can be inferred?", options: ["The district lacks adequate capacity to capture rainwater.", "Last year's rainfall was higher than this year's.", "Rainfall was below average this monsoon.", "Reservoir levels will fall further next year."], answer: 0,
      why: "The passage attributes low levels to water draining away despite heavy rain; the other options contradict or go beyond the text." },
    { id: "s8t01-L3-2", level: 3, type: "mcq", marks: 1, q: "Choose the correct option: 'By the time the rescue team arrived, the villagers ___ the bridge.'", options: ["were repairing", "repaired", "had repaired", "have repaired"], answer: 2,
      why: "The repair was completed before a past event: past perfect." },
    { id: "s8t01-L3-3", level: 3, type: "mcq", marks: 2, q: "'Not all employees who received the training improved their productivity.' Which statement is consistent with this?", options: ["Some trained employees did not improve.", "No trained employee improved.", "All trained employees improved.", "Only untrained employees improved."], answer: 0,
      why: "'Not all' = at least one did not; it says nothing about the rest." },
    { id: "s8t01-L3-4", level: 3, type: "mcq", marks: 2, q: "Complete the analogy: MITIGATE : SEVERITY :: ___", options: ["aggravate : relief", "diminish : growth", "alleviate : pain", "amplify : silence"], answer: 2,
      why: "Both pairs mean 'to lessen (the first) something negative (the second)'." },
    { id: "s8t01-L3-5", level: 3, type: "mcq", marks: 1, q: "The idiom 'to let the cat out of the bag' means", options: ["to buy something unseen", "to reveal a secret", "to cause trouble deliberately", "to escape a difficult situation"], answer: 1,
      why: "To reveal a secret, usually carelessly or by accident." },
    { id: "s8t01-L3-6", level: 3, type: "msq", marks: 2, q: "Statement: 'Only students who submit the form by Monday will be allotted a hostel room.' Which conclusions follow?", options: ["A student allotted a room submitted the form by Monday.", "A student who submits the form by Monday will certainly get a room.", "Submitting by Monday is necessary for a room.", "Submitting by Monday is sufficient for a room."], answer: [0, 2],
      why: "'Only if' states a necessary condition, not a sufficient one." },

    // ---------- Level 4 (6) ----------
    { id: "s8t01-L4-1", level: 4, type: "mcq", marks: 2, q: "Passage: 'The company's profits rose 20 % last year even though sales volume fell, because it discontinued its lowest-margin products.' Which statement, if true, would most WEAKEN the explanation offered?", options: ["Competitors also raised prices.", "Sales volume fell by only 3 %.", "The company hired more staff.", "The discontinued products had margins similar to the retained ones."], answer: 3,
      why: "The explanation rests on the discontinued products being low-margin; if they were not, dropping them cannot explain the profit rise." },
    { id: "s8t01-L4-2", level: 4, type: "mcq", marks: 2, q: "Choose the sentence with correct parallel structure.", options: ["The course teaches students to code, debugging and to document their work.", "The course teaches students coding, to debug and documenting their work.", "The course teaches students to code, to debug and documentation of their work.", "The course teaches students to code, to debug and to document their work."], answer: 3,
      why: "All three items share the infinitive form." },
    { id: "s8t01-L4-3", level: 4, type: "mcq", marks: 1, q: "'The results were ___ to the hypothesis, so the team revised it.'", options: ["contrary", "contrast", "contradict", "contrarily"], answer: 0,
      why: "Adjective complement after 'were': contrary to." },
    { id: "s8t01-L4-4", level: 4, type: "mcq", marks: 2, q: "'If the budget had been approved earlier, the bridge ___ before the monsoon.'", options: ["would be complete", "would have been completed", "had been completed", "will be completed"], answer: 1,
      why: "Unreal past condition with a past result → 'would have' + past participle." },
    { id: "s8t01-L4-5", level: 4, type: "mcq", marks: 2, q: "Which option is closest in meaning to 'The minister's reply was evasive'?", options: ["enthusiastic", "rude and dismissive", "avoiding a direct answer", "long and detailed"], answer: 2,
      why: "Evasive = deliberately vague or indirect so as not to commit to an answer." },
    { id: "s8t01-L4-6", level: 4, type: "msq", marks: 2, q: "Which sentences contain a redundancy?", options: ["Enter your PIN number.", "The end result was positive.", "She arrived at the station.", "We will meet at 8 am in the morning."], answer: [0, 1, 3],
      why: "'PIN' already contains 'number'; a result is by definition the end; 'am' already means morning." },

    // ---------- Level 5 boss (7) ----------
    { id: "s8t01-L5-1", level: 5, type: "mcq", marks: 1, q: "Choose the correct option: 'The data ___ consistent with the model.'", options: ["has", "are", "is being", "was been"], answer: 1,
      why: "In formal usage 'data' is plural (datum singular); 'are' is the safe exam answer." },
    { id: "s8t01-L5-2", level: 5, type: "mcq", marks: 1, q: "Complete the analogy: OBSTINATE : YIELD :: ___", options: ["generous : give", "curious : ask", "diligent : work", "taciturn : speak"], answer: 3,
      why: "An obstinate person refuses to yield; a taciturn person is disinclined to speak. The others pair a trait with what it does, not what it resists." },
    { id: "s8t01-L5-3", level: 5, type: "mcq", marks: 2, q: "Passage: 'Few of the villagers attended the meeting, but a few of those who did raised concerns about water supply.' Which is TRUE?", options: ["No one raised water concerns.", "Attendance was high.", "Attendance was low, and some attendees raised water concerns.", "Most attendees raised water concerns."], answer: 2,
      why: "'Few' = hardly any; 'a few' = some." },
    { id: "s8t01-L5-4", level: 5, type: "mcq", marks: 2, q: "'Ravi is taller than Sita. Sita is not shorter than Mohan.' Which statement is necessarily TRUE?", options: ["Ravi is taller than Mohan.", "Sita is taller than Mohan.", "Ravi and Mohan are the same height.", "Mohan is taller than Ravi."], answer: 0,
      why: "Sita ≥ Mohan and Ravi > Sita ⇒ Ravi > Mohan. Sita may equal Mohan, so 'Sita is taller than Mohan' is not necessary, and nothing forces Ravi and Mohan to be equal." },
    { id: "s8t01-L5-5", level: 5, type: "mcq", marks: 2, q: "Choose the grammatically correct sentence.", options: ["Hardly the train had left when it began to rain.", "No sooner the train left when it began to rain.", "Hardly had the train left than it began to rain.", "Hardly had the train left when it began to rain."], answer: 3,
      why: "'Hardly … when' with inversion; 'no sooner … than'." },
    { id: "s8t01-L5-6", level: 5, type: "mcq", marks: 2, q: "Argument: 'Cities that added cycle lanes saw fewer road accidents; therefore cycle lanes reduce accidents.' The argument ASSUMES that", options: ["no other change in those cities explains the fall in accidents", "all cities should add cycle lanes", "cycle lanes are expensive", "accidents involve cyclists only"], answer: 0,
      why: "Correlation is turned into causation only if alternative causes are ruled out." },
    { id: "s8t01-L5-7", level: 5, type: "msq", marks: 2, q: "Which of the following word pairs are correctly matched with their meanings?", options: ["allusion — indirect reference; illusion — false perception", "discreet — careful; discrete — separate", "eminent — about to happen; imminent — distinguished", "loose — to misplace; lose — not tight"], answer: [0, 1],
      why: "The last two pairs are swapped: eminent = distinguished, imminent = about to happen; loose = not tight, lose = to misplace." }
  ]
};
