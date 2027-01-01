# PRODUCT.md — Dice Twice

## Público
- O próprio autor, explorando a linguagem Blood. Desktop (macOS) e navegador de desktop. Simplicidade acima de polimento.

## Problema → Valor
- Jogo de dados estilo tycoon: rolar é grátis, o resultado é a recompensa.

## Regras
- Pagamento: cada grupo de faces iguais paga `face × quantidade² × 10`.
- Começa com 1 dado, sem lançador; até 3 dados. Espera de 0,5 s entre rolagens manuais.
- Melhorias: lançador; velocidade (7, 5, 3, 2, 1 s); dado extra; viciar (vale para todos);
  "N paga mais" (uma por face, +25% por nível, 5 níveis).

## Fases
1. Um dado e moedas. (feito)
2. Loja: lançador e velocidade. (feito)
3. Dados extras. (feito)
4. Viciar e bônus por face. (feito)
5. Salvar progresso. (feito)
6. Versão web no GitHub Pages: rolar, loja e lançador. (feito)
7. Web: salvar no navegador. (feito)
8. Web: som (feito) e acabamento.

## Tom de voz
- Direto, em português. Sem hype, sem jargão de cassino.

## Ação principal
| Tela | Objetivo | CTA |
|------|----------|-----|
| Mesa | Rolar os dados | "Rolar" (ou espaço) |

## Referências
1. Balatro: resultado grande, feedback forte a cada jogada.
2. Cookie Clicker: um botão central; loja ao lado quando existir.

## Restrições
- Stack: Blood `pkg/ui`. Contraste WCAG AA. Sem redes, sem dinheiro real.
