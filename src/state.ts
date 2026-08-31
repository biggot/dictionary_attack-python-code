/* ---------------- types ---------------- */
export interface Gen {
  id: string;
  name: string;
  cost: number;
  rate: number;
  desc: string;
  alien?: boolean;
}

export interface Upgrade {
  id: string;
  name: string;
  desc: string;
  cost: number;
  target: string;
  mult: number;
  heat?: number;
  need: Record<string, number>;
}

export interface DoctrineNode {
  id: string;
  name: string;
  desc: string;
  cost: number;
  mult?: number;
  heat?: number;
  perReset?: number;
  clickScale?: boolean;
  liberty?: boolean;
}

export interface State {
  influence: number;
  earned: number;
  clicks: number;
  heat: number;
  doctrine: number;
  resets: number;
  totalEarnedEver: number;
  counts: Record<string, number>;
  ups: Record<string, boolean>;
  dnodes: Record<string, boolean>;
  _alienSeen?: boolean;
}

/* ---------------- data ---------------- */
export const GENS: Gen[] = [
  { id: "agent", name: "Sleeper Agent", cost: 15, rate: 0.1, desc: "Sends memos you never read." },
  {
    id: "front",
    name: "Front Company",
    cost: 120,
    rate: 1,
    desc: "Sells nothing. Launders everything.",
  },
  {
    id: "offic",
    name: "Compromised Official",
    cost: 1300,
    rate: 8,
    desc: "Votes as instructed. Golfs otherwise.",
  },
  {
    id: "media",
    name: "Media Outlet",
    cost: 14000,
    rate: 47,
    desc: "Manufactures consent. Tuesdays off.",
  },
  {
    id: "craft",
    name: "Recovered Craft",
    cost: 130000,
    rate: 260,
    desc: "Runs on something. Nobody asks what.",
    alien: true,
  },
  {
    id: "et",
    name: "ET Consultant",
    cost: 1600000,
    rate: 1400,
    desc: "Bills by the light-year.",
    alien: true,
  },
  { id: "bank", name: "Central Bank", cost: 22000000, rate: 7800, desc: "Prints reality at will." },
  {
    id: "tank",
    name: "Think Tank",
    cost: 330000000,
    rate: 44000,
    desc: "Produces the opinions you'll have next year.",
  },
  {
    id: "puppet",
    name: "Puppet Government",
    cost: 5.1e9,
    rate: 260000,
    desc: "Democracy, but the good kind. (Yours.)",
  },
  { id: "deep", name: "The Deep State", cost: 7.5e10, rate: 1600000, desc: "It was always this." },
];

export const UPGRADES: Upgrade[] = [
  {
    id: "u_click1",
    name: "Longer strings",
    desc: "Pulling a string is twice as effective.",
    cost: 250,
    target: "click",
    mult: 2,
    need: {},
  },
  {
    id: "u_click2",
    name: "Marionette rig",
    desc: "Manual influence ×5.",
    cost: 60000,
    target: "click",
    mult: 5,
    need: { clicks: 50 },
  },
  {
    id: "u_agent",
    name: "Handler network",
    desc: "Sleeper Agents ×2.",
    cost: 1500,
    target: "agent",
    mult: 2,
    need: { agent: 10 },
  },
  {
    id: "u_front",
    name: "Offshore shells",
    desc: "Front Companies ×2.",
    cost: 15000,
    target: "front",
    mult: 2,
    need: { front: 10 },
  },
  {
    id: "u_offic",
    name: "Blackmail dossiers",
    desc: "Compromised Officials ×3.",
    cost: 120000,
    target: "offic",
    mult: 3,
    need: { offic: 10 },
  },
  {
    id: "u_media",
    name: "Satellite uplink",
    desc: "Media Outlets ×3.",
    cost: 1.4e6,
    target: "media",
    mult: 3,
    need: { media: 10 },
  },
  {
    id: "u_alien1",
    name: "Reverse engineering",
    desc: "All alien assets ×3.",
    cost: 9e6,
    target: "alien",
    mult: 3,
    need: { craft: 5 },
  },
  {
    id: "u_alien2",
    name: "The Grey does your PR",
    desc: "All alien assets ×3 and suspicion rises slower.",
    cost: 5e8,
    target: "alien",
    mult: 3,
    heat: 0.75,
    need: { et: 10 },
  },
  {
    id: "u_glob1",
    name: "Narrative management",
    desc: "ALL output ×2.",
    cost: 5e7,
    target: "global",
    mult: 2,
    need: { media: 25 },
  },
  {
    id: "u_glob2",
    name: "Total information awareness",
    desc: "ALL output ×3.",
    cost: 4e9,
    target: "global",
    mult: 3,
    need: { bank: 10 },
  },
  {
    id: "u_heat1",
    name: "Friends at the desk",
    desc: "Suspicion rises 30% slower.",
    cost: 2e5,
    target: "heatgain",
    mult: 0.7,
    need: { media: 5 },
  },
];

