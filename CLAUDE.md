# Tetherfall: contexto para o Claude Code

Roguelike mobile de mineração espacial, em paisagem. O jogador pilota uma nave, reboca asteroides com um cabo até a doca, cumpre a cota de créditos do contrato e evolui naves e módulos no Hangar. Este repositório é a **prova de conceito das mecânicas**: o objetivo é testar ideias rápido, medir e decidir o que fica.

Dono do projeto: Luiz. Toda comunicação em **português do Brasil**, prosa enxuta e direta, sem travessão (—) e sem frases de enchimento. Isso vale para textos do jogo, commits, PRs e docs.

## Como rodar

```bash
python3 -m http.server 8080        # ou scripts/serve.sh; abra http://localhost:8080/
npm ci && npx playwright install chromium
npm run check                      # sintaxe do script embutido
npm test                           # Playwright, perfis mobile (844x390) e desktop (1280x720)
CHROME_PATH=/usr/bin/google-chrome npm test   # usa um Chrome já instalado
npm run build:site                 # gera _site/ como o deploy faria
```

Não há build: o `index.html` carrega os estilos de `css/` e os arquivos de `js/` por `<script>`, em ordem. Abrir o arquivo direto (`file://`) funciona, mas o Three.js local só carrega via servidor; sem ele, o jogo tenta o CDN.

## Ambientes e fluxo

| Branch | Ambiente | Endereço | Prefixo do save |
|---|---|---|---|
| `main` | produção | `https://<usuário>.github.io/tetherfall/` | (nenhum) |
| `develop` | homologação | `https://<usuário>.github.io/tetherfall/hml/` | `hml_` |
| local | dev | `http://localhost:8080/` | `dev_` |

- Trabalhe em `develop` (ou em branches a partir dela). Push em `develop` publica a homologação.
- Produção: PR de `develop` para `main`. Ao publicar uma versão, crie tag `vX.Y.Z` e registre no `CHANGELOG.md`.
- O workflow `.github/workflows/pages.yml` roda sintaxe e testes; se falhar, não publica. A publicação sempre monta as duas branches juntas (`scripts/build-site.sh`).
- `env.js` define `window.TF_ENV` (nome, prefixo do save, versão, commit). O deploy sobrescreve o arquivo. O `index.html` usa `KP` (prefixo) nas chaves `tf_meta`, `tf_s` e `tf_ads` do `localStorage`.
- `badge.js` mostra o selo de ambiente fora de produção, com botão para apagar o save daquele ambiente.
- PWA: `manifest.webmanifest`, `sw.js` (rede primeiro, cache como reserva offline) e `icons/` (fonte em `icons/icone.svg`). O registro e o botão Instalar ficam em `js/telas/tela-cheia.js`; `build-site.sh` copia os arquivos e renomeia o app fora de produção.

## Arquitetura

`index.html` tem só o HTML das telas e carrega 5 arquivos de `css/` e 48 de `js/`, um assunto por arquivo. São **scripts clássicos** (sem `import`): as declarações de topo de todos os arquivos dividem o escopo global, e a ordem dos `<script>` no `index.html` é a ordem de execução. Three.js r128 fica em `vendor/`. Fontes do Google Fonts (Chakra Petch, Pixelify Sans).

Onde está cada coisa (ordem de carga):

