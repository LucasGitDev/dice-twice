# DESIGN.md — Dice Twice

Mesa de feltro: escura, tátil, sem neon de cassino. Os valores abaixo vivem em `gui/tokens.blood`.

## Cor (sRGB)
| Token | Valor | Uso |
|---|---|---|
| felt | #12352A | fundo |
| felt-raised | #1C4939 | trilho da barra |
| ivory | #F2EBDD | face do dado |
| ink | #17211D | pips e texto sobre claro |
| text | #EDF3EF | texto sobre feltro |
| text-muted | #A9C2B5 | texto secundário |
| brass | #E0AE45 | total, botão, progresso (único acento) |
| brass-hover | #EDC066 | hover |
| brass-press | #C7942F | pressionado / foco |
| danger | #F2A08C | erro de sorteio |

## Tipografia
- Display: Rockwell Bold (título, total).
- Texto: Avenir Next Demi Bold.
- Escala: 14 · 16 · 20 · 31 · 61.

## Espaço e raio
- Base 4: 8 12 16 24 32. Raio: 4 (barra), 12 (botão), 24 (dado).

## Elevação e estados
- Sombra do dado: blur 24, dy 8, alpha 0.35. Dado vazio: opacidade 0.35.
- Foco e pressionado no botão: fundo brass-press, anel de 2pt em `text`.

## Motion
Cada trecho dura menos de 300 ms, sempre desacelerando.
- 0–280 ms: dados são arremessados (salto de 56pt), crescem 15% e trocam de face.
- 280–480 ms: dados assentam; o total salta de 1.25 para 1.
- Par: borda brass de 4pt, salto de 1.16 e o feltro clareia (280–560 ms):
  mistura de felt com 22% de brass, voltando a felt.

## Som
Sintetizado em `gui/sound.blood`: madeira batendo enquanto rola, baque ao parar;
par soma dois sinos; duplo seis soma a caixa registradora. Tecla M silencia.
