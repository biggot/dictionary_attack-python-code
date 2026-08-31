import {
  S,
  GENS,
  UPGRADES,
  DOCTRINE,
  HEADLINES,
  amountFor,
  setBuyAmt,
  buyGen,
  buyUp,
  buyNode,
  doReset,
  tap,
  bury,
  upUnlocked,
  type Gen,
  type Upgrade,
} from "./state";
import {
  fmt,
  ips,
  genOutput,
  clickPower,
  costFor,
  maxAffordable,
  canReset,
  pendingDoctrine,
} from "./engine";

const $ = (s: string) => document.querySelector(s) as HTMLElement;

let BUYAMT = "1";

/* ---------------- toasts ---------------- */
export function toast(msg: string, cls = "", big = false): void {
  const t = document.createElement("div");
  t.className = "toast " + (cls || "") + (big ? " bad" : "");
  t.innerHTML = msg;
  $("#toasts").appendChild(t);
  setTimeout(
    () => {
      t.style.transition = "opacity .4s";
      t.style.opacity = "0";
      setTimeout(() => t.remove(), 400);
    },
    big ? 4200 : 2600,
  );
}

export function newHeadline(): void {
  $("#wiretext").textContent = HEADLINES[Math.floor(Math.random() * HEADLINES.length)];
}

/* ---------------- lean stamp ---------------- */
export function updateLeanStamp(): void {
  let o = 0,
    l = 0;
  for (const n of DOCTRINE.order) if (S.dnodes[n.id]) o++;
  for (const n of DOCTRINE.liberty) if (S.dnodes[n.id]) l++;
  const el = $("#leanstamp");
  let txt = "UNALIGNED",
    col = getComputedStyle(document.documentElement).getPropertyValue("--stamp");
  if (o > l) {
    txt = "FASCIST · CONTROLLED";
  } else if (l > o) {
    txt = "SOCIALIST · FREE";
    col = getComputedStyle(document.documentElement).getPropertyValue("--ok");
  } else if (o > 0) {
    txt = "COMPROMISED";
  }
  el.textContent = txt;
  el.style.color = col;
  el.style.borderColor = col;
}

/* ---------------- render ---------------- */
export function renderTop(): void {
  $("#influence").textContent = fmt(S.influence);
  $("#ips").textContent = fmt(ips());
  $("#clickinfo").textContent = "+" + fmt(clickPower()) + " / string";
  const h = Math.min(100, S.heat);
  $("#heatbar").style.width = h + "%";
  $("#heatpct").textContent = Math.floor(h) + "%";
  $("#dpts").textContent = fmt(S.doctrine);
  $("#tapsub").textContent = "+" + fmt(clickPower()) + " influence";
  const rs = $("#resetsub");
  if (canReset())
    rs.textContent = "Cash out for +" + fmt(Math.max(1, pendingDoctrine())) + " Doctrine";
  else rs.textContent = "Requires 1.00e9 influence (" + fmt(S.earned) + " so far)";
  ($("#reset") as HTMLButtonElement).disabled = !canReset();
}

export function renderGens(): void {
  const list = $("#genlist");
  let html = "";
  GENS.forEach((g, i) => {
    const owned = S.counts[g.id] > 0;
    const revealed = i === 0 || S.counts[GENS[i - 1].id] > 0 || owned;
    const n = amountFor(g),
      cost =
        BUYAMT === "max"
          ? maxAffordable(g) < 1
            ? costFor(g, 1)
            : costFor(g, maxAffordable(g))
          : costFor(g, n);
    const nShow = BUYAMT === "max" ? Math.max(1, maxAffordable(g)) : n;
    const afford = S.influence >= cost && (BUYAMT !== "max" || maxAffordable(g) >= 1);
    if (!revealed) {
      html += `<div class="card locked"><div class="cbody"><div>
        <div class="cname"><span class="redact" style="width:${90 + i * 6}px"></span></div>
        <div class="cdesc"><span class="redact" style="width:60%"></span></div></div>
        <div class="buy" style="opacity:.5">CLASSIFIED</div></div></div>`;
      return;
    }
    html += `<div class="card ${g.alien ? "alien" : ""}"><div class="cbody">
      <div style="flex:1">
        <div class="cname">${g.name}<span class="cnt mono">${S.counts[g.id]}</span></div>
        <div class="cdesc">${g.desc}</div>
        <div class="cprod mono">${owned ? fmt(genOutput(g)) + " /sec · " : ""}${g.alien ? "⚠ alien asset" : ""}</div>
      </div>
      <button class="buy" data-buy="${g.id}" ${afford ? "" : "disabled"}>
        ${fmt(cost)}<small>BUY ×${nShow}</small>
      </button></div></div>`;
  });
  list.innerHTML = html;
  list.querySelectorAll("[data-buy]").forEach((b) => {
    (b as HTMLElement).onclick = () => {
      const g = GENS.find((x) => x.id === (b as HTMLElement).dataset.buy) as Gen;
      const r = buyGen(g);
      if (r.alienUnsealed) toast("Hangar 4 unsealed. It hums. You sign for it anyway.", "", true);
      renderGens();
      renderUps();
    };
  });
}

