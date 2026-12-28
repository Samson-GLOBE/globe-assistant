export interface PlatformLink {
  name: string;
  url?: string;
}

export interface AccommodationInfo {
  description: string;
  budget?: string;
  platforms: PlatformLink[];
  tips: string[];
}

export interface TransportInfo {
  description: string;
  options: string[];
  platforms?: PlatformLink[];
  tips: string[];
}

export interface SimCardInfo {
  providers: string[];
  recommended: string;
  tips: string[];
}

export interface ResidencePermitInfo {
  required: boolean;
  name: string;
  timeline: string;
  documents: string[];
  notes: string;
}

export type MobilityTab = 'accommodation' | 'transport' | 'sim' | 'permit' | 'insurance' | 'banking' | 'contacts';

export interface MobilityPhase {
  id: string;
  phase: string;
  country: string;
  countryCode: string;
  flag: string;
  city: string;
  university: string;
  universityShort: string;
  duration: string;
  image: string;
  color: string;
  tabs?: MobilityTab[];
  accommodation: AccommodationInfo;
  transport: TransportInfo;
  simCards: SimCardInfo;
  residencePermit: ResidencePermitInfo;
  healthInsurance: string;
  banking: string;
  keyContacts: { label: string; email: string }[];
  additionalNotes: string[];
}

export interface VisaCountryRequirement {
  required: boolean;
  visaFreeEEA?: boolean;
  visaType: string;
  duration: string;
  processingTime: string;
  embassyUrl: string;
  officialInfoUrl: string;
  requiredDocuments: string[];
  notes: string;
}

export interface NationalityVisaData {
  ES: VisaCountryRequirement;
  GB: VisaCountryRequirement;
  MX: VisaCountryRequirement;
  PT: VisaCountryRequirement;
}

export interface VisaRequirementsData {
  lastUpdated: string;
  disclaimer: string;
  nationalities: Record<string, NationalityVisaData>;
}

export type CountryCode = 'ES' | 'GB' | 'MX' | 'PT';

// ── Step-by-step guides (data/guides.json) ──────────────────────────────────

export interface GuideLink {
  label: string;
  url: string;
  official: boolean;
  note?: string;
}

export interface GuideFare {
  name: string;
  who: string;
  price: string;
}

export interface GuideStep {
  id: string;
  title: string;
  when: string;
  summary: string;
  bring: string[];
  how: string[];
  warning?: string;
  fares?: GuideFare[];
  faresNote?: string;
  /** First-hand advice from students. Never mix with official requirements. */
  tips: string[];
  links: GuideLink[];
  /** Ids from data/rules.json */
  rules: string[];
}

export interface GuidePlatform {
  name: string;
  url: string;
  use: string;
  globe: 'yes' | 'maybe' | 'no';
  verdict: string;
}

export interface Guide {
  id: string;
  country: string;
  countryCode: string;
  checked: string;
  title: string;
  intro: string;
  steps: GuideStep[];
  platforms?: { title: string; intro: string; items: GuidePlatform[] };
}

// ── Official rules (data/rules.json + live text from the BOE open-data API) ──

export interface Rule {
  id: string;
  question: string;
  law: string;
  article: string;
  boeId: string;
  blockId: string;
  /** Publication date (YYYYMMDD) of the version our plain-English summary was written from. */
  reviewed: string;
  summary: string[];
}
