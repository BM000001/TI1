# Avaliação Heurística do Protótipo — Relatório Consolidado

## 1. Avaliadores

- Arthur Filipe Silva Dornas
- Brian Marcondes Braga
- Caio Silveira Figueiredo
- Erick Gabriel Chiaradia Kalil e Silva
- Matheus Wilke Carvalho

## 2. Escopo da avaliação

**User Flows avaliados:**
- Fluxo 01 — Consultar cronograma e acessar material de estudos (HU01 e HU02)
- Fluxo 02 — Realizar simulado (HU04)

Além dos dois fluxos, um integrante também avaliou a tela inicial do protótipo (registrada nos relatórios individuais como "Fluxo 03 — Abrir a tela inicial").

## 3. Problemas Consolidados

### Rastreabilidade dos registros individuais

| Problema consolidado | Registros individuais de origem |
|----------------------|---------------------------------|
| PC01 | Erick P01 |
| PC02 | Erick P02 + Caio P03 |
| PC03 | Arthur P01 |
| PC04 | Brian P02 + Caio P02 |
| PC05 | Brian P03 |
| PC06 | Arthur P02 |
| PC07 | Arthur P04 |
| PC08 | Arthur P03 (reescrito pela equipe após conferência no protótipo) |
| PC09 | Arthur P05 |
| PC10 | Matheus P01 |
| PC12 | Matheus P03 |
| PC13 | Matheus P04 |
| PC15 | Brian P01 |
| PC16 | Caio P01 |
| PC17 | Caio P04 |

Foram unificados apenas os registros que descrevem essencialmente o mesmo problema (PC02 e PC04). Os demais foram mantidos separados, mesmo quando ocorrem na mesma tela. PC11 e PC14 foram descartados (ver "Registros descartados" ao final desta seção); a numeração dos demais foi mantida.

---

### PC01 — Avatar do usuário não responde ao toque

**Tela / local:**
Tela 01 — Cronograma de Estudos, avatar "AM" no canto superior direito.

**Evidência visual:**
[Captura da Tela 01 destacando com um círculo o avatar "AM"]

![PC01 — avatar "AM" sem resposta ao toque](img/pc01-avatar.png)

**Tarefa ou fluxo:**
Tentar acessar os dados do perfil e as estatísticas de desempenho a partir do avatar, durante a consulta ao cronograma (Fluxo 01).

**Heurística relacionada:**
H04 — Consistência e padrões

**Problema consolidado:**
O avatar circular com as iniciais "AM" tem aparência de elemento interativo, mas ao ser tocado nada acontece.

**Possível consequência para o usuário:**
O usuário pode achar que errou o toque ou que o app travou, e fica sem caminho para consultar seus dados. Pode tocar várias vezes e desistir de procurar.

**Recomendação consolidada:**
Fazer o avatar abrir uma tela ou menu de perfil (dados do usuário e configurações). Se isso não estiver previsto no MVP, remover o elemento ou deixá-lo visualmente não interativo.

---

### PC02 — Cronograma exibe apenas um dia, sem visão do que já foi estudado nem do que vem depois

**Tela / local:**
Tela 01 — Cronograma de Estudos, data e lista de tópicos.

**Evidência visual:**
[Captura da Tela 01 destacando com um retângulo a data e a lista de tópicos]

![PC02 — cronograma exibe apenas um dia](img/pc02-cronograma.png)

**Tarefa ou fluxo:**
Consultar o que já foi estudado e o que ainda falta estudar, a partir do cronograma (Fluxo 01).

**Heurística relacionada:**
H06 — Reconhecimento em vez de memorização (um dos registros de origem classificou o problema como H01; ponto a discutir pela equipe)

**Problema consolidado:**
A tela exibe apenas os seis tópicos de um único dia. Não há como navegar para outros dias, e tocar em uma matéria abre a tela do tópico, não uma lista dos conteúdos da matéria. O usuário também não tem informação sobre como o cronograma é montado, quais conteúdos serão cobertos ou quais matérias virão na sequência.