export function renderUps(): void {
  const list = $("#uplist");
  const avail = UPGRADES.filter((u) => !S.ups[u.id] && upUnlocked(u));
  if (!avail.length) {
    list.innerHTML = `<div class="empty">No operations cleared for action yet.<br>Grow your assets to unlock them.</div>`;
    return;
  }
  list.innerHTML = avail
    .map((u) => {
      const afford = S.influence >= u.cost;
      return `<div class="card"><div class="cbody">
      <div style="flex:1"><div class="cname">${u.name}</div><div class="cdesc">${u.desc}</div></div>
      <button class="buy" data-up="${u.id}" ${afford ? "" : "disabled"}>${fmt(u.cost)}<small>AUTHORIZE</small></button>
      </div></div>`;
    })
    .join("");
  list.querySelectorAll("[data-up]").forEach((b) => {
    (b as HTMLElement).onclick = () => {
      const u = UPGRADES.find((x) => x.id === (b as HTMLElement).dataset.up) as Upgrade;
      if (buyUp(u)) {
        toast("Operation authorized: <b>" + u.name + "</b>");
        renderUps();
        renderGens();
      }
    };
  });
}

export function renderDoctrine(): void {
  (["order", "liberty"] as const).forEach((t) => {
    $("#tree-" + t).innerHTML = DOCTRINE[t]
      .map((n) => {
        const bought = !!S.dnodes[n.id],
          afford = S.doctrine >= n.cost;
        return `<div class="node ${t} ${bought ? "bought" : ""}">
        <div class="nname">${n.name}</div><div class="ndesc">${n.desc}</div>
        <button class="nbuy" data-node="${t}:${n.id}" ${bought || afford ? "" : "disabled"}>${bought ? "ACTIVE" : fmt(n.cost) + " Doctrine"}</button>
      </div>`;
      })
      .join("");
  });
  document.querySelectorAll("[data-node]").forEach((b) => {
    (b as HTMLElement).onclick = () => {
      const [t, id] = (b as HTMLElement).dataset.node!.split(":");
      const node = DOCTRINE[t as "order" | "liberty"].find((x) => x.id === id)!;
      if (buyNode(t, node)) {
        updateLeanStamp();
        renderDoctrine();
      }
    };
  });
}

export function renderAll(): void {
  renderTop();
  renderGens();
  renderUps();
  renderDoctrine();
}

/* ---------------- inputs ---------------- */
export function bindUI(): void {
  $("#tap").onclick = () => {
    tap();
  };
  $("#bury").onclick = () => {
    const r = bury();
    if (!r.ok) {
      toast("Not enough influence to bury it. The story runs.", "bad");
      return;
    }
    toast("Story buried. Cost: <b>" + fmt(r.cost) + "</b> influence.");
  };
  $("#reset").onclick = () => {
    if (canReset() && confirm("Stage the reset? You lose everything except Doctrine.")) {
      const gain = doReset();
      if (gain !== null) {
        toast(
          "The old order falls. <b>+" + fmt(gain) + " Doctrine.</b> Again, from the shadows.",
          "",
          true,
        );
        updateLeanStamp();
        renderAll();
      }
    }
  };

  document.querySelectorAll(".tab").forEach((t) => {
    (t as HTMLElement).onclick = () => {
      document.querySelectorAll(".tab").forEach((x) => x.classList.remove("on"));
      (t as HTMLElement).classList.add("on");
      ["assets", "upgrades", "doctrine"].forEach(
        (v) => ($("#view-" + v).style.display = v === (t as HTMLElement).dataset.tab ? "" : "none"),
      );
    };
  });
  document.querySelectorAll(".buysel button").forEach((b) => {
    (b as HTMLElement).onclick = () => {
      document.querySelectorAll(".buysel button").forEach((x) => x.classList.remove("on"));
      (b as HTMLElement).classList.add("on");
      BUYAMT = (b as HTMLElement).dataset.amt!;
      setBuyAmt(BUYAMT);
      renderGens();
    };
  });
}
