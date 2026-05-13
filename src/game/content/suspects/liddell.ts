import type { Suspect } from "../../types";

export const liddell: Suspect = {
  id: "liddell",
  name: "Guy Maynard LIDDELL",
  rank: "Officer, Grade I — Deputy Director-General",
  dob: "8 November 1892",
  recruited: "1931 — B Division (transferred from Scotland Yard)",
  currentRole: "Deputy Director-General, the Service",
  fileRef: "PF.601,002/L/0",
  seniority: "leadership",
  truth: "innocent",
  blurb:
    "Deputy DG. Cellist, diarist, host. Knew Burgess. Knows Blunt. Knows everyone.",
  costPerUnlock: 3,
  sections: [
    {
      title: "Cover Sheet",
      visible:
        "Subject is the senior officer of the Service after the Director-General. He came to the Service from Special Branch in 1931 and has served continuously since. He is, with the possible exception of the late Sir Vernon Kell, the most experienced counter-intelligence officer this country has produced. He is a cellist of professional standard, a man of cultivated taste, and a noted host. He was personally acquainted with Burgess and has a long-standing friendship with Blunt.",
    },
    {
      title: "Service History",
      visible:
        "Scotland Yard (Special Branch) 1919–31. B Division 1931. Director B Division 1940–45. DDG 1946 to date. Considered (and not appointed) for DG on Sir Percy Sillitoe's appointment in 1946.",
    },
    {
      title: "Behavioural Notes",
      visible:
        "Subject keeps a private diary, of which the existence is known to colleagues and the contents are not. He hosts musical evenings at his flat in Sloane Street, at which figures from the arts and from the Service mingle. Burgess attended these evenings. Blunt attends them still. The general view is that this is the natural sociability of a cultivated man; some take a darker view.",
      locked:
        "The diary, voluntarily produced by Subject on request, contains repeated entries throughout 1949 and 1950 expressing concern at the speed of Burgess's drinking, at Burgess's loose talk, and at his suspicion (Liddell's) that Burgess was 'no longer trustworthy'. The entries are dated and consistent with diary form; their authenticity is not in doubt. Subject has, on his own evidence, been the one officer in the Service who saw what was coming and was not heard.",
      unlock: "surveillance",
    },
    {
      title: "Communications & Access",
      visible:
        "Subject has, by virtue of his appointment, complete access. He sees everything in the building.",
      locked:
        "Intercept of Subject's home telephone, conducted under standing warrant for the period 1949–51 on a general protective basis, yields no contact of investigative interest. Subject's pattern of correspondence is consistent with social and musical engagements. The intercept did, however, confirm one matter of record: Subject did indeed telephone Sir Percy Sillitoe in May 1951 to express alarm at Maclean's behaviour, before any other officer had done so.",
      unlock: "technical",
    },
    {
      title: "Social Network",
      visible:
        "Eton, Royal Field Artillery (Military Cross, 1916). No university. Catholic. Wide acquaintance across the Service, in Whitehall, and in the arts. Estranged from his American wife. Children abroad.",
      locked:
        "The Service's Cambridge problem is not Subject's problem. Subject is an Old Etonian, not an Apostle, and his acquaintance with Burgess and Blunt is professional and post-war. Subject's American wife, of the Boston family Coster, removed his children to the United States after their separation and is a source of recurrent personal grief, not of operational concern.",
      unlock: "surveillance",
    },
    {
      title: "Foreign Service Flags",
      visible:
        "No current foreign-service flag against Subject. Subject is held in high regard by the FBI and by SIS.",
      locked:
        "FBI (Mr Hoover, personally) has, by back-channel, indicated that any move against Subject would be received by the Bureau as evidence of catastrophic disorder in the British Service and would prompt a review of the entire liaison. CIA (Mr Bedell Smith) returns a similar view by a different route. Both messages are unprompted.",
      unlock: "liaison",
    },
  ],
};