**Possível consequência para o usuário:**
O estudante precisa lembrar por conta própria o que estudou nos dias anteriores e não vê o que vem depois, o que dificulta planejar os estudos até a prova. Sem visão do método, precisa confiar totalmente na plataforma e pode abandoná-la por receio de não cobrir todo o conteúdo.

**Recomendação consolidada:**
Permitir navegar por dia ou semana, ou exibir os conteúdos dos próximos dias (por exemplo, 15 dias ou o mês). Ao selecionar uma matéria, permitir escolher o conteúdo dentro dela, mostrando a lista de conteúdos com indicação de quais já foram concluídos. Oferecer também a opção de revisar ou refazer os exercícios.

---

### PC03 — Início de simulado cronometrado sem confirmação prévia

**Tela / local:**
Tela 06 — Simulados Disponíveis, botão "Iniciar simulado >".

**Evidência visual:**
[Captura da Tela 06 destacando com um retângulo o botão "Iniciar simulado >"]

![PC03 — botão "Iniciar simulado" inicia a prova sem confirmação](img/pc03-iniciar-simulado.png)

**Tarefa ou fluxo:**
Iniciar a resolução do "Simulado ENEM — Setembro 2026" a partir da lista de simulados (Fluxo 02).

**Heurística relacionada:**
H05 — Prevenção de erros

**Problema consolidado:**
Ao clicar em "Iniciar simulado >", a aplicação redireciona imediatamente para a tela de questões e dispara a contagem regressiva de 30 minutos, sem solicitar confirmação ou apresentar os parâmetros do exame.

**Possível consequência para o usuário:**
Um clique acidental faz o estudante entrar na prova sem preparação, consumindo tempo do cronômetro involuntariamente e gerando ansiedade.

**Recomendação consolidada:**
Incluir uma etapa intermediária (modal ou tela de instruções) que informe o tempo total (30 min) e a quantidade de questões (5) e exija uma ação deliberada ("Começar Prova" ou "Cancelar").

---

### PC04 — Ausência de opção para sair ou cancelar o simulado em andamento

**Tela / local:**
Tela de realização do simulado ("Simulado ENEM — Questão 1 de 5").

**Evidência visual:**
[Captura da tela de uma questão do simulado destacando com um retângulo os botões "Anterior" e "Próxima"]

![PC04 — tela de questão sem opção de sair do simulado](img/pc04-sair-simulado.png)

**Tarefa ou fluxo:**
Interromper o simulado antes de concluí-lo (Fluxo 02).

**Heurística relacionada:**
H03 — Controle e liberdade do usuário

**Problema consolidado:**
Durante o simulado, a interface oferece apenas "Anterior" e "Próxima". Não há opção evidente para sair ou cancelar, e o usuário só sai respondendo tudo ou esperando o cronômetro terminar.

**Possível consequência para o usuário:**
Quem iniciou o simulado por engano ou não tem tempo para terminar fica preso na atividade, sem acesso às outras funções do app, e sente insegurança sobre o que acontece com seu progresso.

**Recomendação consolidada:**
Adicionar uma opção claramente identificada ("Sair do simulado" ou "Cancelar") com mensagem de confirmação que informe o que acontece com o progresso.

---

### PC05 — Falta de orientação sobre questões pendentes ao finalizar o simulado

**Tela / local:**
Tela de realização do simulado, indicador de questões respondidas e pendentes.

**Evidência visual:**
[Captura da tela "Simulado ENEM — Questão 1 de 5" destacando com um retângulo o indicador de questões respondidas e pendentes]

![PC05 — indicador de questões respondidas e pendentes](img/pc05-pendentes.png)

**Tarefa ou fluxo:**
Responder às questões do simulado e finalizar a atividade (Fluxo 02).

**Heurística relacionada:**
H05 — Prevenção de erros

**Problema consolidado:**
A interface indica quais questões estão respondidas ou pendentes, mas não deixa claro o que acontece se o usuário finalizar o simulado com questões sem resposta. Não há aviso preventivo sobre pendências.

