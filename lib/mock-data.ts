/**
 * MOCK DATA ONLY — Phase 03 UI.
 *
 * Every figure in this file is hard-coded sample data for demonstrating the
 * UI. None of it comes from a database, an API, or a real learner, and none
 * of it may be presented as real learner data. Screens that show these
 * figures must label them "Sample data" in the UI.
 *
 * Prices are sample values from a mock settings object (PRD: "prices from
 * settings"). Real pricing is configurable in a later phase.
 */

import type { EnglishLevel } from "./ai/types";

export const MOCK_LEARNER = {
  name: "Sample Learner",
  email: "sample@fluentmate.example",
  level: "B1" as EnglishLevel,
  nativeLanguage: "Bangla",
  goals: ["Job interview", "Daily conversation", "Freelancing"],
  joinedDaysAgo: 42,
};

export const MOCK_DASHBOARD = {
  dailyGoalMinutes: 20,
  minutesToday: 14,
  streakDays: 12,
  totalPracticeMinutes: 640,
  conversationsTotal: 38,
  grammarAccuracyPercent: 81,
  wordsLearned: 248,
  speakingSessionsThisWeek: 5,
  recommendedNextLesson: {
    title: "Present Perfect vs Past Simple",
    category: "Grammar",
    href: "/courses/present-perfect-vs-past-simple",
  },
  recentActivities: [
    { id: "a1", text: "Completed speaking practice: Job interview", time: "Today, 9:40 AM" },
    { id: "a2", text: "Reviewed 12 vocabulary words", time: "Today, 8:15 AM" },
    { id: "a3", text: "Grammar check: 3 corrections reviewed", time: "Yesterday" },
    { id: "a4", text: "Finished lesson: Self introduction", time: "Yesterday" },
  ],
  recurringMistakes: [
    { id: "m1", pattern: "Present Simple 3rd person -s", count: 9 },
    { id: "m2", pattern: "Articles: a / an / the", count: 6 },
    { id: "m3", pattern: "Past Simple irregular verbs", count: 5 },
  ],
};

export const MOCK_PRICING = {
  free: {
    name: "Free",
    priceText: "৳0 / month",
    features: [
      "5 AI conversations per day",
      "Basic grammar correction",
      "Daily vocabulary",
      "Beginner lessons",
    ],
  },
  premium: {
    name: "Premium",
    priceText: "৳499 / month (sample price)",
    features: [
      "Unlimited AI conversations",
      "Advanced speaking practice",
      "Full grammar lessons",
      "Detailed progress reports",
      "Personalised learning plan",
    ],
  },
};

export const LEVELS: { code: EnglishLevel; name: string; blurb: string }[] = [
  { code: "A1", name: "Beginner", blurb: "First words and simple sentences." },
  { code: "A2", name: "Elementary", blurb: "Everyday phrases and short talks." },
  { code: "B1", name: "Intermediate", blurb: "Confident daily conversation." },
  { code: "B2", name: "Upper Intermediate", blurb: "Work and study in English." },
  { code: "C1", name: "Advanced", blurb: "Fluent, precise, professional." },
  { code: "C2", name: "Proficient", blurb: "Near-native ease and nuance." },
];

export interface MockVocabularyWord {
  id: string;
  word: string;
  bangla: string;
  pronunciation: string;
  example: string;
  synonyms: string[];
  antonyms: string[];
}

export const MOCK_VOCABULARY: MockVocabularyWord[] = [
  {
    id: "w1",
    word: "Confident",
    bangla: "আত্মবিশ্বাসী",
    pronunciation: "KON-fi-duhnt",
    example: "She spoke confidently in the interview.",
    synonyms: ["self-assured", "sure"],
    antonyms: ["nervous", "unsure"],
  },
  {
    id: "w2",
    word: "Negotiate",
    bangla: "দর কষাকষি করা / আলোচনা করে ঠিক করা",
    pronunciation: "ni-GOH-shee-ayt",
    example: "We negotiated the price with the shopkeeper.",
    synonyms: ["bargain", "discuss"],
    antonyms: ["agree at once", "refuse"],
  },
  {
    id: "w3",
    word: "Reliable",
    bangla: "নির্ভরযোগ্য",
    pronunciation: "ri-LY-uh-buhl",
    example: "He is a reliable teammate for freelancing work.",
    synonyms: ["dependable", "trustworthy"],
    antonyms: ["unreliable", "untrustworthy"],
  },
  {
    id: "w4",
    word: "Schedule",
    bangla: "সময়সূচি",
    pronunciation: "SKED-yool",
    example: "Please check the class schedule before travelling.",
    synonyms: ["timetable", "plan"],
    antonyms: ["disorder", "delay"],
  },
  {
    id: "w5",
    word: "Opportunity",
    bangla: "সুযোগ",
    pronunciation: "op-er-TOO-ni-tee",
    example: "This job is a great opportunity to grow.",
    synonyms: ["chance", "opening"],
    antonyms: ["obstacle", "setback"],
  },
  {
    id: "w6",
    word: "Improve",
    bangla: "উন্নতি করা",
    pronunciation: "im-PROOV",
    example: "Practice every day to improve your speaking.",
    synonyms: ["enhance", "develop"],
    antonyms: ["worsen", "decline"],
  },
];

