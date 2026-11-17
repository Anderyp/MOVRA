# Cinco contribuições reais

A base compartilhada foi preparada com assistência do Codex. Cada pessoa deve implementar, entender e testar sua alteração usando a própria conta. Não usem commits vazios, autores ou datas falsos para representar trabalho que não ocorreu. Nomes abaixo são sugestões baseadas na apresentação.

| Integrante | Arquivo principal | O que implementar e commitar | Como conferir |
|---|---|---|---|
| Vitoria | frontend/src/perfil.js | Validação de nome/medidas junto aos campos e preservação dos dados ao voltar no onboarding | Espaços no nome, limites, voltar/avançar e recarregar |
| Pedro | frontend/src/armario.js | Edição de peça existente, mantendo ID e reutilizando cadastro | Alterar nome/cor/categoria, cancelar e recarregar |
| Fernando | frontend/src/looks.js | Exclusão de looks pessoais e limpeza da referência nos salvos | Cancelar/excluir, conferir salvos e preservar curadoria |
| Giovanna | frontend/src/provador.js | Comparação explícita entre referência e resultado com estados acessíveis | Alternar antes/depois, preparar, salvar e navegar durante espera |
| Guilherme | frontend/src/station.js | Revisão da seleção com remoção de peças antes da confirmação | Seleção vazia, múltipla, remoção e confirmação demo |

Essas tarefas são futuras e ainda não foram implementadas nesta entrega. O commit da base é o ponto de partida; não representa cinco contribuições individuais.

Eventos novos podem exigir alteração coordenada em frontend/src/app.js. CSS deve usar seletores da área. Cada pessoa escolhe a implementação, mantendo o contrato comum; não precisa imitar estilos artificiais de programação.

## Fluxo por integrante

Depois de integrar a branch da base na main (ou usando a branch da base como destino temporário), cada pessoa trabalha no seu computador:

```bash
git clone https://github.com/Anderyp/MOVRA.git
cd MOVRA
git switch main
git pull --ff-only
git switch -c feat/editar-peca
# Implementar e testar a própria alteração.
git diff
git add frontend/src/armario.js
# Incluir app.js ou style.css apenas se realmente alterados pela tarefa.
git commit -m "feat(armario): permitir editar uma peca cadastrada"
git push -u origin feat/editar-peca
```

Exemplo da tarefa de Pedro. Cada colega troca branch, arquivo e mensagem e usa a identidade Git configurada no próprio computador. Abrir um pull request com comportamento e validação; um colega revisa e integra. Resolver conflitos preservando as outras funcionalidades.

- Vitoria: feat/perfil-validacao — feat(perfil): validar medidas e preservar onboarding
- Pedro: feat/editar-peca — feat(armario): permitir editar uma peca cadastrada
- Fernando: feat/excluir-look — feat(looks): excluir combinacoes pessoais
- Giovanna: feat/comparar-provador — feat(provador): comparar referencia e resultado
- Guilherme: feat/revisar-station — feat(station): revisar selecao antes de confirmar