**Possível consequência para o usuário:**
O estudante pode finalizar o simulado incompleto sem perceber, prejudicando o resultado e ficando com dúvida sobre como as questões pendentes serão consideradas.

**Recomendação consolidada:**
Antes de finalizar, verificar se há questões pendentes e exibir um aviso com as opções "Revisar questões" e "Finalizar mesmo assim".

---

### PC06 — Nota do simulado exibida sem a pontuação máxima ou escala de referência

**Tela / local:**
Tela 08 — Relatório de Notas e Desempenho, bloco superior com "800 pontos".

**Evidência visual:**
[Captura da Tela 08 destacando com um retângulo o bloco superior que exibe "800 pontos"]

![PC06 — nota "800 pontos" sem pontuação máxima](img/pc06-nota.png)

**Tarefa ou fluxo:**
Consultar o resultado e a nota após finalizar o simulado (Fluxo 02).

**Heurística relacionada:**
H02 — Correspondência entre o sistema e o mundo real

**Problema consolidado:**
O card de destaque exibe a pontuação isolada "800 pontos", sem indicar a pontuação máxima possível ou a escala de referência.

**Possível consequência para o usuário:**
A nota isolada não oferece parâmetro de comparação com as provas reais, dificultando o diagnóstico do nível de conhecimento (objetivo da HU04).

**Recomendação consolidada:**
Exibir o resultado como valor relativo (por exemplo, "800 / 1000 pontos") e acrescentar uma explicação da forma de cálculo (tooltip ou nota).

---

### PC07 — Botão "Ir para o cronograma" leva ao cronograma genérico, sem destacar os pontos de atenção

**Tela / local:**
Tela 08 — Relatório de Notas e Desempenho, quadro "Pontos de atenção".

**Evidência visual:**
[Captura da Tela 08 destacando com um retângulo o botão "Ir para o cronograma >" no quadro de Pontos de atenção]

![PC07 — botão "Ir para o cronograma" no quadro de pontos de atenção](img/pc07-ir-cronograma.png)

**Tarefa ou fluxo:**
Acessar o cronograma para revisar as matérias com baixo desempenho no simulado (Fluxo 02 → Fluxo 01).

**Heurística relacionada:**
H07 — Flexibilidade e eficiência de uso

**Problema consolidado:**
O quadro identifica pontos fracos específicos (História do Brasil República e Globalização), mas o botão leva à página inicial do cronograma, sem filtro ou destaque nas disciplinas citadas.

**Possível consequência para o usuário:**
O estudante precisa memorizar o diagnóstico e localizar manualmente os tópicos recomendados, com trabalho desnecessário e risco de perder o foco.

**Recomendação consolidada:**
Direcionar o botão ao cronograma com ancoragem ou realce (highlight) nos tópicos indicados no relatório de desempenho.

---

### PC08 — Botão do Resumo leva direto aos Exercícios, pulando a Videoaula

**Tela / local:**
Tela 02 — Resumo, botão no rodapé da página.

**Evidência visual:**
[Captura das Telas 02 e 03 destacando com um retângulo o botão "Ir para os exercícios >" no rodapé das duas telas]

![PC08 — botão "Ir para os exercícios" no Resumo e na Videoaula](img/pc08-botao-avanco.png)

**Tarefa ou fluxo:**
Navegar de forma sequencial entre Resumo, Videoaula e Exercícios (Fluxo 01).

**Heurística relacionada:**
H04 — Consistência e padrões

**Problema consolidado:**
No fim da tela de Resumo, o botão primário "Ir para os exercícios >" avança direto para os exercícios, embora a sequência de estudo (abas e Fluxo 01) seja Resumo → Videoaula → Exercícios. O mesmo rótulo se repete no fim da Videoaula, e o botão do Resumo passa por cima da etapa intermediária.

