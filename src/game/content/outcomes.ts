import type {
  OutcomeContent,
  OutcomeAxes,
  SuspectId,
} from "../types";
import { SUSPECTS } from "./suspects";

export type OutcomeShape =
  | "stagnation"
  | "clean_sweep"
  | "partial_clean"
  | "clean_miss"
  | "leadership_disaster"
  | "mixed"
  | "mixed_disaster";

export function classify(accused: SuspectId[]): OutcomeShape {
  const moles = accused.filter((id) => SUSPECTS[id].truth === "mole").length;
  const innocents = accused.filter(
    (id) => SUSPECTS[id].truth === "innocent",
  ).length;
  const hitLeadership = accused.some(
    (id) => SUSPECTS[id].seniority === "leadership",
  );

  if (accused.length === 0) return "stagnation";
  if (moles === 3 && innocents === 0) return "clean_sweep";
  if (moles > 0 && innocents === 0) return "partial_clean";
  if (moles === 0 && hitLeadership) return "leadership_disaster";
  if (moles === 0) return "clean_miss";
  if (hitLeadership) return "mixed_disaster";
  return "mixed";
}

function axesFor(accused: SuspectId[]): OutcomeAxes {
  const moles = accused.filter((id) => SUSPECTS[id].truth === "mole").length;
  const innocents = accused.filter(
    (id) => SUSPECTS[id].truth === "innocent",
  ).length;
  const leadershipInnocentHits = accused.filter(
    (id) =>
      SUSPECTS[id].truth === "innocent" &&
      SUSPECTS[id].seniority === "leadership",
  ).length;

  // Operational: real moles caught, minus 1 per leadership innocent (real moles laugh).
  const operational = Math.max(-2, moles - leadershipInnocentHits);
  // Asset (operator security): false flags expose A4 tasking. Capped.
  const asset =
    accused.length === 0 ? 1 : Math.max(-2, 1 - innocents);
  // Secrecy: any innocent accusation will leak. Clean accusations of moles can be quiet.
  const secrecy = innocents > 0 ? -1 - leadershipInnocentHits : moles > 0 ? 1 : 0;
  // Collateral: innocents flagged hurt civil liberties; leadership counts double.
  const collateral = -innocents - leadershipInnocentHits;
  // Future leverage: a clean kill opens doors abroad; a botched one closes them.
  const futureLeverage =
    moles - innocents - leadershipInnocentHits + (accused.length === 0 ? -1 : 0);

  return {
    operational: clamp(operational, -2, 3),
    asset: clamp(asset, -2, 2),
    secrecy: clamp(secrecy, -2, 2),
    collateral: clamp(collateral, -3, 1),
    futureLeverage: clamp(futureLeverage, -2, 2),
  };
}

function clamp(n: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, n));
}

const TEMPLATES: Record<
  OutcomeShape,
  (accused: SuspectId[]) => Omit<OutcomeContent, "axes">