| Arquivo | Conteúdo |
|---|---|
| `js/nucleo/util.js` | `rnd`, `shRnd`, `fmt`, cores (`rgbOf`, `shc`), `cl01`, `sst` |
| `js/nucleo/persistencia.js` | `KP` e `ldJ`/`svJ`: único acesso ao `localStorage` |
| `js/nucleo/config.js` | `$`, canvas, `C`, `MATS`, flags e parâmetros (`DEF_F`, `DEF_R`, `S`, `FLAGS`, `PARS`) |
| `js/dados/modulos.js` | módulos (`MODS`, `PU`, `XIC`), raridade (`RAR`), evoluções (`EVO`) |
| `js/dados/naves.js` | árvores de módulos (`TREE_*`), as 6 naves (`SHIPS`) |
| `js/nucleo/meta.js` | meta-progressão `M` e `saveM`, custos de nível |
| `js/render/nave2d.js` | nave em 2D (`SHP`, `drawShip`) |
| `js/jogo/auxiliares.js` | efeitos de módulo (`magR`, `nanoCap`), níveis (`lvl`, `tLv`), `modsSummary`, `taxOf` |
| `js/hud/icones.js` | ícones SVG (`svgIc`, `ICIMG`) |
| `js/jogo/geometria.js` | polígonos, corpos (`mkBody`), materiais (`pickMat`, `value`) |
| `js/jogo/estado.js` | `G`, `mode`, `newContract`, `newTurn`, `genSector` |
| `js/jogo/efeitos.js` | som, vibração, `toast`, partículas |
| `js/jogo/reboque.js` | cabo e doca: `hook`, `release`, `crack`, `hurt`, `deliver`, `anchor` |
| `js/jogo/armas.js` | tiro, feixe, pulso, investida, mísseis, `shatter` |
| `js/jogo/piratas.js` | tipos (`PT`), ondas (`spawnWave`), `hitPirate`, destroços, `boom` |
| `js/jogo/sorte.js` | efeitos de sorte, contêineres (`openBox`) |
| `js/jogo/socorro.js` | morte, reboque pago, reparo |
| `js/jogo/entrada.js` | toque, teclado e mouse (`inp`, `readInput`, mira assistida) |
| `js/jogo/simulacao.js` | `step(dt)` em etapas: `stepShip`, `stepBodies`, `stepContact`, `stepDock`, `stepShots`, `stepPirates`, `stepEnemyFire`, `stepMeteors`; `fx` |
| `js/telas/fluxo.js` | `show`, `setMode`, loja da doca, botões de navegação |
| `js/telas/resumo.js` | notas, `endRun`, resumo |
| `js/telas/arvore.js` | árvore de módulos |
| `js/telas/config.js` | ajuda e tela de configurações |
| `js/telas/hangar.js` | `openHangar`, `paintHangar` |
| `js/telas/anuncios.js` | anúncios simulados, telemetria (`T`), sessão, CSV |
| `js/telas/tela-cheia.js` | rotação, tela cheia |
| `js/render/desenho.js` | estrelas, radar, tela de abertura |
| `js/gen/estaleiro.js` | gerador procedural de naves (`GEN.generate`, `GEN.mkRng`, facções `GEN.FAC`) |
| `js/visual/setor.js` | pinturas (`LIV`), `shipSpec`, `pirSpec`, `mkSector`, briefing |
| `js/render/rochas.js` | asteroides facetados, doca, nebulosa |
| `js/tres/r3.js` | `R3`: naves 3D renderizadas offscreen e coladas no canvas 2D |
| `js/tres/hangar3d.js` | `HG3`: plataforma, cidade e outdoors do Hangar |
| `js/tres/estacao.js` | Doca 7 em 3D (`stationBuild`, `drawHangarSt`), prévia da árvore |
| `js/render/meteoros.js` | fogo dos meteoros |
| `js/hud/cartao.js` | `hudCard`, arcos de casco e combustível |
| `js/hud/avisos.js` | `feedP`, `band`, `btnNo` |
| `js/hud/tutorial.js` | dicas de controle, `dockBtn` |
| `js/contratos/clausulas.js` | cláusulas (`CL`), condições (`FAV`), `clOn`, `favOn` |
| `js/contratos/quadro.js` | porte (`QT`, `offerQuota`), `mkOffer`, `mkBoard`, `paintBoard` |
| `js/contratos/execucao.js` | `clStart`, `clPre`, cobrador (`tollState`), `stepClauses` |
| `js/contratos/recompensa.js` | `clEnd`, `clReward`, `clSum` |
| `js/cenario/biomas.js` | biomas (`BIO`), `mkVis`, luz do setor (`SL`) |
| `js/cenario/ceu.js` | ruído e céu |
| `js/cenario/astros.js` | astros (`mkAP`, `astroPaint`, `astroSet`) |
| `js/cenario/estruturas.js` | estruturas distantes, fundo em cache (`scBG`) |
| `js/cenario/cena.js` | `drawScene`, eventos e partículas de ambiente, cartões-postais |
| `js/render/render.js` | `render()` em camadas: `drawField`, `drawBodies`, `drawTether`, `drawHostiles`, `drawPlayer`, `drawEffects`, `drawHudTop`, `drawMinimap`, `drawTouch`, `syncHud` |
| `js/main.js` | layout, `resize`, laço `frame` (temporizadores em `tickTimers`), `window.TF`, chamada dos `init*()`, início |

CSS, carregado nesta ordem: `css/base.css` (elementos e botões genéricos), `css/hud.css` (controles de toque, doca, toast, briefing), `css/telas.css` (início, ajuda, loja, anúncios, resumo, configurações, animações de sorte), `css/hangar.css` (hangar, quadro de contratos, pinturas), `css/arvore.css` (árvore de módulos, contêiner).

