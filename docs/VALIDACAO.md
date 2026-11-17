# Roteiro de validação

1. Concluir ou pular boas-vindas.
2. Navegar pelas cinco áreas.
3. Buscar peça, limpar busca e alternar categorias.
4. Adicionar peça e recarregar para conferir persistência.
5. Gerar combinação, salvar e conferir salvos.
6. Preparar referência no provador e salvar.
7. Editar perfil/medidas e conferir persistência.
8. Conectar Station, selecionar peças e concluir demonstração.
9. Conferir celular e desktop.

Sintaxe: executar `node --check` em cada arquivo de frontend/src.
A importação no Figma não comprova inicialização da prévia; abrir e conferir a camada executável.

## Revisão executada em 17/11/2026

JavaScript: sintaxe dos seis scripts aprovada. No navegador, cadastro de peça e persistência após recarregar, busca, criação de combinação, navegação e preparação do provador foram exercitados. Em viewport 390 × 844, conferidos onboarding/estilo/nome, início, perfil, edição de nome/medidas, armário e busca vazia, detalhes de peça, detalhes de look, resultado e salvamento do provador, conexão/catalogação/seleção/confirmação da Station. Nenhum erro de console observado na sessão da revisão mobile.

Ajustes: alvos de toque maiores, campos com fonte de 16 px, looks em uma coluna, card diário sem corte, imagem conceitual da Station. Galeria: 16 entradas, filtro Peças com 12 entradas visíveis, nenhuma imagem HTML com falha. Não houve teste de instalação nativa em Android/iOS; este é um protótipo web apresentado no formato de app.

O envio para Figma usa uma camada executável. No navegador integrado, o arquivo abre sem sessão autenticada do Figma; a renderização interativa nesse navegador depende de entrar na conta. A confirmação de importação não equivale a confirmar a prévia em execução.
