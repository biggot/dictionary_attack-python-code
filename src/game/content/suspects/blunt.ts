import type { Suspect } from "../../types";

export const blunt: Suspect = {
  id: "blunt",
  name: "Anthony Frederick BLUNT",
  rank: "Major (rtd), Wartime Officer",
  dob: "26 September 1907",
  recruited: "August 1940 — B Division",
  currentRole: "Surveyor of the King's Pictures; informal Service contact",
  fileRef: "PF.604,118/B/3",
  seniority: "officer",
  truth: "mole",
  blurb:
    "Wartime B Division. Now at the Royal Household. Still calls in for tea. Cambridge man.",
  costPerUnlock: 2,
  sections: [
    {
      title: "Cover Sheet",
      visible:
        "Subject was taken into B Division in 1940 on the recommendation of Guy Liddell, with whom he had been acquainted before the war through artistic circles. Wartime work covered diplomatic surveillance and the watching of refugee communities; record uniformly creditable. Resigned the Service 1945 to return to the Courtauld Institute. Appointed Surveyor of the King's Pictures 1945 and continues in that office under His Majesty. Retains an honorary association with the Service and is consulted on art-historical questions arising in security matters.",
    },
    {
      title: "Service History",
      visible:
        "B1(b) 1940. B1(d) 1941–45. No disciplinary record. Three commendations on file. Departure on resignation was without prejudice; Subject retains pass-of-courtesy and is occasionally consulted.",
    },
    {
      title: "Behavioural Notes",
      visible:
        "Subject is austere in manner, scholarly, and unmarried. Lives quietly at the Courtauld Institute, of which he is also Director. Recreations: art history, music, the Reform Club. No reports of indiscretion.",
      locked:
        "A4 watchers, tasked on a separate matter, observed Subject in regular contact with three Cambridge contemporaries not previously recorded against him in this file, including (briefly, in April 1951) Mr Burgess prior to the latter's departure. Subject's discretion in respect of personal life is, it transpires, the discretion of a man with a private life to be discreet about: Subject is homosexual. This is not in itself of investigative interest, but bears on the population of his closest confidants, which is small, intense, and overlaps materially with the wartime intake.",
      unlock: "surveillance",
    },
    {
      title: "Communications & Access",
      visible:
        "Subject has no current Service access. Informal visits are by appointment and supervised in the ordinary way.",
      locked:
        "Subject was, on the day following Mr Burgess's defection, observed by Registry staff in the corridor outside the room in which Mr Burgess's papers were temporarily held. Subject's stated purpose was to recover personal correspondence of a private nature. No formal record was made at the time. Registry now notes that one folder previously catalogued is not now in place.",
      unlock: "technical",
    },
    {
      title: "Social Network",
      visible:
        "Trinity College, Cambridge, 1926–32. Apostles. Wide acquaintance in the arts, in the Royal Household, in the universities. Close friend of Mr Liddell (DDG). Acquainted with the late Tomás Harris and with Mr Philby.",
      locked:
        "Of the Apostles intake of 1932–35, four are known to have travelled to the USSR in the period 1933–36 and to have returned expressing public sympathy with the regime. Subject was present at the recruiting dinners by which two of these were introduced to their first contacts. Subject's role at these dinners has been variously described by attendees as 'host', 'sponsor', and 'talent-spotter'.",
      unlock: "surveillance",
    },
    {
      title: "Foreign Service Flags",
      visible:
        "No current foreign-service flag against Subject.",
      locked:
        "A wartime defector source (BRIDE traffic, partial) referred to a Soviet asset in British counter-intelligence under cryptonym JOHNSON who travelled to Marseilles in 1942 on an art-recovery brief. Subject made such a journey, on the Service's account, in November 1942. The identification is not conclusive.",
      unlock: "liaison",
    },
  ],
};