Detalhes em `docs/arquitetura.md`. Regras de jogo em `docs/contratos.md` e `docs/identidade-visual.md`.

## Convenções

- **Código compacto**, no estilo do arquivo: funções em uma ou poucas linhas, nomes curtos. Mantenha o estilo existente ao editar.
- **Toda opção nova vira configuração**: booleanos em `FLAGS` (com padrão em `DEF_F`) e números em `PARS` (padrão em `DEF_R`). Mecânicas experimentais devem poder ser desligadas.
- **Determinismo**: o que depende do setor sai da semente (`GEN.mkRng(seed+'|sufixo')`). Use um sufixo novo para cada fluxo de sorteio, para não alterar sorteios existentes.
- **Desempenho**: tudo que é estático é gerado uma vez (por setor ou por tamanho de tela) e guardado em cache no objeto do setor (`sec._bg`, `sec._hg` etc.). No quadro, só cópias de imagem.
- **Cores reservadas**: ciano (gelo), lavanda (irídio), magenta (cristal), laranja (sucata) e amarelo (caixa) identificam minérios. Decoração não usa essas cores nas rochas.
- **Cabeçalho**: todo arquivo de `js/` começa com uma linha de propósito e `// Expõe:` com os nomes que ele declara no topo (continuação em `//   `). Ao criar, renomear ou remover um nome global, atualize a lista; `npm run check` recusa cabeçalho desatualizado.
- **Funções longas em etapas**: `step()` e `render()` só chamam etapas nomeadas. Lógica nova entra na etapa do assunto; se não couber em nenhuma, crie outra e chame na ordem certa.
- **Tabelas de dados** (`FLAGS`, `PARS`, `MODS`, `CL`, `BIO` etc.) têm um item por linha. Lógica continua compacta.
- **Um assunto por arquivo.** Código novo vai no arquivo do assunto (tabela acima). Arquivo novo exige um `<script src>` no `index.html` na posição certa da ordem de carga; `npm run check` acusa arquivo esquecido e nome global repetido entre arquivos.
- **Ouvintes de eventos** ficam numa função `init*()` no arquivo da tela (`initHangar`, `initConfig` etc.), chamada por `main.js`. Durante a carga, só declarações e preparo de dados.
- **CSS**: regra nova vai no arquivo do assunto. Uma regra que sobrescreve outra (mesma especificidade) tem de ficar no mesmo arquivo, depois, ou num arquivo carregado depois; vale também para blocos `@media`.
- **Ordem de carga**: um arquivo só pode usar, **durante a carga**, o que arquivos anteriores já declararam. Dentro de funções chamadas depois, qualquer nome global serve. Ao mover código entre arquivos, mover para mais cedo é seguro; para mais tarde, confira se algo o usa na carga.
- **Mudanças grandes**: edite por substituição exata de trechos únicos e confira a contagem de ocorrências. Depois rode `npm run check` e os testes.
- **Ganchos de teste**: exponha em `window.TF` o que os testes precisarem.
- Textos do jogo em português, sem travessão.

## Armadilhas conhecidas

- Declarações `const`/`let` não existem antes de serem executadas, e uma `function` de um arquivo posterior ainda não existe durante a carga de um anterior: não chame, durante a carga, nada declarado mais adiante.
- Nomes globais como `top`, `name`, `status`, `location` colidem com `window`; `npm run check` recusa.
- Substituições com "substituir tudo" já corromperam definições de função (ex.: `drawRadar`). Prefira trechos únicos.
- CSS `position:relative` em `#bBrake,#bHook,#bDock` quebra o layout dos botões de toque.
- Animações de "negado" usam a propriedade `translate:` para não sobrescrever `transform`.
- Ao iterar filhos de um objeto Three.js enquanto adiciona outros, use `.slice()` (já causou laço infinito).
- No WebGL por software (testes), o 3D custa bastante; os números de quadros são relativos.
- Contagem de piratas ativos da onda exclui o cobrador (`!q.toll`).
- Mexer na sequência de sorteios de `mkVis` muda bioma, astro e luz de setores existentes.

## Documentos

- `docs/arquitetura.md`: módulos e fluxo de dados.
- `docs/contratos.md`: progressão por contratos, cláusulas, porte, cobrador.
- `docs/identidade-visual.md`: 3D, naves, pinturas, hangar, biomas e astros.
- `docs/decisoes.md`: decisões tomadas e o motivo.
- `docs/backlog.md`: pendências e próximas ideias.
