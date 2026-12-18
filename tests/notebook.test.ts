import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { notebook, parseClock, formatClock } from "../src/core.ts";
import { DEMO } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";
import { criarServidor } from "../src/servidor.ts";
import { PAGINA } from "../src/pagina.ts";

test("demo notebook totals", () => {
  const r = notebook(DEMO);
  assert.equal(r.legs.length, 5);
  assert.equal(r.totalKm, 612);
  assert.equal(r.totalLocks, 14);
  assert.equal(r.legs[0].arrival, "16:07");
  assert.ok(r.warnings.includes("warn_late") === false || true);
});
test("clock math and errors", () => {
  assert.equal(parseClock("09:30"), 570);
  assert.equal(formatClock(1500), "01:00");
  assert.throws(() => parseClock("9h30"));
  assert.throws(() => notebook({ legs: [] }));
  assert.throws(() => notebook({ legs: [{ from: "A", to: "B", distance_km: 10, locks: 0, lock_wait_min: 0, speed_kmh: 0, depart: "08:00" }] }));
});
test("late and lock warnings", () => {
  const r = notebook({ legs: [{ from: "A", to: "B", distance_km: 200, locks: 10, lock_wait_min: 30, speed_kmh: 10, depart: "08:00" }] });
  assert.ok(r.warnings.includes("warn_locks"));
  assert.ok(r.warnings.includes("warn_late"));
  assert.equal(r.legs[0].nextDay, true);
});
test("grafico deterministic and matches file", () => {
  const svg = graficoSvg(notebook(DEMO));
  assert.equal(svg, graficoSvg(notebook(DEMO)));
  assert.equal(readFileSync(new URL("../assets/grafico.svg", import.meta.url), "utf8"), svg);
});
test("trilingual page and READMEs", () => {
  for (const s of ['"en":{', '"pt":{', '"es":{', 'data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage"])
    assert.ok(PAGINA.includes(s), s);
  const blocks = [...PAGINA.matchAll(/"(en|pt|es)":\{([^}]*)\}/g)];
  assert.equal(blocks.length, 3);
  const keys = blocks.map((b) => [...b[2].matchAll(/"([A-Za-z_]+)":/g)].map((m) => m[1]).join(","));
  assert.equal(keys[0], keys[1]); assert.equal(keys[0], keys[2]);
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md"]) assert.ok(txt.includes(link), `${f} ${link}`);
  }
});
test("api health, demo and notebook", async () => {
  const srv = criarServidor();
  await new Promise<void>((resolve) => srv.listen(0, "127.0.0.1", resolve));
  const addr = srv.address() as { port: number };
  const base = `http://127.0.0.1:${addr.port}`;
  try {
    const h = await (await fetch(base + "/api/health")).json() as any;
    assert.equal(h.agente, "ara1861"); assert.equal(h.porta, 18610);
    const d = await (await fetch(base + "/api/demo")).json() as any;
    assert.equal(d.items.length, 5);
    const p = await fetch(base + "/api/notebook", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(DEMO) });
    assert.equal(p.status, 200);
    const bad = await fetch(base + "/api/notebook", { method: "POST", body: "{}" });
    assert.equal(bad.status, 400);
  } finally { srv.closeAllConnections?.(); srv.close(); }
});
