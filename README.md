# Dice Twice

Jogo de dados estilo tycoon, feito para explorar a linguagem [Blood](https://github.com/anomalyco/blood).

**[Jogar no navegador](https://lucasgitdev.github.io/dice-twice/)** (melhor no desktop)

![Mesa com três dados à esquerda e a loja de melhorias à direita](docs/screenshot.png)

## Como se joga

Role os dados (botão ou **Espaço**). Rolar é grátis: o resultado é a recompensa.
Cada grupo de faces iguais paga `face × quantidade² × 10` moedas.

Com as moedas, a loja vende:

- **Lançador:** rola sozinho. A melhoria de velocidade encurta o intervalo.
- **Dado extra:** até três dados.
- **Dado viciado:** faces altas saem mais.
- **"N paga mais":** uma melhoria para cada face.

**M** silencia. O progresso é salvo sozinho.

## Organização

| Pasta | Conteúdo |
|-------|----------|
| `dice/` | Regras do jogo, sem tela. O estado só muda por `Game.apply`. |
| `screen/` | Telas, animações e sons, comuns ao desktop e à web. |
| `gui/` | Janela nativa (macOS) e save em arquivo. |
| `web/` | Versão WebAssembly: relógio, sorte e ponte com o navegador. |
| `docs/` | Site publicado pelo GitHub Pages. |

## Rodando

Feito com Blood 0.0.30.

```sh
blood run gui.main   # janela nativa (macOS)
blood test
```

Para gerar a versão web (precisa de `wasm-ld`):

```sh
web/build.sh
python3 -m http.server --directory docs
```

Os arquivos JavaScript em `docs/` vêm do Blood ([licença](docs/LICENSE-blood)), com pequenos ajustes.
`docs/bridge.js` é deste projeto.
