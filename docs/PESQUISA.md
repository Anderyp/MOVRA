# Pesquisa MOVRA — 17/11/2026

## Fontes consultadas

1. https://github.com/Anderyp/MOVRA, confirmado pelo usuário. Inicialmente continha apenas README e commit 4457813.
2. Apresentação local de 22/10/2026, movra-apresentacao.html: problema, proposta, identidade, arquitetura conceitual e equipe.
3. Demonstração local movra-demo: README, HTML, CSS, JavaScript e imagens; origem funcional desta base.
4. Códigos locais movra-totem-screen.js, movra-totem3d.js e movra-viewer-app.js: exploração do totem e de suas telas. O visualizador 3D não integra esta entrega do app cliente.
5. Busca no Google Drive: pasta movra-station-viewer e inventário github-repos.txt. Nenhuma credencial foi incorporada.
6. Busca web por MOVRA e MOVRA Station: movra.tech e movrapp.co são produtos de outros domínios, sem relação comprovada com este projeto. Não foram usados como requisitos.

## Problema e proposta

Em casa, esquecemos o que já temos. Na loja, o catálogo não conhece nosso guarda-roupa. O MOVRA conecta esses momentos: perfil de estilo, inventário digital e sugestões de looks no app; catálogo, recomendações e seleção para experimentar na Movra Station.

## Jornadas

- Primeiro acesso: proposta, estilo, nome e tamanho.
- Armário: cadastro com foto, busca, filtros, favoritos, detalhes e remoção.
- Looks: ocasião, combinações, salvos e acesso ao provador.
- Provador: selecionar peça, visualizar referência editorial e salvar.
- Perfil: dados, medidas e preferências.
- Station: conexão do perfil, catálogo e seleção para experimentar.

## Identidade e equipe

“Seu estilo. Em movimento.” Direção editorial, oliva e tons de alfaiataria/papel. Títulos em Italiana e interface em DM Sans. As imagens foram geradas anteriormente com IA; os prompts estão em IMAGENS.md.

A apresentação lista Vitoria, Pedro, Fernando, Giovanna e Guilherme. A distribuição em CONTRIBUICOES.md é uma sugestão nova, não evidência de autoria anterior.

## Implementado e limites

As jornadas funcionam com persistência local. Combinações usam conjuntos predefinidos, o provador usa imagens prontas, o QR é ilustrativo e nenhum pedido sai do navegador. A curadoria e a porcentagem do perfil são conteúdo demonstrativo.

Não foi encontrada especificação validada de API, login, integração com estoque ou modelo de IA nos materiais consultados. Antes de produção, definir backend, autenticação, tratamento de fotos/medidas, inventário das lojas e validação real do provador. Esta pesquisa cobre fontes acessíveis, sem afirmar esgotar documentos privados não localizados.
