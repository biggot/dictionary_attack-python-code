import { useGame } from "../../game/state";
import { Document, DocumentHeading, DocumentSubheading } from "../Document/Document";
import { Stamp } from "../Stamp/Stamp";

interface Threat {
  ref: string;
  title: string;
  status: "ACTIVE" | "NO CURRENT PRODUCT" | "DORMANT" | "ROUTINE";
  body: string;
  active?: boolean;
}

const THREATS: Threat[] = [
  {
    ref: "PF.602,000/V/0",
    title: "Soviet Penetration — Internal",
    status: "ACTIVE",
    body:
      "Following the disappearance of Burgess and Maclean it is the assessment of this office that at least one further Soviet asset is at large within the Service or in adjacent positions. Six subjects of interest are listed.",
    active: true,
  },
  {
    ref: "PF.503,221/C/2",
    title: "Communist Party of Great Britain — Industrial Action",
    status: "ROUTINE",
    body:
      "Standing F Division product. No current request for additional Director-General attention.",
  },
  {
    ref: "PF.701,118/I/1",
    title: "Republican Activity — Northern Ireland",
    status: "DORMANT",
    body:
      "No active operation. Liaison with R.U.C. on standing terms.",
  },
  {
    ref: "PF.802,002/Z/0",
    title: "Zionist Paramilitary — Residual",
    status: "NO CURRENT PRODUCT",
    body:
      "Post-Mandate. No active casework. File kept open against unforeseen developments.",
  },
];

export function ThreatBoard() {
  const enter = useGame((s) => s.enterMoleHunt);

  return (
    <Document
      fileRef="DG/1951/THREAT/01"
      classification="MOST SECRET — DIRECTOR-GENERAL"
    >
      <DocumentHeading>Threat Board</DocumentHeading>
      <DocumentSubheading>For the Director-General's Eyes</DocumentSubheading>

      <p className="mt-4 font-serif text-[1.02rem] leading-relaxed text-charcoal">
        The standing threats against the realm, as of this morning. The lower
        three are presented for completeness; you are not, today, asked to act
        upon them. The first is the matter that brought you into this chair.
      </p>

      <ul className="mt-8 space-y-4">
        {THREATS.map((t) => (
          <li
            key={t.ref}
            className={
              "relative border p-4 transition-colors " +
              (t.active
                ? "cursor-pointer border-oxblood bg-oxblood/5 hover:bg-oxblood/10"
                : "border-charcoal/20 opacity-60")
            }
            onClick={() => t.active && enter()}
          >
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <div className="file-ref text-charcoal">{t.ref}</div>
                <h3 className="mt-1 font-serif text-xl font-semibold text-navy">
                  {t.title}
                </h3>
              </div>
              <span
                className={
                  "typewriter text-[0.7rem] uppercase tracking-[0.22em] " +
                  (t.active ? "text-oxblood" : "text-charcoal/60")
                }
              >
                {t.status}
              </span>
            </div>
            <p className="mt-2 font-serif text-[0.98rem] leading-snug text-charcoal">
              {t.body}
            </p>
            {t.active && (
              <div className="absolute right-3 top-3">
                <Stamp tone="red" rotation={-6}>
                  PRIORITY
                </Stamp>
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex justify-end">
        <button className="period" onClick={enter}>
          Open the Mole-Hunt File &rarr;
        </button>
      </div>
    </Document>
  );
}
