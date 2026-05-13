import { useGame } from "../../game/state";
import { SUSPECTS } from "../../game/content/suspects";
import {
  Document,
  DocumentHeading,
  DocumentSubheading,
  SectionHead,
  Body,
  RedactedBlock,
} from "../Document/Document";
import { Stamp } from "../Stamp/Stamp";

const TYPE_LABEL = {
  surveillance: "Surveillance (A4)",
  technical: "Technical Intercept",
  liaison: "Sister-Service Liaison",
} as const;

export function DossierView() {
  const id = useGame((s) => s.selectedSuspect);
  const unlocks = useGame((s) => s.unlocks);
  const close = useGame((s) => s.closeDossier);

  if (!id) return null;
  const s = SUSPECTS[id];
  const u = unlocks[id];

  return (
    <Document
      fileRef={s.fileRef}
      classification="MOST SECRET — UK EYES ONLY"
      registry="ENCLOSURE — INTERNAL USE"
    >
      <div className="mb-2 flex justify-end gap-2">
        <Stamp tone="red" rotation={-5}>
          MOST SECRET
        </Stamp>
        {s.seniority === "leadership" && (
          <Stamp tone="navy" rotation={4}>
            DG EYES
          </Stamp>
        )}
      </div>
      <DocumentHeading>{s.name}</DocumentHeading>
      <DocumentSubheading>
        {s.rank}&nbsp;&middot;&nbsp;{s.currentRole}
      </DocumentSubheading>

      <div className="mt-2 grid gap-x-8 gap-y-1 border-y border-charcoal/30 py-3 sm:grid-cols-2 font-serif text-[0.98rem] text-charcoal">
        <div>
          <span className="file-ref mr-2 text-charcoal/70">D.O.B.</span>
          {s.dob}
        </div>
        <div>
          <span className="file-ref mr-2 text-charcoal/70">RECRUITED</span>
          {s.recruited}
        </div>
      </div>

      {s.sections.map((sec) => {
        const isLocked = !!sec.unlock;
        const opened = isLocked ? u[sec.unlock!] : true;
        return (
          <section key={sec.title}>
            <SectionHead>{sec.title}</SectionHead>
            <Body>{sec.visible}</Body>
            {isLocked && (
              <div className="mt-4 border border-charcoal/30 bg-paper-shadow/30 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="typewriter text-[0.66rem] uppercase tracking-[0.22em] text-oxblood">
                    Restricted — {TYPE_LABEL[sec.unlock!]}
                  </span>
                  {opened ? (
                    <Stamp tone="navy" rotation={-3} className="!text-[0.62rem] !px-1.5 !py-0.5">
                      OPENED
                    </Stamp>
                  ) : (
                    <Stamp tone="red" rotation={2} className="!text-[0.62rem] !px-1.5 !py-0.5">
                      SEALED
                    </Stamp>
                  )}
                </div>
                {opened ? (
                  <Body>{sec.locked}</Body>
                ) : (
                  <>
                    <RedactedBlock lines={4} />
                    <p className="mt-3 signature text-sm italic text-charcoal/70">
                      Requires {TYPE_LABEL[sec.unlock!]} allocation
                      &mdash; cost {s.costPerUnlock} pt.
                    </p>
                  </>
                )}
              </div>
            )}
          </section>
        );
      })}

      <div className="mt-8 flex items-center justify-between border-t border-charcoal/20 pt-4">
        <p className="signature text-sm italic text-charcoal/70">
          File enclosed. Initial and return to Registry.
        </p>
        <button className="period" onClick={close}>
          &larr; Return to Index
        </button>
      </div>
    </Document>
  );
}
