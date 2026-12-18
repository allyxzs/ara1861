export interface Leg {
  from: string; to: string; distance_km: number; locks: number;
  lock_wait_min: number; speed_kmh: number; depart: string; excursion_hours?: number;
}
export interface VoyageInput { voyage?: string; legs: Leg[] }
export interface LegResult {
  name: string; distanceKm: number; sailMin: number; lockMin: number; locks: number;
  arrival: string; nextDay: boolean; excursionHours: number; tag: string;
}
export interface VoyageResult {
  voyage: string; legs: LegResult[]; totalKm: number; totalLocks: number;
  totalLockMin: number; avgSpeedKmh: number; warnings: string[];
}

export function parseClock(s: string): number {
  const m = /^(\d{1,2}):(\d{2})$/.exec(s ?? "");
  if (!m) throw new Error(`bad time "${s}" (want HH:MM)`);
  const h = Number(m[1]), min = Number(m[2]);
  if (h > 23 || min > 59) throw new Error(`bad time "${s}"`);
  return h * 60 + min;
}
export function formatClock(totalMin: number): string {
  const t = ((Math.round(totalMin) % 1440) + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}

export function notebook(input: VoyageInput): VoyageResult {
  if (!input || !Array.isArray(input.legs) || input.legs.length === 0)
    throw new Error("at least one leg is required");
  const warnings: string[] = [];
  const warn = (c: string) => { if (!warnings.includes(c)) warnings.push(c); };
  const legs: LegResult[] = input.legs.map((leg) => {
    if (!(leg.distance_km > 0)) throw new Error(`${leg.from}->${leg.to}: distance_km must be > 0`);
    if (!(leg.speed_kmh > 0)) throw new Error(`${leg.from}->${leg.to}: speed_kmh must be > 0`);
    const sailMin = Math.round((leg.distance_km / leg.speed_kmh) * 60);
    const lockMin = Math.round((leg.locks ?? 0) * (leg.lock_wait_min ?? 0));
    const depart = parseClock(leg.depart);
    const arrivalAbs = depart + sailMin + lockMin;
    const nextDay = arrivalAbs >= 1440;
    const late = nextDay || arrivalAbs % 1440 >= 22 * 60;
    if (lockMin > 180) warn("warn_locks");
    if (late) warn("warn_late");
    if (leg.speed_kmh < 8) warn("warn_slow");
    const tag = late ? "tag_late" : lockMin > 90 ? "tag_locks" : "tag_easy";
    return {
      name: `${leg.from} → ${leg.to}`, distanceKm: leg.distance_km, sailMin, lockMin,
      locks: leg.locks ?? 0, arrival: formatClock(arrivalAbs), nextDay,
      excursionHours: leg.excursion_hours ?? 0, tag,
    };
  });
  const totalKm = legs.reduce((s, l) => s + l.distanceKm, 0);
  const totalSailMin = legs.reduce((s, l) => s + l.sailMin, 0);
  return {
    voyage: input.voyage ?? "River voyage", legs, totalKm,
    totalLocks: legs.reduce((s, l) => s + l.locks, 0),
    totalLockMin: legs.reduce((s, l) => s + l.lockMin, 0),
    avgSpeedKmh: Math.round((totalKm / (totalSailMin / 60)) * 10) / 10,
    warnings,
  };
}
export const hm = (min: number): string => `${Math.floor(min / 60)}h ${String(Math.round(min % 60)).padStart(2, "0")}m`;
