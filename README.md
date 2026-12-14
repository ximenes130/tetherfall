# Tetherfall

Roguelike mobile de mineração espacial: reboque asteroides com um cabo, cumpra a cota do contrato, fuja ou enfrente piratas e evolua sua frota no Hangar. Prova de conceito das mecânicas.

- **Produção:** `https://<usuário>.github.io/tetherfall/` (branch `main`)
- **Homologação:** `https://<usuário>.github.io/tetherfall/hml/` (branch `develop`)

## Rodar localmente

```bash
python3 -m http.server 8080
# abra http://localhost:8080/
```

## Testes

```bash
npm ci
npx playwright install chromium
npm run check
npm test
```

## Primeira publicação

Com o [GitHub CLI](https://cli.github.com) autenticado (`gh auth login`):

```bash
scripts/setup-github.sh tetherfall public
```

O script cria o repositório, envia `main` e `develop`, ativa o GitHub Pages via Actions e libera o deploy das duas branches. No plano gratuito do GitHub, o Pages exige repositório público.

## Estrutura

```
index.html            telas em HTML; carrega o CSS e os scripts em ordem
css/                  estilos
js/                   o jogo, um assunto por arquivo (mapa no CLAUDE.md)
env.js                ambiente (sobrescrito no deploy)
badge.js              selo de ambiente fora de produção
vendor/three.min.js   Three.js r128 (MIT)
tests/                testes Playwright
scripts/              publicação, servidor local, checagem de sintaxe
docs/                 documentação de design e decisões
.github/workflows/    testes e publicação
CLAUDE.md             contexto para o Claude Code
```
