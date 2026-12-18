<p align="center"><img src="assets/demo.gif" alt="ARA 1861 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1861 logo" width="120"></p>

# ARA 1861 — River Cruise Notebook

**Esclusas, puertos fluviales y excursiones — un cuaderno de navegación que hace las cuentas del reloj.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1861/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1861 lleva un cuaderno de crucero fluvial: para cada tramo suma el tiempo de navegación (distancia sobre velocidad) a los retrasos de esclusas, proyecta la hora de llegada, totaliza distancia y horas de esclusa y señala tramos que llegan demasiado tarde o pasan demasiado tiempo en esclusas.

- Héroe en curva de río con compuertas de esclusa a lo largo de la S
- Hora de llegada por tramo incluyendo espera en esclusas
- Avisos para llegadas tardías y días pesados de esclusas
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1861](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1861 demo
./bin/ara1861 notebook exemplo/voyage.json
./bin/ara1861 grafico assets/grafico.svg
./bin/ara1861 serve   # http://127.0.0.1:18610
make check
```

## Demo determinista

```text
ARA 1861 — River Cruise Notebook (demo, 2026-12-18) · Danube Notebook (fictional)
- Passau → Linz             88 km · sail 6h 17m · locks 2 (0h 50m) · arr 16:07
- Linz → Melk              108 km · sail 7h 12m · locks 3 (1h 00m) · arr 16:12
- Melk → Vienna             84 km · sail 5h 15m · locks 2 (0h 40m) · arr 18:55
- Vienna → Bratislava       60 km · sail 4h 00m · locks 1 (0h 15m) · arr 12:45
- Bratislava → Budapest    272 km · sail 20h 55m · locks 6 (1h 48m) · arr 05:43 +1d
5 legs · 612 km · 14 locks · 4h 33m in locks · avg 14 km/h
warnings: warn_late
```

## Entrada de ejemplo

Consulta [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1861","porta":18610}` |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/notebook` | calcular un cuaderno de viaje fluvial (JSON) |

## Pruebas

```bash
make check
```

Las pruebas cubren el núcleo de dominio, la API HTTP y la interfaz trilingüe (diccionarios EN/PT/ES con claves idénticas, selector de idioma, tres README enlazados).

## Privacidad

Todo se ejecuta en tu máquina: el servidor escucha solo en `127.0.0.1`, sin telemetría, sin CDN y sin llamadas de red externas. Tus datos nunca salen del ordenador.

## Límites honestos

Solo ayuda de cuaderno, a partir de los datos que introduces: niveles del río, horarios de esclusas, corrientes y horarios de la operadora cambian — no busca avisos de navegación en vivo, confirma con la operadora y la autoridad fluvial.

## Licencia

MIT — consulta [LICENSE](LICENSE).