**Possível consequência para o usuário:**
O estudante que segue o botão pode pular a videoaula e perder uma das etapas do estudo sem perceber, quebrando a sequência descrita na HU01.

**Recomendação consolidada:**
No Resumo, usar o botão "Ir para a Videoaula >" e manter "Ir para os exercícios >" apenas no fim da Videoaula.

---

### PC09 — Mudança automática do status do tópico para "Revisão" sem explicação da causa

**Tela / local:**
Tela 05 — Gabarito Comentado e Tela 01 — Cronograma.

**Evidência visual:**
[Captura das Telas 05 e 01 destacando o alerta "1 erro" na Tela 05 e a etiqueta "Revisão" no item 03 da Tela 01]

![PC09 — aviso "Tópico em revisão" no gabarito e etiqueta "Revisão" no cronograma](img/pc09-revisao.png)

**Tarefa ou fluxo:**
Retornar ao cronograma após errar uma questão no gabarito comentado (Fluxo 01).

**Heurística relacionada:**
H01 — Visibilidade do status do sistema

**Problema consolidado:**
Ao errar uma questão, o sistema exibe "Tópico em revisão" e muda o estado do tópico no cronograma para "Revisão", sem explicitar a regra. Além disso, a alteração automática do cronograma (HU05) não faz parte do MVP.

**Possível consequência para o usuário:**
O estudante não entende por que o status mudou nem se a marcação foi feita por ele ou pelo sistema, com perda de controle sobre o próprio plano de estudo.

**Recomendação consolidada:**
Tornar explícita a regra de status ou permitir que a marcação "Revisão" seja uma ação manual do estudante nesta fase do MVP.

---

### PC10 — Cronograma sem indicação do próximo tópico e sem estado na maioria dos itens

**Tela / local:**
Tela 01 — Cronograma de Estudos, itens 02, 04, 05 e 06.

**Evidência visual:**
[Captura da Tela 01 destacando com um retângulo os itens 02, 04, 05 e 06, que não possuem etiqueta de estado]

![PC10 — itens do cronograma sem etiqueta de estado](img/pc10-estado-itens.png)

**Tarefa ou fluxo:**
Identificar qual é o próximo tópico a estudar no dia (Fluxo 01).

**Heurística relacionada:**
H01 — Visibilidade do status do sistema

**Problema consolidado:**
Apenas o item 01 mostra "Concluído" e o item 03 mostra "Revisão". Os itens 02, 04, 05 e 06 não têm marcação, e não é possível distinguir "não iniciado", "em andamento" e "próximo da sequência".

**Possível consequência para o usuário:**
O estudante precisa deduzir o ponto de retomada. Em um estudo interrompido ao longo do dia, isso gera retrabalho e risco de reabrir um tópico já estudado.

**Recomendação consolidada:**
Atribuir etiqueta de estado a todos os itens ("Não iniciado", "Em andamento", "Concluído", "Em revisão") e destacar o próximo tópico com um rótulo explícito, como "Continue daqui →".

---

### PC12 — Dia da semana e data divergentes no cabeçalho do cronograma

**Tela / local:**
Tela 01 — Cronograma de Estudos, cabeçalho com "Terça-feira, 13 de setembro de 2026".

**Evidência visual:**
[Captura da Tela 01 destacando com um retângulo o texto "Terça-feira, 13 de setembro de 2026"]

![PC12 — dia da semana e data divergentes](img/pc12-data.png)

**Tarefa ou fluxo:**
Confirmar a que dia se refere o cronograma exibido (Fluxo 01).

**Heurística relacionada:**
H02 — Correspondência entre o sistema e o mundo real

**Problema consolidado:**
O cabeçalho mostra "Terça-feira, 13 de setembro de 2026", mas 13/09/2026 é domingo. A data, principal contexto do cronograma diário, contradiz o calendário real.

**Possível consequência para o usuário:**
Perda de confiança na informação e insegurança sobre qual cronograma está sendo exibido, especialmente em um plano organizado por dia.

