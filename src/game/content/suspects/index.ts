import type { Suspect, SuspectId } from "../../types";
import { philby } from "./philby";
import { blunt } from "./blunt";
import { cairncross } from "./cairncross";
import { hollis } from "./hollis";
import { liddell } from "./liddell";
import { fielding } from "./fielding";

export const SUSPECTS: Record<SuspectId, Suspect> = {
  philby,
  blunt,
  cairncross,
  hollis,
  liddell,
  fielding,
};

export const SUSPECT_ORDER: SuspectId[] = [
  "philby",
  "blunt",
  "cairncross",
  "hollis",
  "liddell",
  "fielding",
];
