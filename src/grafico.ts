import type { VoyageResult } from "./core.ts";

export function graficoSvg(r: VoyageResult): string {
  const rows = r.legs.map((l) => ({ label: l.name, v: l.sailMin + l.lockMin }));
  const max = Math.max(1, ...rows.map((x) => x.v));
  const h = 70 + rows.length * 44;
  const out = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" font-family="sans-serif">`,
    `<rect width="760" height="${h}" fill="#0a1120"/>`,
    `<text x="28" y="38" fill="#e8eefc" font-size="21" font-weight="bold">ARA 1861 — minutes per leg (sailing + locks)</text>`,
  ];
  rows.forEach((row, i) => {
    const y = 62 + i * 44, bw = Math.floor((430 * row.v) / max);
    out.push(`<text x="28" y="${y + 17}" fill="#a9b8d8" font-size="14">${row.label}</text>`);
    out.push(`<rect x="230" y="${y}" width="${bw}" height="22" rx="7" fill="#2dd4bf"/>`);
    out.push(`<text x="${242 + bw}" y="${y + 17}" fill="#e8eefc" font-size="14" font-weight="bold">${row.v} min</text>`);
  });
  out.push("</svg>");
  return out.join("\n") + "\n";
}
