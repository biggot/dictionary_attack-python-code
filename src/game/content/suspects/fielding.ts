import type { Suspect } from "../../types";

export const fielding: Suspect = {
  id: "fielding",
  name: "Maurice Edward FIELDING",
  rank: "Officer, Grade III (probationer extended)",
  dob: "14 March 1922",
  recruited: "April 1947 — B2 Section, transferred F1 1949",
  currentRole: "Officer, F1 Section",
  fileRef: "PF.614,886/F/4",
  seniority: "junior",
  truth: "innocent",
  blurb:
    "F1 Section. Junior, in debt, Austrian wife, absent from his desk for two weeks last month.",
  costPerUnlock: 1,
  sections: [
    {
      title: "Cover Sheet",
      visible:
        "Subject came to the Service in 1947 from National Service in Austria (Field Security, BTA). Married 1948 to Helga Tronner, an Austrian national of Vienna, vetted at the time on a four-day enquiry. The Subject is the only one of the present six against whom the Service has had to issue an internal note regarding personal indebtedness (October 1950). He has been absent from his desk for a fortnight in March of this year, on stated personal grounds.",
    },
    {
      title: "Service History",
      visible:
        "Field Security, British Troops Austria, 1945–47. B2 Section (Eastern European emigré watching) 1947–49. F1 Section 1949 to date. Annual reports describe Subject as competent, willing, and out of his depth.",
    },
    {
      title: "Behavioural Notes",
      visible:
        "Subject is observed by colleagues to be preoccupied, sleeping poorly, and arriving at his desk in evident strain. He has, on three occasions in the present year, been seen leaving the building during working hours without notifying his immediate superior. He is in financial difficulty.",
      locked:
        "A4 watchers establish that Subject's daytime absences are spent at the office of a turf accountant in Praed Street and at a public house adjacent to it. The pattern is consistent with a man chasing losses. There is no indication of any contact of operational interest. Subject's recent fortnight of absence was, on his account and corroborated by the said turf accountant, a period of attempted abstinence at a relative's house in Hove.",
      unlock: "surveillance",
    },
    {
      title: "Communications & Access",
      visible:
        "Subject has F1 access, which is broad against the Communist target and narrow against the Soviet officer target. He has no operational handle.",
      locked:
        "Intercept of Subject's home telephone for the period of the present enquiry shows traffic with the said turf accountant, with two friends in straitened circumstances similar to his own, and with his wife's elderly aunt in Hampstead. There is no foreign-language traffic. There is nothing.",
      unlock: "technical",
    },
    {
      title: "Social Network",
      visible:
        "Local grammar school; no university. Wife is Austrian. Two children. Lives beyond his means in Maida Vale. No clubs; no Cambridge; no Apostles.",
      locked:
        "Subject's wife Helga is the daughter of a Viennese tram-driver who was, on the documentary record produced through liaison, a member of the Social Democratic Workers' Party in the inter-war period and not of any other party. Her brother died in the Italian campaign as a conscripted Wehrmacht infantryman. The family is exactly the family it appears to be.",
      unlock: "surveillance",
    },
    {
      title: "Foreign Service Flags",
      visible:
        "No current foreign-service flag against Subject.",
      locked:
        "The Allied Commission in Vienna, asked through liaison to review the wife's pre-marital file, returns it without amendment. The U.S. Counter-Intelligence Corps records, queried for completeness, return the same. There is no foreign-service interest in this man or his family.",
      unlock: "liaison",
    },
  ],
};
