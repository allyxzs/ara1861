import { createServer, type Server } from "node:http";
import { notebook, hm, type VoyageInput, type VoyageResult } from "./core.ts";
import { DEMO } from "./demo.ts";
import { PAGINA } from "./pagina.ts";

export const PORTA = 18610;

export function toPayload(input: VoyageInput, r: VoyageResult) {
  return {
    summary: [
      { k: "legs", v: String(r.legs.length) },
      { k: "distance", v: `${r.totalKm} km` },
      { k: "locksTotal", v: String(r.totalLocks) },
      { k: "lockTime", v: hm(r.totalLockMin) },
      { k: "avgSpeed", v: `${r.avgSpeedKmh} km/h` },
    ],
    items: r.legs.map((l) => ({
      name: l.name, tag: l.tag,
      metrics: [
        { k: "route", v: `${l.distanceKm} km` },
        { k: "sailing", v: hm(l.sailMin) },
        { k: "lockWait", v: `${l.locks} · ${hm(l.lockMin)}` },
        { k: "arrival", v: l.arrival + (l.nextDay ? " +1d" : "") },
        { k: "excursion", v: `${l.excursionHours} h` },
      ],
    })),
    warnings: r.warnings, input,
  };
}

export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    if (url === "/") { res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); res.end(PAGINA); return; }
    if (url === "/api/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, agente: "ara1861", porta: PORTA })); return;
    }
    if (url === "/api/demo") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(toPayload(DEMO, notebook(DEMO)))); return;
    }
    if (url === "/api/notebook" && req.method === "POST") {
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try {
          const input = JSON.parse(body) as VoyageInput;
          const payload = JSON.stringify(toPayload(input, notebook(input)));
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(payload);
        } catch (e) { res.writeHead(400, { "Content-Type": "text/plain" }); res.end((e as Error).message); }
      });
      return;
    }
    res.writeHead(404); res.end("not found");
  });
}

export function serve(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () =>
    console.log(`ARA 1861 River Cruise Notebook at http://127.0.0.1:${PORTA}`));
}
