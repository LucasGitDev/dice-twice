# DESIGN.md — Dice Twice

Mesa de feltro: escura, tátil, sem neon de cassino. Os valores abaixo vivem em `screen/tokens.blood`.

## Cor (sRGB)
| Token | Valor | Uso |
|---|---|---|
| felt | #12352A | fundo |
| felt-deep | #0C251D | painel da loja |
| felt-raised | #1C4939 | trilho da barra; linha da loja no hover |
| ivory | #F2EBDD | face do dado |
| ink | #17211D | pips e texto sobre claro |
| text | #EDF3EF | texto sobre feltro |
| text-muted | #A9C2B5 | texto secundário |
| brass | #E0AE45 | saldo, botão, destaque (único acento) |
| brass-hover | #EDC066 | hover |
| brass-press | #C7942F | pressionado / foco |
| danger | #F2A08C | erro de sorteio |

## Tipografia
- Display: Rockwell Bold (saldo, ganho).
- Texto: Avenir Next Demi Bold.
- Escala: 14 · 16 · 20 · 31 · 61.

## Espaço e raio
- Base 4: 8 12 16 24 32. Raio: 4 (barra), 12 (botão), 24 (dado).

## Relógio
16 ms só enquanto a animação roda; parado e com lançador, tiques de 100 ms. Cada tique
credita exatamente o seu intervalo, no jogo e na animação.

## Elevação e estados
- Sombra do dado: blur 24, dy 8, alpha 0.35. Dado vazio: opacidade 0.35.
- Botão durante a espera entre rolagens: opacidade 0.6.
- Foco e pressionado no botão: fundo brass-press, anel de 2pt em `text`.
- Loja: linha disponível tem borda brass de 2pt e preço em brass; hover troca o fundo por
  felt-raised; pressionada ou com foco de teclado, anel de 2pt em `text`. Linha indisponível
  (cara, trancada ou no máximo) fica em `text-muted`, sem resposta ao clique.

## Motion
Cada trecho dura menos de 300 ms, sempre desacelerando.
- 0–280 ms: dados são arremessados (salto de 40pt), crescem 15% e trocam de face.
- 280–480 ms: dados assentam; o ganho sobe 24pt até o lugar e o saldo conta até o novo valor.
- Especial (iguais, ou 6 sozinho): borda brass de 4pt, salto de 1.16 e o feltro clareia (280–560 ms):
  mistura de felt com 22% de brass, voltando a felt.

## Som
Sintetizado em `screen/fx/sound.blood` (desktop e web): madeira batendo enquanto rola, baque ao parar;
6 sozinho soma um sino; iguais somam dois; dois ou mais 6 somam a caixa registradora. Tecla M silencia.
Compra: dois tinidos curtos (`Cue.Buy`).
