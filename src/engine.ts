import { S, GENS, UPGRADES, DOCTRINE, GROWTH, genMilestone, type Gen } from "./state";

/* ---------------- formatting ---------------- */
export function fmt(n: number): string {
  if (n < 1000) return (Math.floor(n * 10) / 10).toString().replace(/\.0$/, "");
  const u = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];
  let t = 0;
  while (n >= 1000 && t < u.length - 1) {
    n /= 1000;
    t++;
  }
  return n.toFixed(n < 10 ? 2 : n < 100 ? 1 : 0) + u[t];
}

/* ---------------- multipliers ---------------- */
export function upMult(target: string): number {
  let m = 1;
  for (const u of UPGRADES) {
    if (S.ups[u.id] && u.target === target && u.mult) m *= u.mult;
  }
  return m;
}

export function heatMultFromUps(): number {
  let m = 1;
  for (const u of UPGRADES) {
    if (S.ups[u.id]) {
      if (u.target === "heatgain") m *= u.mult;
      if (u.heat) m *= u.heat;
    }
  }
  return m;
}

export function doctrineGlobalMult(): number {
  let m = 1;
  for (const t of ["order", "liberty"] as const)
    for (const n of DOCTRINE[t]) {
      if (!S.dnodes[n.id]) continue;
      if (n.mult) m *= n.mult;
      if (n.perReset) m *= 1 + n.perReset * S.resets;
      if (n.liberty && S.resets > 3) m *= Math.pow(2, S.resets - 3);
    }
  return m;
}

export function doctrineHeatMult(): number {
  let m = 1;
  for (const n of DOCTRINE.order) if (S.dnodes[n.id] && n.heat) m *= n.heat;
  return m;
}

/* ---------------- output ---------------- */
export function genOutput(g: Gen): number {
  const base = g.rate * S.counts[g.id] * genMilestone(S.counts[g.id]);
  let m = upMult(g.id);
  if (g.alien) m *= upMult("alien");
  return base * m;
}

export function ips(): number {
  let sum = 0;
  for (const g of GENS) sum += genOutput(g);
  return sum * upMult("global") * doctrineGlobalMult();
}

export function clickPower(): number {
  let p = upMult("click");
  // liberty l2: manual scales with empire
  if (S.dnodes.l2) p += ips() * 0.03;
  return Math.max(1, p);
}

export function heatGain(): number {
  const rate = 0.35 + Math.log10(1 + ips()) * 0.14;
  return rate * heatMultFromUps() * doctrineHeatMult();
}

/* ---------------- cost ---------------- */
export function costFor(g: Gen, n: number): number {
  const c = S.counts[g.id];
  return (g.cost * Math.pow(GROWTH, c) * (Math.pow(GROWTH, n) - 1)) / (GROWTH - 1);
}

export function maxAffordable(g: Gen): number {
  const c = S.counts[g.id],
    b = g.cost * Math.pow(GROWTH, c);
  const n = Math.floor(Math.log((S.influence * (GROWTH - 1)) / b + 1) / Math.log(GROWTH));
  return Math.max(0, n);
}

/* ---------------- prestige ---------------- */
export function pendingDoctrine(): number {
  // cube-root style payout on lifetime influence this run
  return Math.floor(Math.pow(S.earned / 1e9, 0.5));
}

export function canReset(): boolean {
  return S.earned >= 1e9;
}
