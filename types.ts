export type TheoryLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export interface MusicalPeriod {
  slug: string;
  name: string;
  yearRange: string;
  sortOrder: number;
  historicalContext: string;
  characteristics: string[];
  culturalShifts: string;
  keyInstruments: string[];
  keyStyles: string[];
  landmarkWorks: string[];
}

export interface Composer {
  id: string;
  slug: string;
  name: string;
  birthYear: number;
  deathYear: number | null;
  nationality: string;
  periodSlug: string;
  featured: boolean;
  biography: string;
  historicalContext: string;
  musicalTraining: string;
  musicalLanguage: string;
  majorCompositions: string[];
  keyMasterpieces: string[];
  curiosities: string[];
  influence: string;
  artisticLegacy: string;
  relatedSlugs: string[];
  listeningGuides: string[];
  bibliography: string[];
}

export interface TheoryExample {
  label: string;
  notes: string[];
  tempoBpm: number;
  description: string;
}

export interface TheoryExercise {
  prompt: string;
  options: string[];
  answerIndex: number;
  rationale: string;
}

export interface TheoryModule {
  slug: string;
  title: string;
  level: TheoryLevel;
  sortOrder: number;
  summary: string;
  explanation: string;
  isPremium: boolean;
  musicalExample: TheoryExample;
  practiceExercise: TheoryExercise;
}

export interface Instrument {
  slug: string;
  name: string;
  family: string;
  history: string;
  originEvolution: string;
  construction: string;
  soundProduction: string;
  techniques: string[];
  musicalTraits: string;
  associatedComposers: string[];
  recommendedRep: string[];
  orchestralRole: string;
}

export interface GreatWork {
  slug: string;
  title: string;
  form: string;
  composerSlug: string;
  yearComposed: string;
  keySignature: string;
  instrumentation: string;
  historicalCtx: string;
  structure: string;
  musicalAnalysis: string;
  importance: string;
  recordings: string[];
  relatedTopics: string[];
  featured: boolean;
}

export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  content: string;
  supplement?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: CourseLesson[];
}

export interface CourseQuizQuestion {
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  category: string;
  level: string;
  description: string;
  objectives: string[];
  isPremium: boolean;
  featured: boolean;
  modules: CourseModule[];
  quizQuestions: CourseQuizQuestion[];
}

export interface DictionaryTerm {
  slug: string;
  term: string;
  category: string;
  definition: string;
  explanation: string;
  example: string;
}

export interface SheetMusicItem {
  slug: string;
  title: string;
  composerSlug: string;
  instrument: string;
  periodName: string;
  difficulty: string;
  form: string;
  licenseStatus: string;
  sourceUrl: string;
  notes: string;
}

export interface ListeningEntry {
  slug: string;
  title: string;
  composerName: string;
  periodName: string;
  instrument: string;
  style: string;
  form: string;
  characteristics: string;
  listeningGuide: string;
  historicalNote: string;
  audioData: {
    notes: string[];
    tempoBpm: number;
  };
  licenseNote: string;
}

export interface DigitalProduct {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  priceCents: number | null;
  currency: string;
  active: boolean;
  isPremiumFree: boolean;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  tags: string[];
  excerpt: string;
  content: string;
  relatedSlugs: string[];
  published: boolean;
  featured: boolean;
  createdAt: string;
}

export interface SiteSettings {
  premiumMonthlyPriceCents: number | null;
  premiumAnnualPriceCents: number | null;
  currency: string;
  adsenseEnabled: boolean;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "STUDENT" | "ADMIN";
  subscriptionTier: "FREE" | "PREMIUM";
  subscriptionStatus: "INACTIVE" | "ACTIVE" | "PAST_DUE" | "CANCELED";
  createdAt: string;
}

export interface QuizAttempt {
  id: string;
  userId?: string;
  topic: string;
  score: number;
  total: number;
  createdAt: string;
}

export interface ProductOrder {
  id: string;
  userId: string;
  productId: string;
  productTitle: string;
  productSlug: string;
  amountCents: number;
  currency: string;
  status: "PENDING" | "PAID" | "CANCELED";
  stripeSessionId?: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  userId?: string | null;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "OPEN" | "RESOLVED";
  createdAt: string;
}

export interface AcademyCatalog {
  periods: MusicalPeriod[];
  composers: Composer[];
  theory: TheoryModule[];
  instruments: Instrument[];
  works: GreatWork[];
  courses: Course[];
  dictionary: DictionaryTerm[];
  scores: SheetMusicItem[];
  listening: ListeningEntry[];
  products: DigitalProduct[];
  articles: Article[];
  settings: SiteSettings;
}