export const DOCTRINE: { order: DoctrineNode[]; liberty: DoctrineNode[] } = {
  order: [
    { id: "o1", name: "Iron discipline", desc: "+50% all output.", cost: 1, mult: 1.5 },
    {
      id: "o2",
      name: "Total surveillance",
      desc: "Suspicion barely moves (−60% gain).",
      cost: 2,
      heat: 0.4,
    },
    { id: "o3", name: "Manufactured order", desc: "+150% all output.", cost: 5, mult: 2.5 },
    {
      id: "o4",
      name: "The machine obeys",
      desc: "×4 all output. No questions.",
      cost: 14,
      mult: 4,
    },
  ],
  liberty: [
    {
      id: "l1",
      name: "Distributed cells",
      desc: "+8% output per past reset.",
      cost: 1,
      perReset: 0.08,
    },
    {
      id: "l2",
      name: "People's mandate",
      desc: "Pulling strings scales with your empire.",
      cost: 2,
      clickScale: true,
    },
    {
      id: "l3",
      name: "Open source the truth",
      desc: "+15% output per past reset.",
      cost: 5,
      perReset: 0.15,
    },
    {
      id: "l4",
      name: "Give it all away",
      desc: "×3 output, and ×2 more per reset beyond the 3rd.",
      cost: 14,
      mult: 3,
      liberty: true,
    },
  ],
};

export const HEADLINES: string[] = [
  "LOCAL MAN 'HAS NO OPINION' ON EVENTS HE CAUSED.",
  "SENATOR VOTES YES BEFORE QUESTION IS ASKED.",
  "WEATHER BALLOON CROWD-SURFS AT AIR SHOW.",
  "STUDY FINDS STUDIES CAN BE FUNDED.",
  "MOON LANDING 'GOING GREAT,' SAYS MOON.",
  "CENTRAL BANK MISPLACES A DECADE, FINDS IT LATER.",
  "EXPERTS AGREE; NOBODY ASKED THEM.",
  "TABLOID RETRACTS STORY IT WAS PAID TO PRINT.",
  "GREY CONSULTANT REQUESTS DENTAL COVERAGE.",
  "DEMOCRACY WORKING AS INTENDED, CONFIRMS INTENDER.",
];

export const EXPOSURE: string[] = [
  "A whistleblower talked. You lost {P} influence buying silence.",
  "A subcommittee got curious. {P} influence spent on new carpets and NDAs.",
  "A documentary crew got close. {P} influence went to 'creative differences'.",
  "Containment breach at Hangar 4. Cleanup: {P} influence.",
];

export const GROWTH = 1.15;

/* ---------------- state ---------------- */
export let S: State;

export function fresh(): State {
  return {
    influence: 0,
    earned: 0,
    clicks: 0,
    heat: 0,
    doctrine: 0,
    resets: 0,
    totalEarnedEver: 0,
    counts: Object.fromEntries(GENS.map((g) => [g.id, 0])),
    ups: {},
    dnodes: {},
  };
}
S = fresh();

export function genMilestone(c: number): number {
  let m = 1;
  if (c >= 10) m *= 2;
  if (c >= 25) m *= 2;
  if (c >= 50) m *= 2;
  if (c >= 100) m *= 2;
  return m;
}

/* ---------------- buy amount ---------------- */
import { costFor, maxAffordable, clickPower, ips, canReset, pendingDoctrine } from "./engine";

export let BUYAMT = "1";
export function setBuyAmt(a: string): void {
  BUYAMT = a;
}
export function amountFor(g: Gen): number {
  return BUYAMT === "max" ? Math.max(1, maxAffordable(g)) : parseInt(BUYAMT, 10);
}

/* ---------------- reducers ---------------- */
export interface BuyGenResult {
  bought: boolean;
  alienUnsealed: boolean;
}

export function buyGen(g: Gen): BuyGenResult {
  const result: BuyGenResult = { bought: false, alienUnsealed: false };
  const n = amountFor(g),
    c = costFor(g, n);
  if (BUYAMT === "max") {
    const m = maxAffordable(g);
    if (m < 1) return result;
    const cc = costFor(g, m);
    S.influence -= cc;
    S.counts[g.id] += m;
  } else {
    if (S.influence < c) return result;
    S.influence -= c;
    S.counts[g.id] += n;
  }
  result.bought = true;
  const gen = GENS.find((x) => x.id === g.id);
  if (gen && gen.alien && S.counts[g.id] === 1 && !S._alienSeen) {
    S._alienSeen = true;
    result.alienUnsealed = true;
  }
  return result;
}

export function buyUp(u: Upgrade): boolean {
  if (S.ups[u.id] || S.influence < u.cost) return false;
  S.influence -= u.cost;
  S.ups[u.id] = true;
  return true;
}

export function upUnlocked(u: Upgrade): boolean {
  const nd = u.need || {};
  if (nd.clicks && S.clicks < nd.clicks) return false;
  for (const k in nd) {
    if (k === "clicks") continue;
    if ((S.counts[k] || 0) < nd[k]) return false;
  }
  return true;
}

export function buyNode(_t: string, n: DoctrineNode): boolean {
  if (S.dnodes[n.id] || S.doctrine < n.cost) return false;
  S.doctrine -= n.cost;
  S.dnodes[n.id] = true;
  return true;
}

export function doReset(): number | null {
  if (!canReset()) return null;
  const gain = Math.max(1, pendingDoctrine());
  S.doctrine += gain;
  S.resets += 1;
  const keep = {
    doctrine: S.doctrine,
    resets: S.resets,
    dnodes: S.dnodes,
    totalEarnedEver: S.totalEarnedEver + S.earned,
    _alienSeen: S._alienSeen,
  };
  S = Object.assign(fresh(), keep);
  return gain;
}

export function tap(): number {
  const p = clickPower();
  S.influence += p;
  S.earned += p;
  S.clicks++;
  S.heat = Math.min(100, S.heat + 0.15);
  return p;
}

export function bury(): { ok: boolean; cost: number } {
  const cost = Math.max(50, ips() * 8 + S.influence * 0.02);
  if (S.influence < cost) return { ok: false, cost };
  S.influence -= cost;
  S.heat = Math.max(0, S.heat - 40);
  return { ok: true, cost };
}