**Recomendação consolidada:**
Gerar o dia da semana dinamicamente a partir da data do sistema, com localização pt-BR.

---

### PC13 — Ausência de indicador de progresso dentro do tópico e de regra visível de conclusão

**Tela / local:**
Tela 02 — Resumo e Tela 03 — Videoaula, barra de abas "Resumo / Videoaula / Exercícios".

**Evidência visual:**
[Captura da Tela 03 — Videoaula destacando com um retângulo a barra de abas "Resumo / Videoaula / Exercícios"]

![PC13 — barra de abas da Videoaula sem indicador de progresso](img/pc13-abas.png)

**Tarefa ou fluxo:**
Percorrer as três etapas de estudo de um tópico e concluí-lo (Fluxo 01).

**Heurística relacionada:**
H01 — Visibilidade do status do sistema

**Problema consolidado:**
As abas indicam o conteúdo aberto, mas não registram as etapas já cumpridas, e nenhuma tela informa quantas etapas compõem o tópico. Também não há critério ou ação visível que explique como o tópico passa a "Concluído" no cronograma.

**Possível consequência para o usuário:**
O estudante não sabe quanto falta para encerrar o tópico nem o que fazer para que o cronograma registre sua evolução, enfraquecendo a percepção de avanço.

**Recomendação consolidada:**
Adicionar marcadores de conclusão nas abas, um indicador de etapa ("Etapa 2 de 3"), explicitar a regra de conclusão e oferecer a ação "Marcar tópico como concluído".

---

### PC15 — Cronograma e objetivo de estudo sem opção de personalização

**Tela / local:**
Tela 01 — Cronograma de Estudos.

**Evidência visual:**
[Captura da Tela 01 destacando com um retângulo a lista fixa de tópicos, sem opção de editar, reorganizar ou personalizar]

![PC15 — cronograma sem opção de personalização](img/pc15-cronograma.png)

**Tarefa ou fluxo:**
Organizar os estudos de acordo com as necessidades do estudante e com a prova escolhida (Fluxo 01).

**Heurística relacionada:**
H07 — Flexibilidade e eficiência de uso

**Problema consolidado:**
O cronograma é uma sequência predefinida, sem opção clara para editar, reorganizar ou personalizar, e sem opção evidente para alterar o tipo de prova ou processo seletivo.

**Possível consequência para o usuário:**
O planejamento pode não atender às necessidades individuais (mais dificuldade em uma matéria, pouco tempo, outra prova), limitando o estudante ao plano definido pelo sistema.

**Recomendação consolidada:**
Adicionar uma opção "Personalizar cronograma" (matérias, tópicos, ordem, prioridades e tempo) e permitir escolher o objetivo de preparação, adaptando cronograma e simulados.

---

### PC16 — Cabeçalho do app sobreposto pelo recorte da câmera frontal

**Tela / local:**
Tela 01 — Página inicial (cabeçalho).

**Evidência visual:**
[Captura da tela inicial destacando com um retângulo a região do cabeçalho coberta pelo recorte da câmera]

![PC16 — cabeçalho coberto pelo recorte da câmera](img/pc16-cabecalho.png)

**Tarefa ou fluxo:**
Abrir a tela inicial do app e acessar os itens do cabeçalho.

**Heurística relacionada:**
H05 — Prevenção de erros

**Problema consolidado:**
O cabeçalho não respeita a área do recorte da câmera frontal do celular e fica parcialmente coberto (por exemplo, o nome do app aparece cortado).

**Possível consequência para o usuário:**
O usuário pode não conseguir ver as informações ou usar os recursos do cabeçalho.

**Recomendação consolidada:**
Deslocar o cabeçalho para baixo ou ajustar o design para respeitar a área segura do dispositivo.

---

### PC17 — Simulados curtos e pouco abrangentes

**Tela / local:**
Tela 02 — Simulados.

**Evidência visual:**
[Captura da tela de Simulados destacando com um retângulo a quantidade de questões e o tempo de cada simulado]

![PC17 — simulados com apenas 5 questões](img/pc17-simulados-curtos.png)

