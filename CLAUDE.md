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

Não há build: o jogo é o próprio `index.html`. Abrir o arquivo direto (`file://`) funciona, mas o Three.js local só carrega via servidor; sem ele, o jogo tenta o CDN.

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

## Arquitetura

Um único `index.html` (~360 KB): CSS, HTML das telas e um script grande dentro de um bloco `{ ... }`. Three.js r128 fica em `vendor/`. Fontes do Google Fonts (Chakra Petch, Pixelify Sans).

Para se orientar, procure estes marcadores no arquivo (os números de linha mudam):

| Marcador | Conteúdo |
|---|---|
| `const MATS`, `const DEF_F`, `const FLAGS`, `const PARS` | materiais, flags e parâmetros de ajuste (tela de configurações) |
| `const SHIPS` | as 6 naves e suas árvores de módulos |
| `/* ---------- estado ---------- */` | `newTurn`, `genSector` (asteroides do setor) |
| `const PT=`, `function spawnWave` | tipos de pirata e ondas |
| `/* ---------- simulação ---------- */` | `function step(`: física, cabo, piratas, doca |
| `/* ---------- fluxo de telas ---------- */` | início, fim de contrato (`endRun`), resumo |
| `/* ---------- hangar ---------- */` | `openHangar`, árvore, loja |
| `/* ---------- anúncios simulados ---------- */` | recompensa por anúncio e telemetria |
| `/* ---------- gerador do Estaleiro Low Poly (bloco GEN) ---------- */` | gerador procedural de naves (`GEN.generate`, facções `GEN.FAC`) |
| `/* ---------- Three.js ---------- */` | `R3` (naves 3D renderizadas offscreen e coladas no canvas 2D), `shipSpec`, `pirSpec` |
| `/* Hangar 3D` | `HG3`: plataforma, cidade e outdoors do Hangar; pinturas (`LIV`) |
| `function mkSector` | setor procedural: nome, cliente, facção pirata, paleta, `vis` (cenário) |
| `function stationBuild`, `drawHangarSt` | modelo 3D da Doca 7 renderizado uma vez por setor |
| `function hudCard`, `feedP`, `band(`, `dockBtn` | HUD, notificações e botão de ancorar |
| `const CL=` até `function clReward` | contratos: cláusulas, quadro (`mkBoard`, `mkOffer`, `paintBoard`), porte da encomenda (`QT`, `offerQuota`), cobrador (`tollState`) |
| `/* ---------- cenário procedural por setor` | biomas (`BIO`), céu, astros (`mkAP`, `astroPaint`, `astroSet`), estruturas, partículas, cartões-postais |
| `function render(` | desenho do quadro: fundo, mundo, naves, HUD |
| `window.TF=` | ganchos de teste e depuração |

Detalhes em `docs/arquitetura.md`. Regras de jogo em `docs/contratos.md` e `docs/identidade-visual.md`.

## Convenções

- **Código compacto**, no estilo do arquivo: funções em uma ou poucas linhas, nomes curtos. Mantenha o estilo existente ao editar.
- **Toda opção nova vira configuração**: booleanos em `FLAGS` (com padrão em `DEF_F`) e números em `PARS` (padrão em `DEF_R`). Mecânicas experimentais devem poder ser desligadas.
- **Determinismo**: o que depende do setor sai da semente (`GEN.mkRng(seed+'|sufixo')`). Use um sufixo novo para cada fluxo de sorteio, para não alterar sorteios existentes.
- **Desempenho**: tudo que é estático é gerado uma vez (por setor ou por tamanho de tela) e guardado em cache no objeto do setor (`sec._bg`, `sec._hg` etc.). No quadro, só cópias de imagem.
- **Cores reservadas**: ciano (gelo), lavanda (irídio), magenta (cristal), laranja (sucata) e amarelo (caixa) identificam minérios. Decoração não usa essas cores nas rochas.
- **Mudanças grandes**: edite por substituição exata de trechos únicos e confira a contagem de ocorrências. Depois rode `npm run check` e os testes.
- **Ganchos de teste**: exponha em `window.TF` o que os testes precisarem.
- Textos do jogo em português, sem travessão.

## Armadilhas conhecidas

- O script está dentro de um bloco `{}`. Declarações `const` no topo do bloco não existem antes de serem executadas: não chame funções que usam essas constantes durante a carga.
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
