# PontoEdu — testes locais dos exercícios e simulados

Esta versão utiliza apenas o **localStorage** do navegador, sem backend e sem sincronização entre usuários ou navegadores.

## Como abrir

1. Descompacte o ZIP.
2. Abra a pasta `src` por um servidor local HTTP (por exemplo, no computador: `cd src && python3 -m http.server 8000`; depois acesse `http://localhost:8000/`). Evite abrir as páginas diretamente por `file://`, pois o armazenamento pode variar.
3. Abra `criar_exercicios.html`; cadastre duas questões da mesma matéria com quatro alternativas e gabarito. Elas são armazenadas na chave `pontoedu.questoes`.
4. Abra `exercicios.html`, selecione essa matéria, responda e confira o gabarito.
5. Abra `criar_simulados.html`, escolha a matéria, quantidade até o total cadastrado e tempo. O simulado armazena IDs das questões em `pontoedu.simulados`.
6. Abra `simulados.html`, inicie o simulado, responda e finalize em `realizar-simulado.html`. O resultado e as respostas aparecem no mesmo navegador.
7. Recarregue as páginas e verifique se os dados continuam. Em outro navegador ou endereço, o armazenamento será diferente.

## Chaves utilizadas

- `pontoedu.questoes`: lista de objetos `{id, materia, conteudo, enunciado, alternativas: [A,B,C,D], correta}`.
- `pontoedu.simulados`: lista de objetos `{id, nome, materias, quantidade, tempo, questaoIds}`.
- `pontoedu.respostasExercicios`: tentativas de exercícios corrigidas com base nas questões cadastradas.
- `pontoedu.tentativasSimulados`: andamento, respostas e resultados dos simulados.

## Limites

- Os dados do `localStorage` não são compartilhados entre navegadores, origens ou aparelhos. Não são incluídos no ZIP e podem ser apagados ao limpar os dados do site.
- As páginas `prova.html`, `treino.html` e `resultado.html` de demonstração permanecem no projeto, mas **os simulados cadastrados usam** `realizar-simulado.html` para não misturar os gabaritos e resultados fixos com os dados reais.
- O cronograma ainda tem textos fixos de quantidades de exercícios (15/8) que não são contadores do banco de questões.
- O script antigo `criar_simulado.js` com chave `pontoEduSimuladosV1` está preservado, mas não é carregado no novo cadastro; os dados antigos nessa chave não são migrados automaticamente.
- Esta versão preserva os ajustes de links das páginas da versão `pontoedu-links-corrigidos.zip` e não altera o GitHub.
