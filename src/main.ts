import "./style.css";
import { S, EXPOSURE } from "./state";
import { ips, heatGain, doctrineHeatMult, fmt } from "./engine";
import {
  renderTop,
  renderGens,
  renderUps,
  renderAll,
  updateLeanStamp,
  toast,
  newHeadline,
  bindUI,
} from "./ui";

/* ---------------- wire ---------------- */
setInterval(newHeadline, 9000);
newHeadline();

/* ---------------- loop ---------------- */
let last = performance.now();
function loop(now: number): void {
  const dt = Math.min(0.25, (now - last) / 1000);
  last = now;
  const gain = ips() * dt;
  S.influence += gain;
  S.earned += gain;
  S.heat = Math.min(100, S.heat + heatGain() * dt);
  if (S.heat >= 100) {
    const loss = S.influence * (0.14 * doctrineHeatMult()); // order doctrine softens the blow
    S.influence = Math.max(0, S.influence - loss);
    S.heat = 52;
    const msg = EXPOSURE[Math.floor(Math.random() * EXPOSURE.length)].replace("{P}", fmt(loss));
    toast(msg, "", true);
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
setInterval(renderTop, 100);
setInterval(() => {
  renderGens();
  renderUps();
}, 700);

/* ---------------- boot ---------------- */
const caseno = document.querySelector("#caseno");
if (caseno) caseno.textContent = String(1947 + Math.floor(Math.random() * 53));
bindUI();
updateLeanStamp();
renderAll();