**Tarefa ou fluxo:**
Avaliar o nível de conhecimento por meio de simulados (Fluxo 02).

**Heurística relacionada:**
H02 — Correspondência entre o sistema e o mundo real

**Problema consolidado:**
Os simulados têm poucas questões (5) e cobrem pouco do conteúdo e das disciplinas, distantes de uma prova real.

**Possível consequência para o usuário:**
O estudante não terá boa preparação nem medirá seu nível de conhecimento em todo o conteúdo estudado no mês.

**Recomendação consolidada:**
Aumentar o número de questões por simulado e a quantidade de simulados por mês.

### Registros descartados

> Estes dois registros foram descartados por decisão da equipe, combinada com todos os integrantes, e não entram nas seções 4, 5 e 6. Ficam documentados aqui para preservar o histórico do processo.

| Código | Registro de origem | Descrição resumida | Média antes do descarte | Motivo do descarte |
|--------|--------------------|--------------------|-------------------------|--------------------|
| PC11 | Matheus P02 | Tópico de Matemática rotulado como "Ciências da Natureza" | 2,4 | Não reproduzido no protótipo conferido pelo grupo: a etiqueta de área não aparece no cronograma e o tópico de Matemática abre a tela de Língua Portuguesa. A versão avaliada pelo autor pode ser diferente. |
| PC14 | Matheus P05 | Estado ambíguo da questão respondida e feedback que orienta ação inexistente | 3,2 | Não reproduzido no protótipo conferido pelo grupo (a marcação simultânea de ✗ e ✓ e a mensagem "Avance para a próxima questão" não aparecem). A versão avaliada pelo autor pode ser diferente. |

---

## 4. Classificação de Gravidade

Escala de 0 a 4. Cada integrante classificou todos os problemas individualmente, antes de discutir as notas. Média aritmética com uma casa decimal.

| Problema | Arthur | Brian | Caio | Erick | Matheus | Média |
|----------|--------|-------|------|-------|---------|-------|
| PC01 | 1 | 2 | 1 | 2 | 2 | 1,6 |
| PC02 | 3 | 4 | 3 | 3 | 3 | 3,2 |
| PC03 | 3 | 4 | 3 | 3 | 4 | 3,4 |
| PC04 | 4 | 4 | 4 | 3 | 4 | 3,8 |
| PC05 | 3 | 4 | 3 | 2 | 3 | 3,0 |
| PC06 | 2 | 3 | 2 | 2 | 2 | 2,2 |
| PC07 | 2 | 3 | 2 | 2 | 2 | 2,2 |
| PC08 | 3 | 2 | 2 | 1 | 2 | 2,0 |
| PC09 | 3 | 3 | 2 | 2 | 3 | 2,6 |
| PC10 | 4 | 3 | 3 | 2 | 3 | 3,0 |
| PC12 | 4 | 4 | 4 | 1 | 4 | 3,4 |
| PC13 | 3 | 3 | 4 | 2 | 3 | 3,0 |
| PC15 | 3 | 2 | 3 | 1 | 3 | 2,4 |
| PC16 | 2 | 1 | 1 | 1 | 1 | 1,2 |
| PC17 | 3 | 4 | 3 | 1 | 3 | 2,8 |

PC11 e PC14 foram descartados e não constam da tabela (ver "Registros descartados" na seção 3).

## 5. Priorização e Decisões

