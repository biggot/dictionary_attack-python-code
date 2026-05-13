import type { Suspect } from "../../types";

export const cairncross: Suspect = {
  id: "cairncross",
  name: "John CAIRNCROSS",
  rank: "Principal, H.M. Treasury",
  dob: "25 July 1913",
  recruited: "1936 (FCO); transferred 1942 (GC&CS, Bletchley); 1944 (SIS Sec V); 1945 (Treasury)",
  currentRole: "Principal, H.M. Treasury — Supply Division",
  fileRef: "PF.611,409/T/2",
  seniority: "junior",
  truth: "mole",
  blurb:
    "Treasury. Difficult, brilliant, Scottish, abrasive. Crossed every service desk that mattered in the war.",
  costPerUnlock: 1,
  sections: [
    {
      title: "Cover Sheet",
      visible:
        "Subject was a Glasgow grammar-school boy of academic distinction (Trinity, Cambridge, First in Modern Languages, 1936). Entered the Foreign Office that year as the top-placed candidate of his intake. Transferred to Lord Hankey's private office on the outbreak of war, and subsequently — by the somewhat irregular route of Hankey's personal regard — into the cryptographic establishment at Bletchley. Posted to SIS Section V 1944. Returned to civil employment at Treasury 1945. Manner is direct to the point of rudeness; Subject does not consider this a fault and has not been induced to amend it.",
    },
    {
      title: "Service History",
      visible:
        "FCO 1936–40. Cabinet Office (Hankey) 1940–42. GC&CS Hut 3 1942–43. SIS Section V (Yugoslav and Balkan) 1944. Treasury 1945 onwards. No Service disciplinary record; subject was not a Service officer at any time, but had Service access on liaison terms 1944–45.",
    },
    {
      title: "Behavioural Notes",
      visible:
        "Subject is abrasive, contemptuous of authority, and politically opinionated in conversation in a manner more characteristic of the late 1930s than of the present decade. Reports of his manner are uniform across employers. He drinks moderately, marries (1951) Gabriella Oppenheim — Italian, vetted — and is otherwise unremarkable in his domestic conduct.",
      locked:
        "A4 has not been tasked. Treasury colleagues report no irregular pattern of life. The Subject's intemperate speech, on review, is broadly directed against the same targets — the established Service, the public schools, the FCO — that a politically reliable man of his background might be expected to dislike. The behavioural picture is, in itself, weak.",
      unlock: "surveillance",
    },
    {
      title: "Communications & Access",
      visible:
        "Subject has Treasury-grade access to financial papers concerning supply, including atomic-energy supply estimates and certain Service appropriations. He has no current Service access.",
      locked:
        "GC&CS records, recently re-examined, show that during Subject's tenure in Hut 3 a quantity of decrypts concerning German order-of-battle on the Eastern Front were drawn from registry by Subject and not returned for periods of up to four days. Re-filing was performed by Subject himself, against standing instructions. One such file, a CX summary dated July 1943, is now found in the Treasury Supply Division registry, filed under an inexplicable reference. Subject has no current explanation for its presence.",
      unlock: "technical",
    },
    {
      title: "Social Network",
      visible:
        "Cambridge (Trinity) 1934–36. Acquainted with Mr Burgess and Mr Blunt of that period, on terms which he describes as 'thoroughly disagreeable on both sides'. Wife is Italian. No clubs.",
      locked:
        "Subject is on poor terms with the Cambridge intake of his year and has never concealed it; this is more notable than the friendship would have been, as it represents the only one of the Apostolic circle to have publicly fallen out with the rest. The fall-out is dated late 1937, after a Soviet recruiter (identified post-war) is recorded by a separate source as having complained that 'the Glaswegian' refused to work through the others and insisted on a separate line.",
      unlock: "surveillance",
    },
    {
      title: "Foreign Service Flags",
      visible:
        "No current foreign-service flag against Subject.",
      locked:
        "A VENONA fragment (partial, 1945) refers to a Soviet source codenamed LISZT operating in financial administration in London. The placement, in the period concerned, fits Subject and fits at most two other individuals known to the file. The fragment is not, in itself, sufficient.",
      unlock: "liaison",
    },
  ],
};
