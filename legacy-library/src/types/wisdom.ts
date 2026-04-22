export type Theme =
  | "Change & Reinvention"
  | "Success & Fulfillment"
  | "Friendship & Community"
  | "Burnout & Balance"
  | "Confidence & Imposter Syndrome"
  | "Discipline & Commitment"
  | "Career Decisions"
  | "Identity & Adulthood"
  | "Leadership & Teamwork"
  | "Women & Ambition";

export type PanelistId =
  | "seferlis"
  | "kahn"
  | "susan-ciccone"
  | "david-stolow"
  | "erin-murdock";

export type Panelist = {
  id: PanelistId;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  photoSourceUrl?: string;
};

export type WisdomCard = {
  slug: string;
  title: string;
  panelist: PanelistId;
  panelistRole: string;
  themes: Theme[];
  context: string;
  lesson: string;
  quotes: string[];
  reflectionQuestion: string;
  actions7Days: string[];
  actions30Days: string[];
  relatedSlugs: string[];
};