| Problema | Gravidade | Decisão | Justificativa |
|----------|-----------|---------|---------------|
| PC04 | 3,8 | Corrigir | Maior gravidade da lista: quatro avaliadores atribuíram 4 e um atribuiu 3. O aluno fica preso no simulado até concluir ou esgotar o tempo (HU04). |
| PC03 | 3,4 | Corrigir | Um toque acidental inicia o simulado cronometrado sem aviso; afeta um dos principais percursos do MVP (HU04). |
| PC12 | 3,4 | Corrigir | Quatro avaliadores atribuíram 4. É a informação principal do cronograma diário e a correção é simples (gerar o dia da semana a partir da data). |
| PC02 | 3,2 | Corrigir | Afeta o cronograma, principal percurso do MVP (HU01, "coerente em relação ao tempo"), e aparece sempre que o aluno abre o app. |
| PC05 | 3,0 | Corrigir | Evita finalizar o simulado incompleto sem perceber; complementa PC03 e PC04. |
| PC10 | 3,0 | Corrigir | Etiquetas de estado e destaque do próximo tópico melhoram a leitura do cronograma com baixo esforço. |
| PC13 | 3,0 | Corrigir | Indicador de etapa e regra de conclusão reforçam a percepção de avanço no estudo. |
| PC17 | 2,8 | Corrigir parcialmente | Média de 2,8, com notas de 1 a 4. Ajustar no protótipo a oferta e o tamanho dos simulados exibidos; a ampliação do banco de questões fica para a implementação. |
| PC09 | 2,6 | Corrigir | A mudança de status para "Revisão" precisa de regra explícita, já que a alteração automática do cronograma (HU05) está fora do MVP. |
| PC15 | 2,4 | Não corrigir agora | Personalização do cronograma é funcionalidade fora do escopo do MVP. Registrar como melhoria futura. |
| PC06 | 2,2 | Corrigir | A nota sem escala dificulta interpretar o resultado, que é o objetivo da HU04. |
| PC07 | 2,2 | Corrigir | Baixo esforço: destacar no cronograma os tópicos citados nos pontos de atenção. |
| PC08 | 2,0 | Corrigir | Baixo esforço: trocar o rótulo e o destino do botão do Resumo para a Videoaula, mantendo a sequência do fluxo. |
| PC01 | 1,6 | Corrigir | Gravidade baixa, mas a solução mínima é simples: definir a ação do avatar ou removê-lo. |
| PC16 | 1,2 | Verificar e corrigir | Gravidade baixa. Confirmar se o problema é do app ou apenas da moldura do celular no mockup; corrigir só se for do design. |

**Divergências a discutir:** PC12 e PC17 tiveram notas de 1 a 4, a maior diferença entre avaliadores. A equipe deve entender por que perceberam a gravidade de forma tão diferente antes de fechar as decisões.

## 6. Melhorias Realizadas no Protótipo

> **Situação:** as alterações marcadas como **realizadas** foram aplicadas no Protótipo revisado (Figma Make); as marcadas como **planejadas** ainda não foram aplicadas.

### PC01
**Alteração planejada:** avatar "AM" passa a abrir tela de perfil e configurações.
**Resultado:** pendente; protótipo ainda não atualizado.

### PC02
**Alteração planejada:** navegação por dia ou semana no cronograma; ao tocar em uma matéria, lista de conteúdos com indicação de concluídos e opção de revisar ou refazer exercícios.
**Resultado:** pendente; protótipo ainda não atualizado.

### PC03
**Alteração planejada:** tela ou modal de confirmação com tempo total, número de questões e botões "Começar Prova" e "Cancelar".
**Resultado:** pendente; protótipo ainda não atualizado.

### PC04
**Alteração planejada:** botão "Sair do simulado" na tela de questões, com confirmação.
**Resultado:** pendente; protótipo ainda não atualizado.

### PC05
**Alteração planejada:** aviso ao finalizar com questões pendentes, com as opções "Revisar questões" e "Finalizar mesmo assim".
**Resultado:** pendente; protótipo ainda não atualizado.

### PC06
**Alteração planejada:** nota exibida como valor relativo (por exemplo, "800 / 1000 pontos") com explicação do cálculo.
**Resultado:** pendente; protótipo ainda não atualizado.

### PC07
**Alteração planejada:** botão "Ir para o cronograma" leva ao cronograma com os tópicos dos pontos de atenção em destaque.
**Resultado:** pendente; protótipo ainda não atualizado.