export interface MockCorrection {
  original: string;
  correct: string;
  banglaExplanation: string;
  rule: string;
  example: string;
  practice: string;
  errorType: string;
}

export const MOCK_GRAMMAR_MAP: Record<string, MockCorrection> = {
  "he go to school": {
    original: "He go to school.",
    correct: "He goes to school.",
    banglaExplanation:
      "He/She/It-এর সঙ্গে Present Simple Tense-এ সাধারণত verb-এর সঙ্গে s/es যুক্ত হয়।",
    rule: "Present Simple, 3rd person singular: verb + s/es.",
    example: "She watches TV every evening.",
    practice: "Correct this sentence: 'My brother play football.'",
    errorType: "Subject-verb agreement",
  },
  "today i go to market": {
    original: "Today I go to market.",
    correct: "Today I went to the market.",
    banglaExplanation:
      "তুমি অতীতে বাজারে গিয়েছিলে, তাই এখানে went ব্যবহার করতে হবে।",
    rule: "Past Simple: use the past form of the verb for finished past actions.",
    example: "Yesterday I visited my friend.",
    practice: "Correct this sentence: 'Last night I eat rice.'",
    errorType: "Tense",
  },
  "i am agree with you": {
    original: "I am agree with you.",
    correct: "I agree with you.",
    banglaExplanation:
      "Agree নিজেই একটি verb, তাই এর আগে am/is/are বসে না।",
    rule: "'Agree' is a verb, not an adjective — no 'be' verb before it.",
    example: "I agree with your plan.",
    practice: "Correct this sentence: 'She is agree with me.'",
    errorType: "Sentence structure",
  },
};

export const MOCK_GRAMMAR_HISTORY: (MockCorrection & { id: string; date: string })[] = [
  { ...MOCK_GRAMMAR_MAP["he go to school"], id: "g1", date: "Today" },
  { ...MOCK_GRAMMAR_MAP["today i go to market"], id: "g2", date: "Yesterday" },
  {
    original: "She don't like tea.",
    correct: "She doesn't like tea.",
    banglaExplanation: "She-এর সঙ্গে don't নয়, doesn't ব্যবহার করতে হয়।",
    rule: "3rd person singular negative: does + not + base verb.",
    example: "He doesn't work on Fridays.",
    practice: "Correct this sentence: 'It don't rain much here.'",
    errorType: "Subject-verb agreement",
    id: "g3",
    date: "2 days ago",
  },
];

export const GRAMMAR_ERROR_TYPES = [
  "All",
  "Tense",
  "Subject-verb agreement",
  "Articles",
  "Prepositions",
  "Sentence structure",
  "Spelling",
];

export interface MockScenario {
  id: string;
  title: string;
  bangla: string;
  opener: string;
  replies: { match: string; reply: string; bangla: string }[];
}

