import { useGame, pendingCost, TOTAL_POINTS, FIRST_HALF_POINTS } from "../../game/state";
import { SUSPECTS, SUSPECT_ORDER } from "../../game/content/suspects";
import type { InvestigationType } from "../../game/types";
import {
  Document,
  DocumentHeading,
  DocumentSubheading,
} from "../Document/Document";

const TYPES: { key: InvestigationType; label: string; sub: string }[] = [
  {
    key: "surveillance",
    label: "A4",
    sub: "Surveillance",
  },
  {
    key: "technical",
    label: "Tech.",
    sub: "Intercept",
  },
  {
    key: "liaison",
    label: "Liaison",
    sub: "Sister-svc.",
  },
];

export function AllocationScreen() {
  const pending = useGame((s) => s.pending);
  const unlocks = useGame((s) => s.unlocks);
  const toggle = useGame((s) => s.togglePending);
  const reset = useGame((s) => s.resetPending);
  const commit = useGame((s) => s.commitAllocation);
  const pointsSpent = useGame((s) => s.pointsSpent);
  const pastMidterm = useGame((s) => s.pastMidterm);
  const closeDossier = useGame((s) => s.closeDossier);

  const budget = pastMidterm ? TOTAL_POINTS : FIRST_HALF_POINTS;
  const cost = pendingCost(pending, unlocks);
  const remaining = budget - pointsSpent - cost;
  const canCommit = cost > 0 && remaining >= 0;

  return (
    <Document
      fileRef="DG/1951/ALLOC/01"
      classification="MOST SECRET — DIRECTOR-GENERAL"
    >
      <DocumentHeading>Investigation Plan</DocumentHeading>
      <DocumentSubheading>
        {pastMidterm ? "Second Allocation" : "First Allocation"}
        &nbsp;·&nbsp;
        {budget - pointsSpent} of {budget} points unspent
      </DocumentSubheading>

      <p className="mt-3 font-serif text-[1.0rem] leading-relaxed text-charcoal">
        Mark the resources you wish committed against each Subject. Surveillance
        opens behavioural and social material. Technical opens communications
        and access. Liaison opens sister-service flags. Senior officers cost
        more to investigate. Decisions, once committed, cannot be reversed for
        this allocation.
      </p>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse font-serif">
          <thead>
            <tr className="border-b border-charcoal/40">
              <th className="py-2 text-left typewriter text-[0.7rem] uppercase tracking-[0.2em] text-charcoal">
                Subject
              </th>
              <th className="py-2 text-center typewriter text-[0.7rem] uppercase tracking-[0.2em] text-charcoal">
                Cost
              </th>
              {TYPES.map((t) => (
                <th
                  key={t.key}
                  className="py-2 text-center typewriter text-[0.7rem] uppercase tracking-[0.2em] text-charcoal"
                >
                  <div>{t.label}</div>
                  <div className="font-normal normal-case tracking-normal text-charcoal/60">
                    {t.sub}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SUSPECT_ORDER.map((id) => {
              const s = SUSPECTS[id];
              return (
                <tr key={id} className="border-b border-charcoal/15">
                  <td className="py-3 pr-2 align-middle">
                    <div className="font-semibold text-navy">
                      {s.name.split(" ").slice(-1)[0]}
                    </div>
                    <div className="signature text-sm text-charcoal/70">
                      {s.currentRole}
                    </div>
                  </td>
                  <td className="py-3 text-center typewriter text-charcoal">
                    {s.costPerUnlock}
                  </td>
                  {TYPES.map((t) => {
                    const isCommitted = unlocks[id][t.key];
                    const isPending = pending[id][t.key];
                    const wouldExceed =
                      !isCommitted &&
                      !isPending &&
                      remaining - s.costPerUnlock < 0;
                    return (
                      <td key={t.key} className="py-3 text-center">
                        <button
                          disabled={isCommitted || wouldExceed}
                          onClick={() => toggle(id, t.key)}
                          className={
                            "h-9 w-9 border transition-colors " +
                            (isCommitted
                              ? "border-navy bg-navy text-paper cursor-default"
                              : isPending
                              ? "border-oxblood bg-oxblood text-paper"
                              : wouldExceed
                              ? "border-charcoal/15 text-charcoal/30 cursor-not-allowed"
                              : "border-charcoal/40 hover:border-navy hover:bg-navy/10")
                          }
                          aria-label={`Allocate ${t.label} on ${s.name}`}
                        >
                          {isCommitted ? "■" : isPending ? "✓" : ""}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/25 pt-4">
        <div className="typewriter text-[0.72rem] uppercase tracking-[0.22em] text-charcoal">
          Cost this allocation:&nbsp;
          <span className="text-oxblood">{cost}</span>
          &nbsp;·&nbsp;Remaining after commit:&nbsp;
          <span className={remaining < 0 ? "text-oxblood" : "text-navy"}>
            {remaining}
          </span>
        </div>
        <div className="flex gap-2">
          <button className="period ghost" onClick={closeDossier}>
            Re-read Files
          </button>
          <button className="period ghost" onClick={reset}>
            Reset Plan
          </button>
          <button
            className="period"
            disabled={!canCommit}
            onClick={commit}
          >
            {pastMidterm ? "Commit & Proceed to Accusation" : "Commit First Half"}
          </button>
        </div>
      </div>
    </Document>
  );
}
