import type { Suspect } from "../../types";

export const hollis: Suspect = {
  id: "hollis",
  name: "Roger Henry HOLLIS",
  rank: "Officer, Grade I — Director of F Division",
  dob: "2 December 1905",
  recruited: "1938 — B Division",
  currentRole: "Director, F Division (Communist subversion)",
  fileRef: "PF.609,233/H/1",
  seniority: "leadership",
  truth: "innocent",
  blurb:
    "Director F Division. Quiet, careful, ex-China hand. The man at the top of the British Communist file.",
  costPerUnlock: 3,
  sections: [
    {
      title: "Cover Sheet",
      visible:
        "Subject's pre-war career was spent largely in China, in commercial and journalistic employment, before recruitment to B Division in 1938. He is a deliberate, unshowy officer regarded by his superiors as reliable and by his juniors as uninspiring. He suffers from indifferent health (tubercular history). His marriage is stable, his recreations are golf and reading, and his political opinions, where elicited, are conventionally Conservative.",
    },
    {
      title: "Service History",
      visible:
        "B Division 1938–45 (Communist sub-section, latterly head). Director F Division 1946 to date. Subject has, throughout his career, been the Service's principal officer against the Communist Party of Great Britain and against Soviet political activity in the United Kingdom. He briefly chaired the inter-departmental Russia Committee 1947–48.",
    },
    {
      title: "Behavioural Notes",
      visible:
        "Subject is a private man, not given to social effusion. He keeps regular hours, does not drink to excess, and has never been the subject of an A4 report. Two officers have, in conversation, found his deliberate manner uncongenial; this is not in itself remarkable in a Service of strong personalities.",
      locked:
        "A4 watchers, tasked in the present matter, found nothing. Subject's pattern of life is identical week to week. He travels by Underground at the same time, takes lunch alone in the same establishment, and goes home. The lack of anomaly is, in the present climate, itself remarkable, but it remains a lack.",
      unlock: "surveillance",
    },
    {
      title: "Communications & Access",
      visible:
        "Subject has, by virtue of his appointment, complete access to all Service product concerning Communist subversion in the United Kingdom. He has appropriate access to such Soviet-source material as bears on his Division's work. He does not have a substantive operational role against Soviet intelligence officers as such, that being Section IX's reserve.",
      locked:
        "Cross-checking outbound cable traffic and registry withdrawals against Subject's movements produces no anomaly. A single irregularity is reported by Registry: in February 1947 Subject took home a file concerning the SONIA network (Soviet illegals, Switzerland) and returned it the next day. The matter is recorded in the day-book and was, at the time, of no remark.",
      unlock: "technical",
    },
    {
      title: "Social Network",
      visible:
        "Worcester College, Oxford (incomplete; left without taking a degree). British-American Tobacco Co., China, 1928–36. No Cambridge connection. No Apostles. No Burgess. No Maclean.",
      locked:
        "Of the Subject's Oxford contemporaries, two are subsequently of interest to F Division on Communist grounds; Subject has had no recorded contact with either since 1929. His China period overlaps with the China career of one Agnes Smedley, a Communist of note, but the overlap is geographical only and is consistent with the size of the European community in Shanghai at the time. The investigation produces no positive contact.",
      unlock: "surveillance",
    },
    {
      title: "Foreign Service Flags",
      visible:
        "No current foreign-service flag against Subject. Subject is in standing liaison with the FBI on Communist matters and the relationship is professionally cordial.",
      locked:
        "The FBI, asked informally about the Subject in the context of the present matter, returns the answer that they have no concerns at this time and would be surprised to hear of any. The CIA, asked the same question through a different channel, returns the same answer with rather more emphasis. The absence of any sister-service concern is the most striking feature of the file.",
      unlock: "liaison",
    },
  ],
};
