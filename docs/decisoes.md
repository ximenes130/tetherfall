# Decisões

Registro das decisões do Luiz durante o protótipo, com o motivo quando houve.

## Identidade visual

- Naves em **3D em tempo real** (não sprites pré-renderizados).
- **Casco por jogador**: cada nave tem semente própria por save.
- **Pinturas** são as facções, liberadas com reputação.
- Removida a cidade à esquerda da fase; a doca virou um hangar modelado.
- Fogo dos meteoros com a mesma técnica facetada dos asteroides.

## HUD e controles

- Cartão do HUD enxuto. Desligados por padrão: nome e nível da nave, indicadores de reboque e peso, sorte, valor estimado da carga.
- Notificações não podem obstruir a tela: feed compacto, faixa de eventos e dicas no próprio botão.
- Botão de ancorar embaixo e centralizado no toque.
- Vespa: no desktop, o alvo preferido é o mais próximo do mouse; mísseis saem em cone aleatório à frente.

## Contratos

- Dificuldade escolhida pelo jogador num **quadro de contratos prontos**.
- Bônus de +8% por PR em reputação e sucata. Falha sem punição extra, exceto Adiantamento.
- Removidas do plano as cláusulas de assinatura: Setor em demolição, Encomenda lacrada, Caçador nominal, Poço gravitacional e Minerador rival.
- **Pedágio**: o cobrador é a nave mais forte (Couraçado), longe da doca, sem perseguir até o jogador chegar perto. Ao recuar, **recupera vida**. Abatido, paga só o prêmio de chefe. Sem faixa de aviso de distância.
- **Porte da encomenda** muda só a recompensa, não a progressão. Lote gigante usa uma cota de referência configurável (padrão 5.000 cr), considerada desafio moderado para jogador novo.

## Cenário

- Bioma é **só visual**.
- Começar com **7 biomas** bem feitos.
- **Sem galeria** de setores; os cartões-postais ficam só no quadro.
- Desempenho em aparelho fraco não é prioridade agora; tudo pode ser desligado nas configurações.
- Astros com variação de paleta, parâmetros por tipo, fase e luas.

## Repositório

- Exportado como **arquivo único**, igual ao protótipo publicado. Depois dividido em `css/` e `js/` (45 arquivos, um assunto por arquivo) para facilitar a manutenção por pessoas e por IA.
- **Sem build e sem ES modules**: scripts clássicos carregados em ordem. Mantém `file://` e o deploy simples; o estado compartilhado (`G`, `M`, `mode`) não poderia ser reatribuído via `import`.
- A divisão foi mecânica (fatias contíguas na ordem original, conferidas byte a byte). Arrumar fronteiras, dividir o CSS e quebrar funções longas ficaram para etapas seguintes, cada uma com testes.
- Produção em `main` (raiz do Pages) e homologação em `develop` (`/hml/`), no mesmo repositório, com saves separados.
- **PWA**: `manifest.webmanifest` (paisagem, tela cheia) e `sw.js` com rede primeiro e cache só como reserva offline, para nunca servir versão velha. Cada ambiente tem escopo, cache e nome de app próprios (`Tetherfall hml`).
