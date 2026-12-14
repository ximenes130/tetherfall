# Backlog

Pendências e ideias, em ordem sugerida. Marque `[x]` ao concluir e registre no `CHANGELOG.md`.

## Código

- [x] **Dividir o `index.html` em arquivos** (sem build): `css/` e `js/`, carregados em ordem.
- [x] Modularização, fase 2 (fronteiras): `util.js`, `persistencia.js`, peças no arquivo certo, ouvintes em `init*()`, CSS em 5 arquivos por assunto.
- [ ] Opcional: dividir `js/gen/estaleiro.js` (46 KB) em `gen/rng.js`, `gen/malha.js`, `gen/tipos.js`, `gen/faccoes.js`, mantendo `GEN.generate` e `GEN.mkRng`.
- [ ] Modularização, fase 3 (legibilidade): cabeçalho de 2 a 4 linhas em cada arquivo (o que faz, o que expõe, que globais lê e escreve); quebrar `step()`, `render()` e `frame()` em etapas nomeadas; tabelas de dados (`FLAGS`, `PARS`, `MODS`, `CL`, `BIO`) com um item por linha.
- [ ] Registrar o porte da encomenda (`pt`) na telemetria de contratos e no CSV.
- [ ] Testes de cláusulas com verificação de efeito (hoje só checam que rodam sem erro): deriva move a doca, volátil explode, frota troca a nave, sem reboque encerra o contrato, minas causam dano, gelo bloqueia o reabastecimento.

## Jogo

- [ ] Seta de pirata fora da tela: deixar amarela e discreta enquanto o cobrador estiver de guarda.
- [ ] Rever a frequência de planetas rochosos muito escuros (fase com luz por trás).
- [ ] Medir desempenho do cenário e do 3D em aparelhos reais (o teste usa WebGL por software).
- [ ] Balancear o PR de cada cláusula com a telemetria (taxa de vitória abaixo de 30% indica PR baixo demais para o efeito; acima de 80%, alto demais).
- [ ] Fase 3 dos contratos: cláusulas por facção, Contrato Negro (nível V), troféus no Hangar 3D, pinturas de prestígio, adendos opcionais.
- [ ] Subtipos de astro: planeta oceânico, vulcânico com brilho nas fendas, cometa gigante.