> = {
  stagnation: () => ({
    summary:
      "The term closed without a recommendation to the Director-General. The dossiers were returned to Registry under their existing classifications. The known position is the unknown position.",
    verdict:
      "No accusations were made. The Service is the Service of last week, less the points spent.",
    dialogue: [
      {
        speaker: "Whitmore",
        text:
          "I am not, on balance, sorry that we have refrained. Better a quiet error than a loud one. The Service exists in five-year tides, Director, and we have not lost a decade by waiting another six months.",
      },
      {
        speaker: "Aldridge",
        text:
          "With respect, Whitmore, we were not asked to be tidy. We were asked who else was working for the Russians. The answer is somewhere in those six files and we put it back in the cabinet.",
      },
      {
        speaker: "Whitmore",
        text:
          "And if the answer were certain we should have it. We have suspicion, not certainty. Suspicion does not warrant a career destroyed nor, frankly, a leak to the Daily Mirror.",
      },
      {
        speaker: "Aldridge",
        text:
          "The Daily Mirror is in any case going to print. The only question is whether we are quoted in it or read it like everyone else over breakfast.",
      },
    ],
    press: [
      {
        outlet: "The Times",
        date: "3rd December 1951",
        headline:
          "INTERNAL REVIEW BY THE SECURITY SERVICE CONCLUDED",
        body:
          "It is understood in well-informed circles that a private review undertaken by the Director-General into matters arising from the disappearance abroad of two Foreign Office officials has concluded without recommendation. The matter, our correspondent is given to understand, is regarded by Whitehall as closed pending such further information as may come to hand.",
      },
      {
        outlet: "Daily Mirror",
        date: "5th December 1951",
        headline: "WHO IS PROTECTING THEM?",
        body:
          "While honest British workers tighten their belts for another grey winter, the gentlemen in Whitehall have finished what they call a review of the Burgess and Maclean affair. Their answer? Nothing to see, move along please. We say to the new Director-General: the country wants names. The country wants action. The country is waiting.",
      },
      {
        outlet: "New Statesman",
        date: "March 1952",
        headline: "The Quiet Term",
        body:
          "The new Director-General concluded his first internal review in the manner of his predecessors: by concluding nothing. Whether this represents the residual decency of a service that declines to ruin men on suspicion, or the residual cowardice of a service that declines to face its own face in the glass, depends entirely on what the reader was hoping to read. The author confesses to having hoped for one and read the other.",
      },
    ],
  }),
  clean_sweep: () => ({
    summary:
      "Three men have been quietly placed on indefinite gardening leave pending the formal disposition of their cases. The Service knows what it knows.",
    verdict:
      "The maximum recoverable result. PHILBY, BLUNT and CAIRNCROSS are out of the Service and out of any position from which to do further harm.",
    dialogue: [
      {
        speaker: "Whitmore",
        text:
          "I will say it once and not again: I did not believe we would get all three. I owe you, Director, an apology of the institutional kind, and Aldridge an apology of the personal one.",
      },
      {
        speaker: "Aldridge",
        text:
          "Accepted, Whitmore. And I will say this: it was the technical work on the misfiled CX that did it. Three years ago we would not have had the patience to chase a piece of paper through Treasury Supply. We are a different service this evening.",
      },
      {
        speaker: "Whitmore",
        text:
          "We are also a service that has, by clever administration, kept this out of the Crown Court. The price of a prosecution would have been the Volkov file and the BRIDE traffic, and we are not at liberty to pay it. The men are out. The country will not be told why.",
      },
      {
        speaker: "Aldridge",
        text:
          "The country will not be told why this year. The Americans will know within the fortnight, and they will be charitable, because we delivered.",
      },
    ],
    press: [
      {
        outlet: "The Times",
        date: "12th February 1952",
        headline:
          "RESIGNATIONS AT THE FOREIGN OFFICE AND ELSEWHERE",
        body:
          "Three resignations from Government service, separately announced and unconnected on the official record, have been the subject of speculation in certain quarters this week. The Foreign Office declines to comment on personnel matters; this newspaper, having no information beyond what is in the public domain, will follow that excellent example.",
      },
      {
        outlet: "Daily Mirror",
        date: "13th February 1952",
        headline: "GOT 'EM!",
        body:
          "Three top men gone in a week — and not a word of why. Our man in Whitehall says the new spy chief has been busy with a broom and we say good. We may not be told the names today or tomorrow, but the country sleeps a little safer tonight. The Mirror salutes a quiet job, quietly done.",
      },
      {
        outlet: "New Statesman",
        date: "August 1952",
        headline: "The Three Who Were Not Charged",
        body:
          "It is now possible, with the help of friends in places one ought not to name, to confirm what every column inch has been hinting at since February. Three men — one of them an art-historian of standing, one a senior officer of the secret service, one a civil servant of brilliance and bad manners — have been removed from public life without trial. The Service will tell us, in time, that this was necessary. The Service may even be right. But the price of necessity is paid in the small change of the rule of law, and we should at least be honest about counting it.",
      },
    ],
  }),
  partial_clean: (accused) => {
    const caught = accused
      .filter((id) => SUSPECTS[id].truth === "mole")
      .map((id) => SUSPECTS[id].name.split(" ").slice(-1)[0])
      .join(" and ");
    return {
      summary: `${caught} placed quietly out of harm's way. The remaining penetration, if any, is undetected.`,
      verdict:
        "A real result, but not the whole result. The mole in the building is, by our best reckoning, fewer in number than this morning. Whether the building is clean is another question.",
      dialogue: [
        {
          speaker: "Whitmore",
          text:
            "This is, in my judgement, the right note to have struck. We have removed real penetration; we have not embarrassed ourselves with men who were innocent. It is the proper Service answer.",
        },
        {
          speaker: "Aldridge",
          text:
            "It is the cautious Service answer, Whitmore. Whether it is the right one we shall know when we read the Soviet press in five years' time. If the answer were truly complete we should not need the qualifier 'right note'.",
        },
        {
          speaker: "Whitmore",
          text:
            "Five years' time, Aldridge, is when the Service will still be standing. That is not a small consideration.",
        },
      ],
      press: [
        {
          outlet: "The Times",
          date: "March 1952",
          headline: "PERSONNEL CHANGES IN GOVERNMENT SERVICE",
          body:
            "Routine personnel changes within the Government service, the precise occasion of which is not the subject of public comment, have given rise to entirely unwarranted speculation in certain organs of the press. This newspaper notes the speculation, declines to participate in it, and moves on.",
        },
        {
          outlet: "Daily Mirror",
          date: "March 1952",
          headline: "TWO MORE TO GO?",
          body:
            "The bowler-hat brigade has had a quiet clear-out and there are rumours of more to come. We hope the new Director-General has not lost his nerve halfway. Half a job is no job. Finish what you started.",
        },
        {
          outlet: "New Statesman",
          date: "Autumn 1952",
          headline: "A Partial Reckoning",
          body:
            "The current Director-General has, on the available evidence, removed some but not all of the rot. This is the natural temperament of the British counter-intelligence mind: to take what one is sure of and to leave the rest for next year. It is the temperament that prevented us from being a fascist state in 1936 and from being a serious counter-intelligence service in 1951. One cannot have it both ways and we have not had it both ways.",
        },
      ],
    };
  },
  clean_miss: () => ({
    summary:
      "Innocent men have been put through the Service's most determined investigative process. The real penetration remains.",
    verdict:
      "A bad term. Resources spent, reputations damaged, nothing operational gained. The mole is still here and now he knows what we look like.",
    dialogue: [
      {
        speaker: "Whitmore",
        text:
          "I had hoped to avoid this conversation. We have, Director, made a thoroughgoing fool of ourselves, and worse, we have made fools of two careers that did not deserve it.",
      },
      {
        speaker: "Aldridge",
        text:
          "I am not above saying I encouraged some of this and I regret it. The lesson, Director, is that if one is going to be aggressive one had better be aggressive at the right men.",
      },
      {
        speaker: "Whitmore",
        text:
          "The lesson, Aldridge, is older than that. One does not move on a man because his face does not fit. We have, in plain language, accused the wrong people and the right ones will read about it in the morning's papers and laugh.",
      },
    ],
    press: [
      {
        outlet: "The Times",
        date: "April 1952",
        headline: "UNTIMELY DEPARTURE FROM THE PUBLIC SERVICE",
        body:
          "It is with regret that this newspaper notes the departure from the Public Service of one or more officers of long standing, in circumstances which are reported to be connected with a private review of the Burgess and Maclean affair. Without knowledge of the particulars, this newspaper expresses the hope that the review has been conducted with the care that the gravity of such matters demands.",
        },
      {
        outlet: "Daily Mirror",
        date: "April 1952",
        headline: "SACKED FOR NOTHING?",
        body:
          "While the real traitors are still being toasted at their clubs, the Security Service has sacked the wrong men. The Mirror has spoken to family members of those wrongly named and we share their anger. The new Director-General has questions to answer. We will be asking them.",
      },
      {
        outlet: "New Statesman",
        date: "January 1953",
        headline: "The Wrong Names",
        body:
          "It is now possible to say, with more confidence than is altogether welcome, that the Security Service's first response to the Burgess–Maclean affair was to charge across the lawn in entirely the wrong direction. The men removed have been, almost without exception, the wrong men. The men retained have been, almost without exception, the wrong men. This is not failure of vigilance; it is failure of pattern-recognition. It is the kind of error a good service makes once and a bad service makes for twenty years.",
      },
    ],
  }),
  leadership_disaster: () => ({
    summary:
      "A formal accusation against a member of the Service's leadership has, in the view of the Crown Law Officers, no evidential basis sufficient to support continued proceedings.",
    verdict:
      "Catastrophic. The accused has been cleared, but no Service operation will recover from this within the present Director-General's tenure. Sister-service liaison is in suspension.",
    dialogue: [
      {
        speaker: "Whitmore",
        text:
          "Director, I have served thirty-one years. I have not, until this morning, considered resignation. I consider it now. The man you have accused is the man I would have placed last on the list, and the list was six long.",
      },
      {
        speaker: "Aldridge",
        text:
          "I will speak plainly. I argued in favour of going hard. I did not argue in favour of going at him. The internal damage is total. The Americans are recalled to Washington for consultations as of this morning. I do not believe Mr Hoover will write to us again this year.",
      },
      {
        speaker: "Whitmore",
        text:
          "Mr Hoover will write. He will write to demand a personal apology. He will demand it from a Director-General who, by then, will not be in the chair.",
      },
    ],
    press: [
      {
        outlet: "The Times",
        date: "June 1952",
        headline:
          "QUESTIONS IN THE HOUSE — THE PRIME MINISTER REPLIES",
        body:
          "The Prime Minister, in answer to a Question from the Honourable Member for Ebbw Vale, declined to comment on internal arrangements within the Security Service, but indicated that he had been kept fully informed and was satisfied that proper procedures had been observed. The Honourable Member's supplementary, on whether the Prime Minister was equally satisfied with the result of those procedures, was not reached before the close of business.",
      },
      {
        outlet: "Daily Mirror",
        date: "June 1952",
        headline: "SPY CHIEF IN DOCK? — OR WITCH-HUNT FROM TOP?",
        body:
          "It is being whispered in every saloon bar in London that the new Director-General has turned on his own. The man at the centre of the storm has been at the heart of British counter-intelligence for fifteen years. If he is guilty we want to know. If he is innocent and being framed, we want to know that more. Either way the country deserves the truth and is not getting it.",
      },
      {
        outlet: "New Statesman",
        date: "January 1953",
        headline: "A Service Eating Itself",
        body:
          "There is a particular pathology to which counter-intelligence services are subject in the wake of a real penetration: the conviction that, since one mole has been found, there must be another, and another, and another, until the whole organisation is moles. The current Director-General of the Security Service has succumbed to this pathology in a manner which has, in the opinion of the present writer, set British counter-intelligence back by fifteen years. The cost will be paid not in this Parliament but in the next two.",
      },
    ],
  }),
  mixed: () => ({
    summary:
      "Mixed result. Some real penetration has been removed. Some innocent careers have been ended alongside it. The Service is smaller and less popular.",
    verdict:
      "Operationally positive, institutionally costly. The right answer was in the work, but so was the wrong one, and we did not separate them cleanly.",
    dialogue: [
      {
        speaker: "Whitmore",
        text:
          "Director, the work was done in good faith. The mistakes were of the kind that cannot, in this trade, be avoided altogether. I will defend the operation on those terms, and I will defend it only on those terms.",
      },
      {
        speaker: "Aldridge",
        text:
          "I will defend it less than that. We caught real penetration and we know we did. We also lost a man we had no business losing, and that man's family is now in Maida Vale wondering what they did wrong. The first is the job. The second is failure of the job.",
      },
      {
        speaker: "Whitmore",
        text:
          "The two go together more often than you allow, Aldridge. A service that catches every mole and ends no innocent career is a service in a fairytale.",
      },
    ],
    press: [
      {
        outlet: "The Times",
        date: "April 1952",
        headline: "FURTHER PERSONNEL CHANGES",
        body:
          "Further changes have been reported in the personnel arrangements of one of the Government's security services. The Foreign Office, asked for comment, returns the standard formula. This newspaper, asked for comment, returns its own.",
      },
      {
        outlet: "Daily Mirror",
        date: "April 1952",
        headline: "GOT SOME — GOT SOME WRONG",
        body:
          "The Security Service has cleared out a nest of Reds, but they have also turned on a couple of decent blokes who did nothing of the kind. The country wanted action and got it — and got a bit more than it bargained for. The new Director-General owes someone a drink, and someone else an apology.",
      },
      {
        outlet: "New Statesman",
        date: "Autumn 1952",
        headline: "An Imperfect Cleansing",
        body:
          "There is, in the conduct of the present Director-General's inaugural enquiry, a strange asymmetry: the men correctly identified have gone quietly, and the men incorrectly identified have gone loudly. This is the natural distribution of these matters and ought not, perhaps, to surprise. It does not, however, recommend the procedure as a model.",
      },
    ],
  }),
  mixed_disaster: () => ({
    summary:
      "Real penetration removed, but a leadership figure has also been falsely accused. The institution will not forget this Director-General.",
    verdict:
      "A mole was caught. So was the Service. The accounts will be settled, but not in favour of the chair.",
    dialogue: [
      {
        speaker: "Whitmore",
        text:
          "Director, you have my resignation when you want it. The operational result is real and I do not deny it. The institutional one is the worst I have seen.",
      },
      {
        speaker: "Aldridge",
        text:
          "I do not want your resignation, Whitmore, and the Director-General does not want it either. What we want is to understand how the same operation that delivered the right name also delivered the wrong one.",
      },
      {
        speaker: "Whitmore",
        text:
          "Because, Aldridge, when one looks hard enough at any senior officer one finds shadows, and our friends in the foreign press cannot tell shadows from substance. That is the answer and you will not like it.",
      },
    ],
    press: [
      {
        outlet: "The Times",
        date: "May 1952",
        headline:
          "SUBSTANTIAL CHANGES WITHIN THE SECURITY SERVICE",
        body:
          "Substantial changes in the senior personnel of the Security Service are reported to have followed a private review by the Director-General. This newspaper, while regretting the necessity, observes that the country is entitled to a Service which is in good order, and that the present arrangements appear to reflect a determination to secure that order.",
      },
      {
        outlet: "Daily Mirror",
        date: "May 1952",
        headline: "BIG SACKINGS — RIGHT AND WRONG",
        body:
          "The new Director-General has gone in with both barrels. He has hit a real Red and he has hit a man whose only crime, as far as the Mirror can establish, was being in charge. Top brass are running for cover. The country wants the bad ones out — but not the good ones with them.",
      },
      {
        outlet: "New Statesman",
        date: "March 1953",
        headline: "The Cost of Being Right",
        body:
          "The Director-General of the Security Service has, in the course of his first eighteen months, identified at least one genuine Soviet penetration. He has also identified, with equal confidence, a senior officer who was not. The two together make a public record which one of his predecessors would have called 'tolerably successful' and the other 'an unmitigated disgrace'. They were both, on the available evidence, correct.",
      },
    ],
  }),
};

