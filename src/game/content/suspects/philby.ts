import type { Suspect } from "../../types";

export const philby: Suspect = {
  id: "philby",
  name: "Harold Adrian Russell PHILBY",
  rank: "Officer, Grade I",
  dob: "1 January 1912",
  recruited: "July 1940 — Section D, transferred Section V 1941",
  currentRole: "Head, Section IX (Soviet counter-intelligence)",
  fileRef: "PF.602,341/V/1",
  seniority: "officer",
  truth: "mole",
  blurb:
    "Section IX. The Service's senior Soviet specialist. Charming, clubbable, well-liked at all levels.",
  costPerUnlock: 2,
  sections: [
    {
      title: "Cover Sheet",
      visible:
        "Subject was first taken into Service employment via Section D following service in Spain as a Times correspondent. Wartime conduct was exemplary; the Service Cross was withheld only on the technicality that he was a civilian at the relevant date. Promotion to Section IX in 1944 followed the Frank Foley assessment, which identified him as the strongest available candidate against Soviet targets. Personal life: separated from first wife (Litzi Friedmann, Austrian national, naturalised), now married to Aileen Furse. Five children. Drinks. Well-liked.",
    },
    {
      title: "Service History",
      visible:
        "Section D 1940. Iberian sub-section 1941–43. Section V (Counter-Espionage) 1943. Promoted Head of Section IX September 1944 over Felix Cowgill. Posted Istanbul 1947 as First Secretary. Returned 1949 as Liaison Officer to Washington — appointment confirmed by C personally. Subject has therefore had direct sight of every significant Soviet penetration enquiry conducted by the Service in the period 1944 to date.",
    },
    {
      title: "Behavioural Notes",
      visible:
        "Mild stammer, attributed by colleagues to Spanish bombing incident 1937 (Times of London report, citation attached). No reports of drunkenness on duty. Discretion exemplary. Subject is regarded by R.E.S. (DDG) as 'the best of his generation in the trade.' No adverse social reporting from the usual sources.",
      locked:
        "A4 watchers report Subject's pattern of post-luncheon walks in St James's Park is more deliberate than habitual. On three occasions in March–May 1951 Subject altered route in a manner consistent with counter-surveillance drill of a quality not taught in this Service. Subject's wife has, on two occasions, telephoned the duty officer in evident distress regarding 'work papers in the house' — both incidents written off at the time as marital. Re-read in present light they warrant further attention.",
      unlock: "surveillance",
    },
    {
      title: "Communications & Access",
      visible:
        "As Head of Section IX, Subject has standing access to all CX material concerning Soviet targets, all VENONA traffic released to Service, and the bulk of MI6/Service liaison product. Access is appropriate to role.",
      locked:
        "Cross-checking outbound cable traffic against Subject's whereabouts produces no anomaly until the Volkov approach (Istanbul, September 1945), when Subject volunteered to handle the case personally and proceeded to Istanbul with a delay of three weeks. Volkov, who had offered to name a senior Soviet penetration of British intelligence, was withdrawn to Moscow in the interval and not heard from again. The delay was rationalised at the time on administrative grounds.",
      unlock: "technical",
    },
    {
      title: "Social Network",
      visible:
        "Cambridge (Trinity) 1929–33. Wide acquaintance in the Service, in Whitehall, and in the press corps. Close to Burgess (now defected). Personal friendship of long standing with the late Tomás Harris.",
      locked:
        "Litzi Friedmann — Subject's first wife — is, on the testimony of a Vienna source first reported in 1946 and noted by Section V at the time, a committed Communist who married Subject in Vienna in 1934 expressly to give him cover. The source was discounted. Subject's connection to Burgess is closer than the standard Cambridge acquaintance: the two shared a flat for periods in 1940 and 1950. Subject sponsored Burgess's appointment to Washington in 1949.",
      unlock: "surveillance",
    },
    {
      title: "Foreign Service Flags",
      visible:
        "USA: Subject is Liaison Officer to Washington. FBI relations cordial. CIA relations cordial.",
      locked:
        "FBI (Mr Lamphere) has, since the Maclean disclosure, raised informally the question of whether Subject's tenure in Washington might have given a third man advance warning. The query was made over whisky in the Mayflower bar and is not on paper. It nonetheless represents the first time a sister service has named Subject in this connection. CIA counter-intelligence (Mr Angleton) defends Subject vigorously and is understood to take the matter personally.",
      unlock: "liaison",
    },
  ],
};
