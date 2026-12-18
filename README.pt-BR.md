<p align="center"><img src="assets/demo.gif" alt="ARA 1861 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1861 logo" width="120"></p>

# ARA 1861 — River Cruise Notebook

**Eclusas, portos fluviais e excursões — um caderno de navegação que faz as contas do relógio.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1861/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1861 mantém um caderno de cruzeiro fluvial: para cada trecho soma o tempo de navegação (distância sobre velocidade) aos atrasos de eclusas, projeta o relógio de chegada, totaliza distância e horas de eclusa e sinaliza trechos que chegam tarde demais ou passam tempo demais em eclusas.

- Herói em curva de rio com comportas de eclusa ao longo do S
- Relógio de chegada por trecho incluindo espera em eclusas
- Avisos para chegadas tardias e dias pesados de eclusas
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 1861](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1861 demo
./bin/ara1861 notebook exemplo/voyage.json
./bin/ara1861 grafico assets/grafico.svg
./bin/ara1861 serve   # http://127.0.0.1:18610
make check
```

## Demo determinística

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

## Entrada de exemplo

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1861","porta":18610}` |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/notebook` | calcular um caderno de viagem fluvial (JSON) |

## Testes

```bash
make check
```

Os testes cobrem o núcleo de domínio, a API HTTP e a interface trilíngue (dicionários EN/PT/ES com chaves idênticas, seletor de idioma, três READMEs linkados).

## Privacidade

Tudo roda na sua máquina: o servidor escuta só em `127.0.0.1`, sem telemetria, sem CDN e sem chamadas de rede externas. Suas entradas nunca saem do computador.

## Limites honestos

Apenas ajuda de caderno, a partir dos dados que você digita: níveis do rio, horários de eclusas, correntes e tabelas da operadora mudam — não busca avisos de navegação ao vivo, confirme com a operadora e a autoridade hidroviária.

## Licença

MIT — veja [LICENSE](LICENSE).
