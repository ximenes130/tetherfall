# Changelog

Formato: versões em `main` com tag `vX.Y.Z`. Datas no fuso de Brasília.

## Não publicado

- **Código dividido em arquivos:** `index.html` ficou só com as telas; CSS em `css/` e o script em `js/`, um assunto por arquivo, carregados em ordem. Sem mudança de comportamento.
- **Fronteiras:** utilitários em `js/nucleo/util.js`; todo acesso ao `localStorage` em `js/nucleo/persistencia.js`; ouvintes de eventos em funções `init*()` chamadas por `main.js`; CSS dividido em `base`, `hud`, `telas`, `hangar` e `arvore`, com estilo computado idêntico ao original em todas as telas.
- **Legibilidade:** cada arquivo abre com propósito e `Expõe:` (conferido pelo `npm run check`); `step()`, `render()` e `frame()` divididos em etapas nomeadas, com estado e pixels idênticos aos anteriores numa partida determinística; `FLAGS`, `PARS`, `FAV`, `QT` e `PT` com um item por linha.
- **Checagens:** `npm run check` acusa arquivo de `js/` não carregado e nome global repetido entre arquivos. Teste novo confere que todos os arquivos locais carregam.
- **Deploy:** copia `css/` e `js/` e acrescenta `?v=<commit>` aos endereços, contra cache misturado.

## v0.1.0 · 2026-12-03

Primeira versão no repositório, exportada do protótipo.

- **Mecânicas base:** reboque por cabo, doca, cota de contrato em 6 minutos, zonas de risco, ondas de piratas, chefe Couraçado, Fluxo, sorte, módulos e árvore por nave, loja da doca, anúncios simulados e telemetria em CSV.
- **Naves:** Pardal, Mula, Vespa, Aríete, Broca e Cargueiro, com cascos 3D gerados por semente e pinturas de facção liberadas por reputação.
- **Hangar 3D:** plataforma, cidade, outdoors e prévia 3D na árvore de módulos.
- **Contratos:** quadro com 3 ofertas, 13 cláusulas de risco, 4 condições favoráveis, pontos de risco (PR), níveis I a V, recordes por nave.
- **Porte da encomenda:** Pequena, Padrão, Grande e Lote gigante, com cota de referência configurável.
- **Cobrador do pedágio:** Couraçado de guarda na zona 3, com combate por proximidade e recuperação de vida.
- **Cenário procedural:** 7 biomas, céu, astro principal com variação de paleta, superfície, anéis, fase e luas, estruturas distantes, partículas e eventos de ambiente, luz por setor, cartões-postais no quadro.
- **HUD:** cartão enxuto, notificações sem obstruir a tela, botão de ancorar redesenhado.
- **Repositório:** ambientes de produção e homologação no GitHub Pages, saves separados por ambiente, Three.js local, testes Playwright.
