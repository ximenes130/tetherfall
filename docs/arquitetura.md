# Arquitetura

## Visão geral

- `index.html` tem as telas em HTML (menu, hangar, configurações, resumo, briefing), carrega os estilos de `css/` e os scripts de `js/`.
- Canvas 2D em tela cheia para o jogo. Three.js (r128, `vendor/`) é usado offscreen: naves e Doca 7 são renderizadas em WebGL e coladas no canvas 2D. O Hangar tem um segundo renderizador (`HG3`).
- Sem dependências de runtime além do Three.js e das fontes. Sem build.

## Arquivos e ordem de carga

Os arquivos de `js/` são scripts clássicos, sem `import`/`export`. As declarações de topo dividem o escopo global, então qualquer função enxerga os nomes dos outros arquivos quando é chamada. A ordem dos `<script>` no `index.html` é a ordem de execução, e ela só importa para o código que roda **durante a carga** (tabelas, ouvintes de eventos, `main.js`).

Camadas, na ordem de carga:

| Pasta | Papel |
|---|---|
| `nucleo/`, `dados/` | configuração, tabelas (módulos, naves), meta-progressão |
| `jogo/` | estado da partida, física, cabo, armas, piratas, entrada, `step` |
| `telas/` | telas em HTML: fluxo, loja, resumo, árvore, configurações, hangar, anúncios |
| `render/`, `hud/` | desenho no canvas 2D e HUD |
| `gen/`, `visual/`, `tres/` | gerador de naves, setor, Three.js (naves, hangar, estação) |
| `contratos/` | cláusulas, quadro, execução e recompensa |
| `cenario/` | biomas, céu, astros, estruturas, ambiente |
| `main.js` | laço `frame`, `window.TF` e início do jogo |

Ouvintes de eventos ficam em funções `init*()` de cada tela, chamadas por `main.js`; durante a carga só rodam declarações e preparo de dados. Todo acesso ao `localStorage` passa por `ldJ`/`svJ` (`js/nucleo/persistencia.js`).

Cada arquivo de `js/` abre com uma linha de propósito e `// Expõe:` com seus nomes de topo, conferida pelo `npm run check`. `step()` e `render()` são sequências de etapas nomeadas (`stepShip`, `drawField` etc.), cada uma recebendo só o que usa.

O mapa arquivo por arquivo está no `CLAUDE.md`. `npm run check` confere a sintaxe de cada arquivo, acusa arquivo de `js/` que o `index.html` não carrega e nome global declarado em dois arquivos (`scripts/check-globals.mjs`).

No deploy, `scripts/build-site.sh` acrescenta `?v=<commit>` aos endereços de `js/` e `css/`, para o cache do GitHub Pages não misturar arquivos de versões diferentes.

## Estado

| Objeto | O que guarda | Persistência |
|---|---|---|
| `S` | configurações: `S.f` (flags), `S.r` (parâmetros), duração do contrato | `localStorage[KP+'tf_s']` |
| `M` | meta-progressão: reputação, sucata, naves (`M.s[id]`: nível, árvore, semente, pintura), pinturas, quadro (`M.board`), recordes, melhor PR | `localStorage[KP+'tf_meta']` |
| `T` | telemetria de anúncios e contratos (exportável em CSV) | `localStorage[KP+'tf_ads']` |
| `G` | partida em andamento: nave, corpos, piratas, cabo, cota, créditos, contrato (`G.cl`), setor (`G.sec`) | só memória |
| `C` | constantes do mundo: tamanho (5200x3600), doca, zonas | |

## Ciclo de um contrato

1. Hangar: `board()` gera ou lê o quadro; `paintBoard()` desenha as ofertas.
2. "Iniciar contrato": `newContract()` cria `G`; `clStart()` aplica a oferta (setor, cota, cláusulas, frota, adiantamento, cobrador).
3. `newTurn()` → `clPre()` → `genSector()` cria os asteroides; o briefing (`briefShow`) apresenta o setor.
4. Loop: `step(dt)` simula (física, cabo, piratas, `stepClauses`), `render()` desenha.
5. Fim (`endRun`): nota, `clEnd` (telemetria, novo quadro), `clReward` (bônus de PR e porte, recordes), resumo.

## Configurações

- `FLAGS`: lista `[chave, rótulo, grupo]`; padrões em `DEF_F`. Grupos com título em `FGH`.
- `PARS`: lista `[chave, rótulo, mín, máx, passo, flag, grupo]`; padrões em `DEF_R`.
- A tela de configurações é gerada a partir dessas listas.

## Procedural

- `GEN.mkRng(semente)`: gerador determinístico (xmur3 + mulberry32). Funções: `r()`, `r.f(a,b)`, `r.i(a,b)`, `r.p(lista)`, `r.c(prob)`.
- `mkSector(seed)`: nome, cliente, facção pirata, paleta de rocha e `vis` (cenário). Determinístico.
- Ofertas: `mkOffer(seed, alvo, opções)` escolhe cláusulas, condições e porte com sufixos próprios (`|cl`, `|porte`).

## Ganchos de teste (`window.TF`)

`drawShip, R3, GEN, CL, mkSector, BIO, postcard, SCN, astroSet, drawAstroSet, offerQuota, board, QT`, getters para `G`, `M`, `S`, `SL`, e funções como `spawnWave`, `endRun`, `openHangar`. Use nos testes e na depuração pelo console.

## Ambientes

`env.js` define `window.TF_ENV = {name, prefix, version, commit}` antes do jogo. `KP` (prefixo) separa os saves de produção, homologação e dev no mesmo domínio. `badge.js` mostra o selo fora de produção.
