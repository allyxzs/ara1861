import type { VoyageInput } from "./core.ts";

export const DEMO: VoyageInput = {
  "voyage": "Danube Notebook (fictional)",
  "legs": [
    {
      "from": "Passau",
      "to": "Linz",
      "distance_km": 88,
      "locks": 2,
      "lock_wait_min": 25,
      "speed_kmh": 14,
      "depart": "09:00",
      "excursion_hours": 3
    },
    {
      "from": "Linz",
      "to": "Melk",
      "distance_km": 108,
      "locks": 3,
      "lock_wait_min": 20,
      "speed_kmh": 15,
      "depart": "08:00",
      "excursion_hours": 4
    },
    {
      "from": "Melk",
      "to": "Vienna",
      "distance_km": 84,
      "locks": 2,
      "lock_wait_min": 20,
      "speed_kmh": 16,
      "depart": "13:00",
      "excursion_hours": 5
    },
    {
      "from": "Vienna",
      "to": "Bratislava",
      "distance_km": 60,
      "locks": 1,
      "lock_wait_min": 15,
      "speed_kmh": 15,
      "depart": "08:30",
      "excursion_hours": 4
    },
    {
      "from": "Bratislava",
      "to": "Budapest",
      "distance_km": 272,
      "locks": 6,
      "lock_wait_min": 18,
      "speed_kmh": 13,
      "depart": "07:00",
      "excursion_hours": 6
    }
  ]
};
