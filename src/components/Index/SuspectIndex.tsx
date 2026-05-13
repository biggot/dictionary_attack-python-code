import { useGame } from "../../game/state";
import { SUSPECTS, SUSPECT_ORDER } from "../../game/content/suspects";
import { Document, DocumentHeading, DocumentSubheading } from "../Document/Document";

const SENIORITY_LABEL: Record<string, string> = {
  junior: "Grade III",
  officer: "Grade I",
  leadership: "Leadership",
};

export function SuspectIndex() {
  const open = useGame((s) => s.openDossier);
  const unlocks = useGame((s) => s.unlocks);
  const goAllocate = useGame((s) => s.goToAllocation);
  const pointsSpent = useGame((s) => s.pointsSpent);
  const pastMidterm = useGame((s) => s.pastMidterm);

  const budget = pastMidterm ? 6 : 3;
  const remaining = budget - pointsSpent;

  return (
    <Document fileRef="PF.602,000/V/0" classification="MOST SECRET — UK EYES ONLY">
      <DocumentHeading>Subjects of Interest</DocumentHeading>
      <DocumentSubheading>
        Internal Penetration — Provisional List of Six
      </DocumentSubheading>

      <p className="mt-3 font-serif text-[1.02rem] leading-relaxed text-charcoal">
        The Subjects below are, in the assessment of this office, the only
        figures whose access and circumstances make them plausible candidates
        against the present indications. Each file is enclosed.
      </p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {SUSPECT_ORDER.map((id) => {
          const s = SUSPECTS[id];
          const u = unlocks[id];
          const unlockedCount =
            (u.surveillance ? 1 : 0) +
            (u.technical ? 1 : 0) +
            (u.liaison ? 1 : 0);
          return (
            <li
              key={id}
              onClick={() => open(id)}
              className="cursor-pointer border border-charcoal/25 bg-paper-shadow/30 p-4 transition-colors hover:border-navy hover:bg-paper-shadow/60"
            >
              <div className="flex items-baseline justify-between">
                <div className="file-ref text-charcoal">{s.fileRef}</div>
                <span className="typewriter text-[0.65rem] uppercase tracking-[0.2em] text-charcoal/70">
                  {SENIORITY_LABEL[s.seniority]}
                </span>
              </div>
              <h3 className="mt-1 font-serif text-lg font-semibold uppercase tracking-wide text-navy">
                {s.name}
              </h3>
              <div className="signature text-sm text-charcoal/80">
                {s.currentRole}
              </div>
              <p className="mt-2 font-serif text-[0.96rem] italic text-charcoal/90">
                {s.blurb}
              </p>
              <div className="mt-3 flex items-center justify-between text-[0.68rem] typewriter uppercase tracking-[0.22em]">
                <span className="text-charcoal/70">
                  Cost per unlock · {s.costPerUnlock}&nbsp;pt
                </span>
                <span className="text-oxblood">
                  {unlockedCount > 0
                    ? `${unlockedCount}/3 sections opened`
                    : "Closed file"}
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex items-center justify-between border-t border-charcoal/20 pt-4">
        <div className="typewriter text-[0.72rem] uppercase tracking-[0.22em] text-charcoal">
          Investigation points remaining&nbsp;·&nbsp;
          <span className="text-oxblood">{remaining}</span>&nbsp;/&nbsp;{budget}
          {pastMidterm ? "" : "  (first half)"}
        </div>
        <button className="period" onClick={goAllocate}>
          Allocate Investigation &rarr;
        </button>
      </div>
    </Document>
  );
}
