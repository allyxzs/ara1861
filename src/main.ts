import { readFileSync } from "node:fs";
import { notebook, hm, type VoyageInput, type VoyageResult } from "./core.ts";
import { DEMO } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

export function printResult(r: VoyageResult): void {
  console.log(`ARA 1861 — River Cruise Notebook (demo, 2026-12-18) · ${r.voyage}`);
  for (const l of r.legs)
    console.log(`- ${l.name.padEnd(24)} ${String(l.distanceKm).padStart(3)} km · sail ${hm(l.sailMin)} · locks ${l.locks} (${hm(l.lockMin)}) · arr ${l.arrival}${l.nextDay ? " +1d" : ""}`);
  console.log(`${r.legs.length} legs · ${r.totalKm} km · ${r.totalLocks} locks · ${hm(r.totalLockMin)} in locks · avg ${r.avgSpeedKmh} km/h`);
  if (r.warnings.length) console.log("warnings:", r.warnings.join(", "));
}

const cmd = process.argv[2] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1861 1.0.0");
  else if (cmd === "demo") printResult(notebook(DEMO));
  else if (cmd === "notebook") {
    const file = process.argv[3];
    if (!file) { console.error("usage: ara1861 notebook exemplo/voyage.json"); process.exit(2); }
    printResult(notebook(JSON.parse(readFileSync(file, "utf8")) as VoyageInput));
  } else if (cmd === "grafico") process.stdout.write(graficoSvg(notebook(DEMO)));
  else if (cmd === "serve") serve();
  else { console.error("commands: demo | notebook <file.json> | grafico | serve | --version"); process.exit(2); }
} catch (e) { console.error("error:", (e as Error).message); process.exit(1); }
