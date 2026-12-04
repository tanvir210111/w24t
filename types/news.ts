export type Continent =
  | "Asia"
  | "Europe"
  | "North America"
  | "South America"
  | "Africa"
  | "Middle East"
  | "Oceania";

export interface CountryInfo {
  name: string;
  slug: string;
  continent: Continent;
  isoNumeric: string; // ISO 3166-1 numeric code matching world-atlas
  code: string;
  lat: number;
  lng: number;
}

export interface Author {
  id: string;
  name: string;
  slug: string;
  role: string;
  bio: string;
  avatar: string;
  location: string;
  email?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  content: string[];
  image: string;
  imageCaption: string;
  imageCredit: string;
  category: string;
  categorySlug: string;
  continent: Continent;
  country: string; // Primary country name
  countrySlug: string;
  countries: string[]; // All related country slugs
  author: Author;
  publishedAt: string; // ISO date string
  updatedAt?: string;
  readTimeMinutes: number;
  isBreaking?: boolean;
  isLead?: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  isEditorsPick?: boolean;
  isOpinion?: boolean;
  isSpecial?: boolean;
  status: "PUBLISHED" | "DRAFT" | "ARCHIVED";
  keyTakeaways?: string[];
  whyItMatters?: string;
  whatsNext?: string;
  factChecked?: boolean;
  views: number;
  tags: string[];
}

export interface MarketTickerItem {
  id: string;
  symbol: string;
  name: string;
  value: string;
  change: string;
  isUp: boolean;
}

export interface LiveUpdateEntry {
  id: string;
  eventId: string;
  eventTitle: string;
  timestamp: string;
  timeAgo: string;
  headline: string;
  body: string;
  isKeyEvent?: boolean;
  author: string;
}

export interface DailyBriefingItem {
  id: string;
  order: number;
  category: string;
  country: string;
  headline: string;
  summary: string;
  articleSlug: string;
}

export interface ExplainerItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  country: string;
  image: string;
  updatedAt: string;
  qaPairs: {
    question: string;
    answer: string;
  }[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
}

export interface PhotoEssaySlide {
  image: string;
  caption: string;
  location: string;
}

export interface PhotoEssay {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  photographer: string;
  country: string;
  publishedAt: string;
  coverImage: string;
  slides: PhotoEssaySlide[];
}

export interface EditorialCorrection {
  id: string;
  date: string;
  articleTitle: string;
  articleSlug: string;
  note: string;
}

export interface PollItem {
  id: string;
  question: string;
  options: { id: string; label: string; votes: number }[];
  totalVotes: number;
  isActive: boolean;
}

export interface AutoNewsSource {
  id: string;
  name: string;
  feedUrl: string;
  continent: Continent;
  country: string;
  category: string;
  enabled: boolean;
  autoPublish: boolean;
  intervalMinutes: number;
  lastFetchedAt: string;
  articlesImported: number;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  articleCount: number;
  isVisibleInNav: boolean;
}

export interface MediaItem {
  id: string;
  title: string;
  url: string;
  type: "IMAGE" | "VIDEO" | "AUDIO";
  credit: string;
  uploadedAt: string;
  sizeLabel: string;
}

export interface AdminAccount {
  id: string;
  name: string;
  email: string;
  role: "SUPER_ADMIN" | "ADMIN" | "EDITOR" | "REPORTER";
  status: "ACTIVE" | "SUSPENDED";
  lastActive: string;
}

export interface AdSlot {
  id: string;
  name: string;
  placement: "TOP_BANNER" | "SIDEBAR" | "IN_ARTICLE" | "FOOTER";
  dimensions: string;
  isActive: boolean;
  sponsorName: string;
}