### PC08
**Alteração planejada:** botão primário "Ir para a Videoaula >" no rodapé da tela de Resumo.
**Resultado:** pendente; protótipo ainda não atualizado.

### PC09
**Alteração planejada:** regra de mudança de status explicada na interface, ou marcação "Revisão" feita manualmente pelo estudante.
**Resultado:** pendente; protótipo ainda não atualizado.

### PC10
**Alteração realizada (parcial):** etiqueta "Pendente" nos itens do cronograma que estavam sem estado (02, 04, 05 e 06). O destaque do próximo tópico ("Continue daqui →") não foi aplicado.
**Resultado:**

![PC10 — cronograma revisado, com etiqueta "Pendente" nos itens sem estado](img/pc10-depois.png)

### PC12
**Alteração realizada:** dia da semana corrigido no cabeçalho do cronograma ("Domingo, 13 de setembro de 2026").
**Resultado:**

![PC12 — cronograma revisado, com o dia da semana correto](img/pc12-depois.png)

### PC13
**Alteração planejada:** marcadores de conclusão nas abas, indicador "Etapa X de 3" e ação "Marcar tópico como concluído".
**Resultado:** pendente; protótipo ainda não atualizado.

### PC16
**Alteração planejada:** cabeçalho ajustado para respeitar a área segura do dispositivo (se a verificação confirmar que o problema é do design).
**Resultado:** pendente; protótipo ainda não atualizado.

### PC17
**Alteração planejada:** mais simulados na lista e indicação de tamanho ampliada no protótipo; a ampliação do banco de questões fica para a implementação.
**Resultado:** pendente; protótipo ainda não atualizado.

O problema **PC15** não foi corrigido nesta etapa, pela justificativa da seção 5.

## 7. Protótipo Revisado

Protótipo revisado (Figma Make): https://www.figma.com/make/e0jGWj517ajMOScw6HJWPh/PontoEdu---Prototipo-de-Alta-Fidelidade?t=7PxWRrdEhTLK8JeH-1

Alterações já aplicadas nesta versão: PC12 e PC10 (parcial). As demais alterações da seção 6 continuam planejadas.

## 8. Síntese da Avaliação

Os cinco avaliadores registraram 21 problemas individuais, que resultaram em 17 Problemas Consolidados depois do tratamento das duplicidades (PC02 e PC04 reuniram registros de dois avaliadores cada). Dois deles (PC11 e PC14) foram descartados por não terem sido reproduzidos no protótipo conferido pelo grupo, restando 15 problemas.

Por heurística, os 15 problemas se distribuem assim: H01 (3), H02 (3), H05 (3), H04 (2), H07 (2), H03 (1) e H06 (1). Não houve registros nas heurísticas H08, H09 e H10. Predominam problemas de informação sobre o estado do sistema e o progresso do estudante (H01), de correspondência com o mundo real (H02) e de prevenção de erros no simulado (H05).

Na classificação de gravidade, 7 dos 15 problemas ficaram com média igual ou superior a 3,0: PC04, PC03, PC12, PC02, PC05, PC10 e PC13. O mais grave foi PC04 (impossibilidade de sair do simulado, média 3,8). Apenas PC01 e PC16 ficaram abaixo de 2,0. Os problemas se concentram em dois pontos do MVP: o cronograma, que mostra pouco do plano e do progresso, e o simulado, que não oferece controle nem prevenção de erros ao iniciar, sair e finalizar a prova.

Os problemas de maior gravidade serão corrigidos antes da implementação. PC15 (personalização) fica como melhoria futura, por depender de funcionalidade fora do escopo do MVP, e PC17 (simulados curtos) será tratado parcialmente no protótipo, com a ampliação do banco de questões deixada para a implementação.

A revisão do Protótipo foi feita apenas em parte até a data desta entrega: foram aplicadas as alterações de PC12 e PC10 (parcial), e as demais permanecem como pendência da equipe.

A avaliação heurística é um método de inspeção e não substitui testes com usuários reais; os resultados aqui servem para revisar o protótipo antes da implementação.
