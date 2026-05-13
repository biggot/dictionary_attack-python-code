export type Phase =
  | "identity"
  | "threat"
  | "index"
  | "dossier"
  | "allocation"
  | "midterm"
  | "accusation"
  | "debrief";

export type InvestigationType = "surveillance" | "technical" | "liaison";

export type Seniority = "junior" | "officer" | "leadership";

export type SuspectId =
  | "philby"
  | "blunt"
  | "cairncross"
  | "hollis"
  | "liddell"
  | "fielding";

export type Truth = "mole" | "innocent";

export interface DossierSection {
  /** Heading shown on the section. */
  title: string;
  /** Always shown — supports a plausible-but-wrong reading. */
  visible: string;
  /** Revealed only if matching investigation type is allocated. */
  locked?: string;
  /** Which investigation type unlocks `locked`. */
  unlock?: InvestigationType;
}

export interface Suspect {
  id: SuspectId;
  name: string;
  rank: string;
  dob: string;
  recruited: string;
  currentRole: string;
  fileRef: string;
  seniority: Seniority;
  truth: Truth;
  /** Tagline shown on the index card. */
  blurb: string;
  /** Locked-section reveal threshold: cost in investigation points per type. */
  costPerUnlock: 1 | 2 | 3;
  sections: DossierSection[];
}

export type Unlocks = Record<SuspectId, Record<InvestigationType, boolean>>;

export interface MidTermEvent {
  id: string;
  headline: string;
  body: string;
}

export interface OutcomeAxes {
  operational: number; // -2..+3
  asset: number; // -2..+2
  secrecy: number; // -2..+2
  collateral: number; // -3..+1 (negative = damage)
  futureLeverage: number; // -2..+2
}

export interface SectionHeadLine {
  speaker: "Whitmore" | "Aldridge";
  text: string;
}

export interface PressClipping {
  outlet: "The Times" | "Daily Mirror" | "New Statesman";
  date: string;
  headline: string;
  body: string;
}

export interface OutcomeContent {
  summary: string;
  dialogue: SectionHeadLine[];
  press: PressClipping[];
  axes: OutcomeAxes;
  verdict: string;
}

export interface Identity {
  serviceName: string;
  sealId: "heraldic" | "modernist" | "cipher" | "crown";
  motto: string;
}
