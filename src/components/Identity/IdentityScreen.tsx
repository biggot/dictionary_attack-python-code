import { useGame } from "../../game/state";
import { Seal } from "../Seal/Seal";
import { Document, DocumentHeading, DocumentSubheading } from "../Document/Document";

const SEALS: { id: "heraldic" | "modernist" | "cipher" | "crown"; label: string }[] = [
  { id: "heraldic", label: "Heraldic" },
  { id: "modernist", label: "Modernist" },
  { id: "cipher", label: "Austere Cipher" },
  { id: "crown", label: "Traditional Crown" },
];

const MOTTOES = [
  "Regnum Defende",
  "In silentio fortitudo",
  "Faithful unto the end",
  "Servire est custodire",
];

export function IdentityScreen() {
  const identity = useGame((s) => s.identity);
  const setIdentity = useGame((s) => s.setIdentity);
  const confirm = useGame((s) => s.confirmIdentity);

  return (
    <Document
      bare
      classification="DIRECTOR-GENERAL — PERSONAL — BY HAND"
      fileRef="DG/1951/PERS/01"
    >
      <DocumentHeading>Establishment of the Service</DocumentHeading>
      <DocumentSubheading>
        Take Office — 12th November 1951
      </DocumentSubheading>

      <p className="mt-4 font-serif text-[1.05rem] leading-relaxed text-charcoal">
        On the resignation of Sir Percy Sillitoe and pending the convenience of
        the Cabinet, you are appointed Director-General of the Service with
        immediate effect. The defection of Burgess and Maclean has, as you are
        aware, raised the gravest questions of internal security. Before the
        first dispatch you will, by long custom, settle the appearance of the
        Service upon the documents on which the Service speaks.
      </p>

      <section className="mt-8">
        <h3 className="typewriter mb-3 text-[0.72rem] uppercase tracking-[0.28em] text-navy">
          1. Name of the Service
        </h3>
        <input
          className="period w-full"
          value={identity.serviceName}
          onChange={(e) => setIdentity({ serviceName: e.target.value })}
          maxLength={48}
        />
      </section>

      <section className="mt-8">
        <h3 className="typewriter mb-3 text-[0.72rem] uppercase tracking-[0.28em] text-navy">
          2. Seal of the Service
        </h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {SEALS.map(({ id, label }) => {
            const selected = identity.sealId === id;
            return (
              <button
                key={id}
                onClick={() => setIdentity({ sealId: id })}
                className={
                  "flex flex-col items-center gap-2 border p-3 transition-colors " +
                  (selected
                    ? "border-oxblood bg-oxblood/5"
                    : "border-charcoal/20 hover:border-navy")
                }
              >
                <Seal id={id} size={68} mono />
                <span className="typewriter text-[0.68rem] uppercase tracking-[0.22em] text-charcoal">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-8">
        <h3 className="typewriter mb-3 text-[0.72rem] uppercase tracking-[0.28em] text-navy">
          3. Motto
        </h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {MOTTOES.map((m) => {
            const selected = identity.motto === m;
            return (
              <button
                key={m}
                onClick={() => setIdentity({ motto: m })}
                className={
                  "border px-3 py-2 text-left signature text-base transition-colors " +
                  (selected
                    ? "border-oxblood bg-oxblood/5 text-oxblood"
                    : "border-charcoal/20 hover:border-navy")
                }
              >
                {m}
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-10 flex items-center justify-between">
        <p className="signature text-sm text-charcoal/70">
          Initialled, sealed, returned.
        </p>
        <button className="period" onClick={confirm}>
          Take Office
        </button>
      </div>
    </Document>
  );
}