export const MOCK_SPEAKING_SCENARIOS: MockScenario[] = [
  {
    id: "job-interview",
    title: "Job Interview",
    bangla: "চাকরির ইন্টারভিউ",
    opener: "Hello! Tell me a little about yourself.",
    replies: [
      {
        match: "default",
        reply:
          "That's a good start! Try adding one strength and one example. For example: 'I am a quick learner, and I finished a project on time.' Can you try again with an example?",
        bangla: "একটি শক্তি আর একটি উদাহরণ যোগ করলে উত্তরটি আরও ভালো হবে।",
      },
    ],
  },
  {
    id: "freelancing",
    title: "Freelancing",
    bangla: "ফ্রিল্যান্সিং",
    opener: "Hi! I need a website for my shop. Can you tell me about your work?",
    replies: [
      {
        match: "default",
        reply:
          "Great! Now try asking about the deadline and the budget. For example: 'What is your deadline and budget for this project?'",
        bangla: "এবার সময়সীমা আর বাজেট সম্পর্কে জিজ্ঞাসা করে দেখো।",
      },
    ],
  },
  {
    id: "shopping",
    title: "Shopping",
    bangla: "কেনাকাটা",
    opener: "Welcome! Are you looking for something today?",
    replies: [
      {
        match: "default",
        reply:
          "Nice! You can also ask the price politely: 'How much is this?' or 'Can you give me a discount?' Try one of them.",
        bangla: "দাম জিজ্ঞাসা করতে 'How much is this?' বলতে পারো।",
      },
    ],
  },
  {
    id: "travel",
    title: "Travel",
    bangla: "ভ্রমণ",
    opener: "Hello! Where would you like to travel?",
    replies: [
      {
        match: "default",
        reply:
          "Wonderful! Tell me one thing you want to see there. For example: 'I want to see the sea beach in Cox's Bazar.'",
        bangla: "সেখানে কী দেখতে চাও, সেটা এক বাক্যে বলো।",
      },
    ],
  },
  {
    id: "office",
    title: "Office Communication",
    bangla: "অফিসে কথা বলা",
    opener: "Good morning! Did you finish the report for the meeting?",
    replies: [
      {
        match: "default",
        reply:
          "Good! In the office we often say: 'I will send it by 2 PM.' Try giving a clear time in your answer.",
        bangla: "অফিসে স্পষ্ট সময় দিয়ে উত্তর দেওয়া ভালো অভ্যাস।",
      },
    ],
  },
  {
    id: "daily",
    title: "Daily Conversation",
    bangla: "দৈনন্দিন কথা",
    opener: "Hello! How was your day?",
    replies: [
      {
        match: "default",
        reply:
          "That's great! A better way to say it is: 'Today I went to the market.' Remember: past actions use the past form. What did you do after that?",
        bangla: "অতীতের কাজ বলতে verb-এর past form ব্যবহার করতে হয়।",
      },
    ],
  },
];

export interface MockLesson {
  slug: string;
  category: "Grammar" | "Speaking" | "Vocabulary" | "Writing";
  title: string;
  level: EnglishLevel;
  objective: string;
  banglaExplanation: string;
  examples: string[];
  practice: string;
  quiz: { question: string; options: string[]; answer: number; feedback: string }[];
}

export const MOCK_COURSES: { category: MockLesson["category"]; blurb: string }[] = [
  { category: "Grammar", blurb: "Tenses, articles, voice, narration and more." },
  { category: "Speaking", blurb: "Daily talks, interviews, travel and office." },
  { category: "Vocabulary", blurb: "Daily words, business and academic words." },
  { category: "Writing", blurb: "Sentences, paragraphs, emails and more." },
];

export const MOCK_LESSONS: MockLesson[] = [
  {
    slug: "present-perfect-vs-past-simple",
    category: "Grammar",
    title: "Present Perfect vs Past Simple",
    level: "B1",
    objective: "Choose correctly between Present Perfect and Past Simple.",
    banglaExplanation:
      "অতীতের কাজের সময় জানা থাকলে Past Simple, আর সময় না জানা থাকলে বা এখনো প্রভাব থাকলে Present Perfect ব্যবহার হয়।",
    examples: [
      "I visited Dhaka in 2023. (Past Simple — finished time)",
      "I have visited Dhaka three times. (Present Perfect — experience)",
    ],
    practice: "Say two sentences about your own life: one with a finished time, one with experience.",
    quiz: [
      {
        question: "Choose the correct sentence.",
        options: [
          "I have seen him yesterday.",
          "I saw him yesterday.",
          "I have saw him yesterday.",
        ],
        answer: 1,
        feedback: "'Yesterday' is a finished time, so use Past Simple: 'I saw him yesterday.'",
      },
      {
        question: "I ___ English for two years.",
        options: ["learn", "have learned", "learned"],
        answer: 1,
        feedback: "An action that started in the past and continues now uses Present Perfect.",
      },
    ],
  },
  {
    slug: "self-introduction",
    category: "Speaking",
    title: "Self Introduction",
    level: "A1",
    objective: "Introduce yourself clearly in 4–5 sentences.",
    banglaExplanation:
      "নিজের পরিচয়ে নাম, কাজ বা পড়াশোনা, থাকার জায়গা আর একটি শখ বললেই যথেষ্ট।",
    examples: [
      "Hello, my name is Rahim. I am a student.",
      "I live in Dhaka. I like reading books.",
    ],
    practice: "Record yourself saying your own introduction in 4 sentences.",
    quiz: [
      {
        question: "Which order is best for an introduction?",
        options: [
          "Hobby, name, job",
          "Name, job or study, where you live, hobby",
          "Job, hobby, name",
        ],
        answer: 1,
        feedback: "Start with your name, then your work or study, then where you live, then a hobby.",
      },
    ],
  },
  {
    slug: "daily-words-1",
    category: "Vocabulary",
    title: "Daily Words — Set 1",
    level: "A2",
    objective: "Learn 6 useful daily words with Bangla meanings.",
    banglaExplanation:
      "প্রতিদিন অল্প কিছু শব্দ শিখে বাক্যে ব্যবহার করলে মনে থাকে বেশি দিন।",
    examples: [
      "Confident — আত্মবিশ্বাসী",
      "Reliable — নির্ভরযোগ্য",
    ],
    practice: "Make one sentence with each new word you learned today.",
    quiz: [
      {
        question: "What does 'reliable' mean?",
        options: ["নির্ভরযোগ্য", "দ্রুত", "রাগী"],
        answer: 0,
        feedback: "'Reliable' means নির্ভরযোগ্য — someone you can depend on.",
      },
    ],
  },
  {
    slug: "email-writing-basics",
    category: "Writing",
    title: "Email Writing Basics",
    level: "B2",
    objective: "Write a short, polite professional email.",
    banglaExplanation:
      "পেশাদার ইমেইলে বিষয়, সম্ভাষণ, মূল কথা আর বিদায় — এই চারটি অংশ থাকে।",
    examples: [
      "Subject: Meeting on Monday",
      "Dear Sir, I am writing to confirm our meeting on Monday at 10 AM.",
    ],
    practice: "Write a 4-line email to your teacher asking for extra class time.",
    quiz: [
      {
        question: "Which subject line is best?",
        options: ["hi", "Meeting on Monday — 10 AM", "IMPORTANT!!!!"],
        answer: 1,
        feedback: "A good subject line is short and clear about the topic and time.",
      },
    ],
  },
];

