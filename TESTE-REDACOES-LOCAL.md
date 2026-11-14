# PontoEdu — teste da redação local

Todas as redações estão em `localStorage["pontoedu.redacoes"]`, no mesmo navegador e mesma origem do site. Use `src/login.html` para entrar como estudante e acessar `src/redacao.html`, e depois entre com administrador e abra `src/verifica_redacao.html`. No final, entre novamente com o estudante e veja a nota.

1. Como estudante, escolha um tema, escreva algumas linhas, salve o rascunho e recarregue para verificar a restauração.
2. Envie a redação; confira o estado “Aguardando correção”. É possível enviar um PDF, JPG, PNG ou WebP de no máximo 600 KB.
3. Como administrador, visualize texto/anexo, atribua cinco notas de 0–200 em passos de 40, escreva comentário e salve.
4. Volte ao login do estudante para conferir total, cinco competências e comentário.
5. Repita com outro usuário cadastrado para verificar que ele **não vê** as redações do primeiro.

Limitações: armazenamento local é demonstração acadêmica, não seguro para dados sigilosos ou autenticação real; dados não sincronizam entre navegadores/dispositivos. Foto/PDF é armazenada como anexo e não é interpretada automaticamente; a correção exige o avaliador. Contagem de linhas **aproximada** depende de largura de tela, não equivale a linhas manuscritas. Anexos pequenos podem ocupar boa parte da quota do navegador. Não apague dados do site entre perfis no teste.
