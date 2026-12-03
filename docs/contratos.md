# Contratos e progressão

Plano original (com os ajustes do Luiz): doc "Tetherfall · Plano de progressão por contratos", https://claude.ai/artifact/HegZhYmQhVvdJ1bvvQ38kb. Este arquivo descreve o que está **implementado**.

## Quadro de contratos

O Hangar mostra 3 ofertas, sorteadas de novo após cada contrato, cumprido ou não:

| Posição | Alvo de PR | Regra extra |
|---|---|---|
| No seu limite | melhor PR cumprido | |
| Um degrau acima | melhor PR + 2 | |
| Tentador | melhor PR + 2 | começa por uma cláusula de 3 PR (se couber) e traz 2 condições favoráveis |

- **Liberação:** o PR máximo oferecido é o melhor PR cumprido com nota A ou melhor, mais 2 (`M.bestPR`). Falhar nunca tira o que foi liberado.
- **Bônus de risco:** +8% de reputação e sucata por PR (`PRK`).
- **Níveis** (`lvOfPR`): I até 1 PR, II até 3, III até 6, IV até 9, V a partir de 10. Do nível IV em diante, a onda 3 traz o chefe.
- **Recorde por nave:** o primeiro contrato cumprido em cada nível com cada nave paga um bônus único de sucata (`M.rec`).
- **Sem repetição de bioma:** as 3 ofertas têm biomas diferentes entre si e do último contrato jogado (`M.lbk`).
- **Incompatíveis** (`CLX`): Nave da frota com Adiantamento; Contabilidade cega com Mercado volátil.
- **Facção puxa cláusulas** (`CLF`): Caçadores puxam Pedágio; Gangue Neon puxa Mercado volátil e Tempestade solar; Rebeldes puxam Corrente única e Campo minado.
- No máximo 4 cláusulas por contrato.

## Cláusulas e condições

| Chave | Cláusula | Efeito | PR |
|---|---|---|---|
| `deriva` | Doca à deriva | A doca orbita devagar pelo setor | 2 |
| `volatil` | Carga volátil | Cristal rebocado por 30 s ou trincado explode | 2 |
| `pedagio` | Pedágio pirata | Cada entrega perde 25% até você derrubar o cobrador, um Couraçado de guarda na zona 3 | 3 |
| `adiant` | Adiantamento | Começa com um módulo lendário, cota +50%; falhar custa reputação | 3 |
| `cega` | Contabilidade cega | O valor entregue fica oculto até o resumo | 1 |
| `frota` | Nave da frota | Nave alugada da Kaiden, nível 5, sem sua árvore | 3 |
| `semrb` | Sem reboque de resgate | Nave destruída encerra o contrato | 3 |
| `minas` | Campo minado | Minas escondidas entre as rochas; o scanner revela | 2 |
| `corr` | Correnteza de destroços | As rochas fluem numa direção e saem pela borda | 2 |
| `corrente` | Corrente única | Cargas presas em fila, uma atrás da outra | 2 |
| `mercado` | Mercado volátil | O preço de cada minério oscila ao vivo | 2 |
| `solar` | Tempestade solar | Pulsos desligam radar, escudo e armas por 3 s | 2 |
| `gelo` | Combustível de gelo | A doca não reabastece; gelo entregue vira combustível | 2 |

| Chave | Condição favorável | Efeito |
|---|---|---|
| `rico` | Veio rico | Mais cristal e irídio no setor |
| `fluxo` | Fluxo fácil | O Fluxo enche com 2 quebras a menos |
| `subs` | Combustível subsidiado | Motor e freio gastam 30% menos |
| `desc` | Loja com desconto | Módulos da loja 20% mais baratos |


## Porte da encomenda

Sorteado pela semente da oferta (`QT`, `offerQuota`). Muda só a recompensa: não conta PR nem ajuda a subir de nível.

| Porte | Cota | Chance (Tentador) | Recompensa |
|---|---|---|---|
| Pequena | 60% a 80% da cota base | 25% (5%) | × 0,8 |
| Padrão | 90% a 120% da cota base | 40% (25%) | × 1 |
| Grande | 150% a 250% da cota base | 27% (50%) | × 1,5 |
| Lote gigante | 100% a 130% da cota de referência | 8% (20%) | × 2,5 |

- Cota base: parâmetro `quota` (1.200 cr). Referência do Lote gigante: `qGiant` (5.000 cr). Ambas escalam com a duração do contrato.
- Amplitude: `qVar` (0% a 100%) aproxima as faixas da base (ou da referência, no Lote gigante).
- Adiantamento multiplica a cota por 1,5 e nunca sai num Lote gigante.
- Todo quadro tem ao menos uma oferta fora do porte Padrão.

## Cobrador do pedágio

- Couraçado da facção do setor, com nome gerado. Vida `tollHp` (120) × (1 + 0,2 × (nível − 1)).
- Posto sorteado a pelo menos 2.800 da doca, a 300 das bordas. Aparece no radar como losango amarelo.
- Estados (`tollState`): **guarda** (circula o posto, não atira), **combate** (a menos de 650 ou ao levar tiro), **retorno** (a mais de 1.300, na doca ou com a nave destruída).
- Fora de combate por 3 s, recupera 5% da vida máxima por segundo.
- Abatido: suspende o pedágio e paga o prêmio de chefe (150 cr). O pedágio já cobrado não volta.

## Telemetria

O CSV exportado no Hangar tem uma seção de contratos: PR, cláusulas, posição escolhida no quadro, resultado, nota e causa da falha.