export function buildOutcome(accused: SuspectId[]): OutcomeContent {
  const shape = classify(accused);
  const body = TEMPLATES[shape](accused);
  return {
    ...body,
    axes: axesFor(accused),
  };
}

export interface MidTermEventDef {
  id: string;
  headline: string;
  body: string;
  /** Condition: returns true if this event should fire. */
  cond: (
    unlocks: Record<
      SuspectId,
      Record<"surveillance" | "technical" | "liaison", boolean>
    >,
  ) => boolean;
}

export const MID_TERM_EVENTS: MidTermEventDef[] = [
  {
    id: "treasury_misfile",
    headline:
      "TREASURY REGISTRY AUDIT — MISFILED PAPER LOCATED IN SUPPLY DIVISION",
    body:
      "An audit of the Treasury Supply Division registry, conducted at the routine half-yearly interval, has identified a document of GC&CS provenance, classified MOST SECRET, present without explanation in a financial file. The document concerns German order-of-battle intelligence from July 1943 and ought not to have left Bletchley Park, let alone arrived at Treasury. The auditor reports the matter through Service liaison. The originating clerk and the receiving clerk of the file are both dead. The Subject through whose hands it must have passed remains in post.",
    cond: (u) => u.cairncross.technical,
  },
  {
    id: "fbi_back_channel",
    headline: "BACK-CHANNEL APPROACH FROM A SISTER SERVICE",
    body:
      "Mr Lamphere of the Federal Bureau, on a visit ostensibly concerned with another matter, requested a quiet word with the Service's liaison. The word was: the Bureau is unhappy with the Volkov file. The Bureau does not propose to write. The Bureau wishes the Service to be aware that, when a satisfactory answer is given on Volkov, several other questions will follow which the Bureau is at present sitting on. The Bureau is, in short, both helpful and patient. The Bureau will not always be both.",
    cond: (u) => u.philby.liaison,
  },
  {
    id: "blunt_meeting",
    headline:
      "A4 REPORT — OBSERVED SOCIAL MEETING, ST JAMES'S, EVENING OF 14TH",
    body:
      "Watchers reporting on a separate brief observed Subject BLUNT in unhurried conversation with one S. (full identification on file, not relevant to this enquiry) for a period of two hours, at a private address in St James's. The address has not previously appeared in any Service file. The conversation, where overheard fragments could be obtained, concerned the disposition of certain personal papers belonging to a third party who was not named but to whom both Subjects referred as 'our friend'.",
    cond: (u) => u.blunt.surveillance,
  },
  {
    id: "bookmaker",
    headline:
      "F1 OFFICER — BOOKMAKER CONFIRMED, DEBTS CLARIFIED",
    body:
      "Surveillance on Subject FIELDING confirms his absences from desk are accounted for at a turf accountant's office in Praed Street and at a public house adjacent. Debts at the said establishment total £237 14s. 6d. The proprietor, interviewed informally, describes the Subject as 'a perfect gentleman in his losses'. There is no indication that the debts are owed elsewhere. The man is what he appears to be, which is in debt.",
    cond: (u) => u.fielding.surveillance,
  },
  {
    id: "liddell_diary",
    headline: "DDG DIARY — VOLUNTARY PRODUCTION",
    body:
      "The Deputy Director-General, on a request through proper channels, has produced his diary for the period 1949–51. The diary records, in dated and consistent entries, his repeated and unheard concerns regarding the conduct of Mr Burgess in the months preceding the latter's defection. The DDG was, on his own and documentary evidence, the one officer of the Service who attempted to raise the alarm. He was not heard. The diary is now placed under seal at his request.",
    cond: (u) => u.liddell.surveillance || u.liddell.technical,
  },
  {
    id: "hollis_nothing",
    headline:
      "F DIVISION DIRECTOR — INVESTIGATION RETURNS NOTHING",
    body:
      "The investigation against Director, F Division has now run for the agreed period. The investigation has produced no positive result of any description: no anomalous contact, no anomalous traffic, no anomalous movement. The investigation has, however, been observed by the Subject, who has remarked, in writing to the Director-General, that he hopes the result will inform future decisions about where Service resources are best applied.",
    cond: (u) => u.hollis.surveillance || u.hollis.technical || u.hollis.liaison,
  },
  {
    id: "default_walkin",
    headline:
      "WALK-IN AT THE BRITISH EMBASSY, STOCKHOLM",
    body:
      "A Soviet citizen of low rank presented himself at the Embassy in Stockholm on the evening of the 4th. His statement, taken under controlled conditions, consisted of vague and second-hand assertions concerning 'an Englishman highly placed' whose identity was not known to him. He could not narrow the field. He was, in the assessment of Station, genuine but not useful. He has been resettled.",
    cond: () => true,
  },
];

export function pickMidTermEvent(
  unlocks: Record<
    SuspectId,
    Record<"surveillance" | "technical" | "liaison", boolean>
  >,
): MidTermEventDef {
  for (const event of MID_TERM_EVENTS) {
    if (event.cond(unlocks)) return event;
  }
  return MID_TERM_EVENTS[MID_TERM_EVENTS.length - 1];
}
