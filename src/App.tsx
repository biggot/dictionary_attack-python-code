import { useGame } from "./game/state";
import { IdentityScreen } from "./components/Identity/IdentityScreen";
import { ThreatBoard } from "./components/Threat/ThreatBoard";
import { SuspectIndex } from "./components/Index/SuspectIndex";
import { DossierView } from "./components/Dossier/DossierView";
import { AllocationScreen } from "./components/Allocation/AllocationScreen";
import { MidTermScreen } from "./components/MidTerm/MidTermScreen";
import { AccusationScreen } from "./components/Accusation/AccusationScreen";
import { DebriefScreen } from "./components/Debrief/DebriefScreen";

function PhaseRouter() {
  const phase = useGame((s) => s.phase);
  switch (phase) {
    case "identity":
      return <IdentityScreen />;
    case "threat":
      return <ThreatBoard />;
    case "index":
      return <SuspectIndex />;
    case "dossier":
      return <DossierView />;
    case "allocation":
      return <AllocationScreen />;
    case "midterm":
      return <MidTermScreen />;
    case "accusation":
      return <AccusationScreen />;
    case "debrief":
      return <DebriefScreen />;
  }
}

function Chrome() {
  const phase = useGame((s) => s.phase);
  return (
    <div className="typewriter mx-auto max-w-3xl px-4 pt-6 text-[0.66rem] uppercase tracking-[0.28em] text-paper/60">
      <div className="flex items-center justify-between">
        <span>The Service · Mole-Hunt File · Vertical Slice</span>
        <span>{phaseLabel(phase)}</span>
      </div>
    </div>
  );
}

function phaseLabel(phase: string): string {
  switch (phase) {
    case "identity":
      return "Take Office";
    case "threat":
      return "Threat Board";
    case "index":
      return "Subjects of Interest";
    case "dossier":
      return "Dossier";
    case "allocation":
      return "Allocation";
    case "midterm":
      return "Mid-term Brief";
    case "accusation":
      return "Recommendation";
    case "debrief":
      return "Debrief";
    default:
      return "";
  }
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Chrome />
      <PhaseRouter />
      <footer className="mx-auto max-w-3xl px-4 pb-10 pt-4 text-center text-[0.62rem] typewriter uppercase tracking-[0.28em] text-paper/40">
        Prototype — 1951 era — no save, no sound.
      </footer>
    </div>
  );
}