export const MOCK_PRONUNCIATION = [
  { id: "p1", sentence: "I would like a cup of tea, please.", bangla: "আমি এক কাপ চা চাই, দয়া করে।" },
  { id: "p2", sentence: "Could you please repeat that slowly?", bangla: "আপনি কি আস্তে আবার বলবেন?" },
  { id: "p3", sentence: "The train leaves at nine o'clock.", bangla: "ট্রেনটি নয়টায় ছাড়ে।" },
];

export const MOCK_PROGRESS = {
  streakCalendar: [
    { day: "Mon", done: true },
    { day: "Tue", done: true },
    { day: "Wed", done: true },
    { day: "Thu", done: false },
    { day: "Fri", done: true },
    { day: "Sat", done: true },
    { day: "Sun", done: true },
  ],
  errorTrend: [
    { type: "Tense", count: 8 },
    { type: "Articles", count: 6 },
    { type: "Prepositions", count: 4 },
    { type: "Subject-verb agreement", count: 3 },
  ],
  vocabularyGrowth: [
    { week: "Week 1", words: 32 },
    { week: "Week 2", words: 58 },
    { week: "Week 3", words: 91 },
    { week: "Week 4", words: 124 },
  ],
  report: {
    grammarImprovement: "Grammar accuracy rose from 72% to 81% over four weeks.",
    speakingActivity: "38 conversations completed, 5 sessions this week.",
    vocabularyGrowth: "248 words learned, 124 of them in the last four weeks.",
    commonMistakes: "Present Simple 3rd person -s and articles (a / an / the).",
    nextSteps: "Practise past-tense stories and review articles every morning.",
  },
};

export const MOCK_ADMIN = {
  totals: { users: 128, links: 0, conversations: 1240, premiumUsers: 34 },
  users: [
    { id: "u1", name: "Sample Learner", email: "sample@fluentmate.example", plan: "Free", role: "student", status: "Active" },
    { id: "u2", name: "Demo Premium", email: "premium@fluentmate.example", plan: "Premium", role: "student", status: "Active" },
    { id: "u3", name: "Demo Admin", email: "admin@fluentmate.example", plan: "Free", role: "admin", status: "Active" },
  ],
  activity: [
    { id: "l1", text: "New user registered: sample@fluentmate.example", time: "Today, 10:02 AM" },
    { id: "l2", text: "Plan limit changed: ai_conversations Free 5 → 6", time: "Yesterday" },
    { id: "l3", text: "Admin signed in from a new device", time: "Yesterday" },
  ],
  plans: [
    { name: "Free", aiPerDay: 5, grammarPerDay: 20, price: "৳0" },
    { name: "Premium", aiPerDay: 100, grammarPerDay: 500, price: "৳499 (sample)" },
  ],
};

export const MOCK_PLACEMENT_QUESTIONS = [
  {
    id: "q1",
    question: "Choose the correct sentence.",
    options: ["She go to school.", "She goes to school.", "She going to school."],
    answer: 1,
  },
  {
    id: "q2",
    question: "I ___ TV every evening.",
    options: ["watch", "watches", "watching"],
    answer: 0,
  },
  {
    id: "q3",
    question: "Choose the correct sentence.",
    options: [
      "I have been to Cox's Bazar last year.",
      "I went to Cox's Bazar last year.",
      "I go to Cox's Bazar last year.",
    ],
    answer: 1,
  },
];
