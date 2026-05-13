import { create } from "zustand";
import type {
  Identity,
  InvestigationType,
  MidTermEvent,
  OutcomeContent,
  Phase,
  SuspectId,
  Unlocks,
} from "./types";
import { SUSPECTS, SUSPECT_ORDER } from "./content/suspects";
import { buildOutcome, pickMidTermEvent } from "./content/outcomes";

export const TOTAL_POINTS = 6;
export const FIRST_HALF_POINTS = 3;

const EMPTY_UNLOCKS: Unlocks = SUSPECT_ORDER.reduce((acc, id) => {
  acc[id] = { surveillance: false, technical: false, liaison: false };
  return acc;
}, {} as Unlocks);

const DEFAULT_IDENTITY: Identity = {
  serviceName: "Security Service / MI5",
  sealId: "heraldic",
  motto: "Regnum Defende",
};

interface GameState {
  phase: Phase;
  identity: Identity;
  selectedSuspect: SuspectId | null;

  /** Tentative allocation made during the current allocation phase, not yet spent. */
  pending: Unlocks;
  /** Committed unlocks across the full term. */
  unlocks: Unlocks;
  /** Points spent in committed unlocks. */
  pointsSpent: number;
  /** True after the player has crossed into the second half. */
  pastMidterm: boolean;

  midTermEvent: MidTermEvent | null;

  accusations: SuspectId[];
  outcome: OutcomeContent | null;

  // Identity actions
  setIdentity: (next: Partial<Identity>) => void;
  confirmIdentity: () => void;

  // Navigation
  enterMoleHunt: () => void;
  openDossier: (id: SuspectId) => void;
  closeDossier: () => void;
  goToAllocation: () => void;

  // Allocation
  togglePending: (id: SuspectId, type: InvestigationType) => void;
  resetPending: () => void;
  commitAllocation: () => void;

  // Mid-term
  proceedFromMidterm: () => void;

  // Accusation
  toggleAccusation: (id: SuspectId) => void;
  confirmAccusations: () => void;

  // Replay
  restart: () => void;
}

/**
 * Cost helper. Only counts unlocks not already committed.
 */
export function pendingCost(pending: Unlocks, committed: Unlocks): number {
  let cost = 0;
  for (const id of SUSPECT_ORDER) {
    for (const t of ["surveillance", "technical", "liaison"] as const) {
      if (pending[id][t] && !committed[id][t]) {
        cost += SUSPECTS[id].costPerUnlock;
      }
    }
  }
  return cost;
}

export function pointsRemaining(state: Pick<GameState, "pointsSpent" | "pastMidterm">): number {
  const budget = state.pastMidterm ? TOTAL_POINTS : FIRST_HALF_POINTS;
  return budget - state.pointsSpent;
}

function cloneUnlocks(u: Unlocks): Unlocks {
  const out = {} as Unlocks;
  for (const id of SUSPECT_ORDER) {
    out[id] = { ...u[id] };
  }
  return out;
}

export const useGame = create<GameState>((set, get) => ({
  phase: "identity",
  identity: { ...DEFAULT_IDENTITY },
  selectedSuspect: null,
  pending: cloneUnlocks(EMPTY_UNLOCKS),
  unlocks: cloneUnlocks(EMPTY_UNLOCKS),
  pointsSpent: 0,
  pastMidterm: false,
  midTermEvent: null,
  accusations: [],
  outcome: null,

  setIdentity: (next) =>
    set((s) => ({ identity: { ...s.identity, ...next } })),

  confirmIdentity: () => set({ phase: "threat" }),

  enterMoleHunt: () => set({ phase: "index" }),

  openDossier: (id) => set({ selectedSuspect: id, phase: "dossier" }),

  closeDossier: () => set({ selectedSuspect: null, phase: "index" }),

  goToAllocation: () => set({ phase: "allocation" }),

  togglePending: (id, type) =>
    set((s) => {
      const committed = s.unlocks[id][type];
      if (committed) return s; // already permanent — cannot toggle off
      const next = cloneUnlocks(s.pending);
      next[id][type] = !next[id][type];
      return { pending: next };
    }),

  resetPending: () =>
    set((s) => ({ pending: cloneUnlocks(s.unlocks) })),

  commitAllocation: () =>
    set((s) => {
      const cost = pendingCost(s.pending, s.unlocks);
      const budget = s.pastMidterm ? TOTAL_POINTS : FIRST_HALF_POINTS;
      if (s.pointsSpent + cost > budget) return s;
      const merged = cloneUnlocks(s.pending);
      if (s.pastMidterm) {
        const evt = null;
        return {
          unlocks: merged,
          pending: cloneUnlocks(merged),
          pointsSpent: s.pointsSpent + cost,
          phase: "accusation",
          midTermEvent: evt,
        };
      }
      const evt = pickMidTermEvent(merged);
      return {
        unlocks: merged,
        pending: cloneUnlocks(merged),
        pointsSpent: s.pointsSpent + cost,
        phase: "midterm",
        pastMidterm: true,
        midTermEvent: {
          id: evt.id,
          headline: evt.headline,
          body: evt.body,
        },
      };
    }),

  proceedFromMidterm: () => set({ phase: "allocation" }),

  toggleAccusation: (id) =>
    set((s) => {
      const has = s.accusations.includes(id);
      if (has) {
        return { accusations: s.accusations.filter((x) => x !== id) };
      }
      if (s.accusations.length >= 3) return s;
      return { accusations: [...s.accusations, id] };
    }),

  confirmAccusations: () =>
    set((s) => ({
      phase: "debrief",
      outcome: buildOutcome(s.accusations),
    })),

  restart: () =>
    set(() => ({
      phase: "identity",
      identity: { ...DEFAULT_IDENTITY },
      selectedSuspect: null,
      pending: cloneUnlocks(EMPTY_UNLOCKS),
      unlocks: cloneUnlocks(EMPTY_UNLOCKS),
      pointsSpent: 0,
      pastMidterm: false,
      midTermEvent: null,
      accusations: [],
      outcome: null,
    })),
}));
