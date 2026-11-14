# Planejamento das Sprints

<!-- Este documento evolui durante a implementação. Não apague o planejamento anterior para reescrever a história do projeto. -->

## Visão geral

| Sprint   | Foco                         | Baseline   |
| -------- | ---------------------------- | ---------- |
| Sprint 1 | HTML, CSS e Responsividade   | `sprint-1` |
| Sprint 2 | JavaScript e Persistência    | `sprint-2` |
| Sprint 3 | Integração do MVP e API REST | `sprint-3` |

# Planejamento das Sprints

## Sprint 1

### Objetivo da Sprint

Implementar a estrutura HTML e a apresentação visual responsiva das principais telas do PontoEdu, seguindo o protótipo revisado. Ao final da Sprint, a aplicação deve ter as telas de acesso, preferências, cronograma de estudos, simulados, resultados, relatório e redação navegáveis e adaptadas a computador, tablet e celular, prontas para receber comportamento e persistência com JavaScript na Sprint 2.

### Planejamento das contribuições

| Integrante | Histórias de Usuário | Contribuição principal | Resultado esperado |
|------------|----------------------|------------------------|--------------------|
| Caio | HU01, HU02, HU03 | Telas de login, de preferências (ênfase e objetivo de estudo) e de cadastro de matérias e conteúdos pelo administrador. | Estudante acessa o sistema com usuário e senha e escolhe suas preferências; administrador cadastra matérias e conteúdos. |
| Matheus | HU04, HU07 | Telas de simulados no modelo Enem (lista de simulados e resolução de questões) e de resultado do simulado. | Estudante escolhe e realiza um simulado e vê seus acertos, erros e desempenho por área. |
| Arthur | HU05, HU06, HU11 | Tela do cronograma de estudos com as visões Dia, Semana e Mês, a ênfase escolhida no login e os pontos (XP) por tópico concluído. | Estudante vê o que estudar em cada dia, semana e mês, de acordo com suas preferências, e acompanha seu progresso e seus pontos. |
| Erick | HU08 | Tela de relatório com os pontos de melhora após simulados e atividades. | Estudante vê um relatório com os pontos que precisa melhorar. |
| Brian | HU10, HU12, HU13 | Telas de criação de questões pelo administrador, de status das matérias e de redação modelo Enem. | Administrador cadastra novas questões; estudante acompanha o status de cada matéria e escreve redações vendo os critérios de correção. |

### User Flows relacionados

- Fluxo 01 — Consultar cronograma e acessar material de estudos
- Fluxo 02 — Realizar simulado

## Ajustes realizados durante a Sprint

| Mudança   | Motivo   | Impacto   |
| Arthur: inclusão das visões Dia (`dia.html`) e Mês (`mes.html`) na tela do cronograma, que no wireframe e no protótipo era uma única tela | Atender à HU05 (calendário ao longo do tempo) e manter a visão diária do protótipo junto da visão semanal | O estudante alterna entre Dia, Semana e Mês pelo mesmo cronograma |


## Resultado da Sprint 1

| Integrante | Tela(s) | Planejado | Realizado | Observações |
|------------|---------|-----------|-----------|-------------|
| Matheus Wilke | Lista de simulados (`simulados.html`) | HU4: listar os simulados disponíveis no modelo ENEM | Lista com 5 simulados e status Novo, Em andamento e Concluído. Filtros por área, duração, status e ano, com botão "Limpar filtros". Simulado em andamento mostra o progresso (3/5) e os concluídos mostram a nota | Filtros feitos só com HTML e CSS (`radio` + `:has()`) |
| Matheus Wilke | Início do simulado (`inicio.html`) | HU4: confirmar o início da prova | Janela de confirmação com escolha entre **Modo prova** (com cronômetro) e **Modo treino** (sem tempo e com correção na hora). Os avisos e o botão mudam conforme o modo escolhido | O resumo ainda mostra "45 questões" e "2h 30min", diferente do simulado de 5 questões e 30 min |
| Matheus Wilke | Prova (`prova.html`) | HU4: responder questões no formato ENEM com cronômetro | 5 questões com alternativas A–E e navegação numerada. Cronômetro de 30 min com avisos aos 5 min e a 1 min do fim e encerramento automático. Opções "Marcar para revisar" e "Riscar alternativa". Janela de finalizar com questões em branco, marcadas e folha de respostas | Sem JavaScript, as respostas não ficam salvas se a página for fechada |
| Matheus Wilke | Modo treino (`treino.html`) | Extra: praticar sem pressão de tempo | Ao marcar uma alternativa, mostra se acertou ou errou, destaca a resposta certa e exibe a explicação | Também é usado pelo "Refazer só as erradas" |
| Matheus Wilke | Simulado personalizado (`personalizado.html`) | Extra: montar o próprio simulado | Escolha de áreas, quantidade de questões e tempo, com resumo ao vivo. Aviso quando nenhuma área está marcada e alerta de pouco tempo por questão | Protótipo: o formulário ainda não gera questões novas, só segue para a tela de início |
| Matheus Wilke | Resultado (`prova.html#resultado` e `resultado.html`) | HU7: ver a nota e o desempenho por área | Nota calculada a partir das respostas, acertos por área e por assunto, comparação com a média da turma, nota estimada no estilo TRI e lista "Refazer só as erradas" | O cálculo só funciona dentro da prova. A `resultado.html` separada mostra valores fixos. A média da turma (600 pts) é um valor de exemplo |
| Matheus Wilke | Gabarito comentado (`gabarito.html`) | HU7: revisar as questões com explicação | Cada questão mostra o gabarito, a área, se foi certa ou errada e a explicação | Os acertos e erros exibidos são fixos, não vêm da prova feita |
| Matheus Wilke | Todas | Layout fiel ao protótipo do Figma | HTML semântico, CSS separado em `assets/css/style.css` e responsividade para celular, tablet, desktop e TV | Validado no W3C. Nenhuma página usa JavaScript |
| Arthur Dornas | Cronograma semanal (`cronograma.html`) | HU6 e HU11: mostrar o que estudar em cada dia da semana, de acordo com as preferências, com pontos por desempenho | 5 colunas, uma por dia, com matéria, assunto, área e status de cada tópico. Trilha de progresso com os 10 tópicos e o XP ganho. Dia de hoje e tópico atual ("Estude agora") destacados, e navegação entre Dia, Semana e Mês | Seletor de ênfase trocado pela ênfase escolhida no login. Datas corrigidas para o calendário real de setembro de 2026 |
| Arthur Dornas | Estudos de hoje (`dia.html`) | HU6: mostrar os tópicos do dia e o que fazer em cada um | Tópicos de hoje em cards que abrem e fecham (`<details>`), com horário e etapas (videoaula, resumo e exercícios) com tempo. Progresso do dia | Visão acrescentada a partir da tela de cronograma do protótipo. Botões "Continuar revisão" e "Começar estudo" ficam para a Sprint 2 |
| Arthur Dornas | Calendário do mês (`mes.html`) | HU5: mostrar as matérias ao longo do tempo em um calendário | Calendário de setembro com as matérias de cada dia, simulados ENEM aos sábados e legenda das áreas. No celular vira lista com os dias de estudo | Visão acrescentada para atender à HU5. Setas de navegação e menu ainda sem ação até a Sprint 2 |
| Arthur Dornas | Resumo do tópico (`conteudo.html`) | HU02: acessar resumos práticos ligados ao cronograma | Abas Resumo, Videoaula e Exercícios. Resumo de Coesão e Coerência Textual em blocos destacados, com link de volta ao cronograma e botão para a videoaula | Tela 02 do protótipo, que ainda não tinha sido feita. Aberta pelo card de Língua Portuguesa no cronograma |
| Arthur Dornas | Videoaula (`videoaula.html`) | HU02: acessar videoaulas gratuitas | Prévia do vídeo com botão de play, duração, barra de progresso, professor e selo "Gratuita". Botão para os exercícios | Tela 03 do protótipo. O player é uma imagem de exemplo: o vídeo de verdade entra na Sprint 2 |
| Arthur Dornas | Exercícios do tópico (`exercicios.html`) | HU02: listas de exercícios direcionadas | 2 questões de múltipla escolha, uma por vez (`:target`), com números 1 e 2, alternativa marcada em destaque e botão que só acende depois de marcar uma alternativa | Tela 04 do protótipo. Feito só com HTML e CSS (`:target` e `:has()`) |
| Arthur Dornas | Gabarito do tópico (`gabarito-topico.html`) | HU02: revisar os exercícios do tópico | Aviso de tópico em revisão, gabarito de cada questão com certo/errado e explicação, botão para voltar ao cronograma | Tela 05 do protótipo. Certo e errado ainda são fixos, não vêm das respostas marcadas |
| Arthur Dornas | Integração das telas (`index.html`, `assets/css/menu.css`) | Publicação da Sprint 1 no GitHub Pages | O site abre no login; login, cadastro e formulários levam à próxima tela; menu lateral (☰) com a navegação do aluno e do administrador em todas as telas que têm menu; botão "Entrar sem cadastro" no login | Menu sem JavaScript (checkbox + label). Formulários usam `method="get"` porque o GitHub Pages não aceita POST |
| Caio Silveira | Login (`login.html`) | HU1: Permitir acesso com login | Formulário de login com email e senha para acesso | Caso não tenha cadastro, a pessoa será direcionada a página (`cadastro.html`) |
| Caio Silveira | Cadastro (`cadastro.html`) | HU1: Cadastro para um novo usuário | Página com formulário de cadastro com todos os campos necessários para o procedimento | Após o cadastro ser realizado, a pessoa poderá acessar o sistema através de (`login.html`) |
| Caio Silveira | Configurações (`configuracoes.html`) | HU2: Permitir que o estudante personalize suas preferências para que o plano de ensino seja montado da melhor forma | Página com diferentes opções relacionadas aos objetivos de estudo do vestibulando para que o plano de estudo possa ser baseado nele | Diretamente relacionado com a HU6 (montagem do cronograma)  |
| Caio Silveira | Matérias do administrador (`materias-adm.html`) | HU3: Gerenciamento das matérias por parte do administrador | Lista de matérias para que possam ser editadas, excluídas e visualizadas, além da opção de adicionar uma nova matéria | A funcionalidade da página será implementada posteriormente com javascript |
| Caio Silveira | Cadastro de matéria (`cadastro-materia.html`) | HU3: Permite que o administrador adicione matérias no sistema | Formulário com os campos que devem ser preenchidos para a criação de uma nova matéria | Após a adição da matéria, ela deverá aparecer em (`materias-adm.html`) |
| Caio Silveira | Matéria individual (`materia.html`) | HU3: Permite que o administrador gerencie os conteúdos de uma matéria específica e possa adicionar mais com o tempo | Tela com os diferentes módulos de estudo da matéria com os materiais específicos de cada um | A funcionalidade da página será implementada posteriormente com javascript |
| Brian | Tela de criação de questões (`admin/criar_questoes.html`) | Permitir que o administrador crie questões para a matéria escolhida | A funcionalidade da página será implementada posteriormente com javascript |
| Brian | Tela de criação de simulados (`admin/criar_simulados.html`) | Permitir que o administrador crie novos simulados | A funcionalidade da página será implementada posteriormente com javascript |
| Brian | Tela de correção de redação (`admin/verifica_redacao.html`) | Permitir que o administrador corrija as redações existentes | A funcionalidade da página será implementada posteriormente com javascript |
| Brian | Tela de status da matéria (`user/status`) | Permitir que o estudante acompanhe o andamento dos estudos por matéria. | A funcionalidade atualmente está estatica |
| Brian | Tela redação modelo ENEM (`user/redacao.html`) | Permitir que o estudante escreva redações e conheça os critérios de correção. | Tela criada porém o envio após posterior ao javascript |
| Erick | Tela de relatório com os pontos de melhora (HU08) | HU08: relatório com os pontos de melhora após simulados e atividades. | Estrutura HTML com header, main, section, aside e details; card com a nota do simulado; desempenho por área em Grid de 2 colunas (1 coluna abaixo de 600px) com barras de progresso; caixa de pontos de atenção; gabarito comentado expansível; avatar do usuário no topo; layout responsivo testado no modo celular. | Cores por área nas barras e ícone da caixa de atenção ficaram pendentes; os links "Voltar aos simulados" e "Ir para o cronograma" apontam para # até as telas dos colegas estarem integradas; o relatório de atividades não foi feito, porque o protótipo traz só o resultado do simulado. |



# Sprint 2 — JavaScript e Persistência

## Objetivo

Adicionar comportamentos, interatividade e persistência local de dados às interfaces construídas.

## Planejamento de responsabilidades

| Integrante | Funcionalidade / comportamento | Tela(s) relacionada(s) | HU relacionada(s) |
|------------|-------------------------------|------------------------|-------------------|
| Arthur Dornas | Gerar o cronograma a partir das preferências salvas (objetivo, horas por dia e matérias de foco) e navegar entre semanas, dias e meses pelas setas | `configuracoes.html` (salvar), `cronograma.html`, `dia.html`, `mes.html` | HU05, HU06 |
| Arthur Dornas | Registrar o progresso do estudo: marcar etapas e tópicos como concluídos, somar XP, atualizar a trilha e corrigir os exercícios do tópico (o tópico volta para revisão quando há erro) | `dia.html`, `cronograma.html`, `exercicios.html`, `gabarito-topico.html` | HU11, HU06 |
| Caio Silveira | Cadastro e login: validar os campos, impedir e-mail repetido, conferir a senha, manter a sessão, mostrar o nome do usuário no cabeçalho, sair e levar para o login quem não entrou | `login.html`, `cadastro.html`, cabeçalho das telas | HU01 |
| Caio Silveira | Gerenciar matérias e módulos (administrador): cadastrar, listar, editar e excluir com confirmação | `materias-adm.html`, `materia.html`, `cadastro-materia.html`, `cadastro-modulo.html` | HU03 |
| Matheus Wilke | Realizar o simulado: cronômetro real, salvar as respostas em andamento para continuar depois, finalizar e calcular a nota por área | `inicio.html`, `prova.html`, `treino.html` | HU04 |
| Matheus Wilke | Lista e resultado dos simulados: status (Novo, Em andamento, Concluído) e nota vindos dos dados salvos, filtros, simulado personalizado montado com as questões cadastradas, resultado e gabarito com as respostas reais | `simulados.html`, `personalizado.html`, `resultado.html`, `gabarito.html` | HU04, HU07 |
| Erick | Relatório após o simulado: montar o desempenho por área e os pontos de atenção a partir dos resultados salvos, ordenando da área mais fraca para a mais forte | `relatorio.html` | HU08 |
| Erick | Status das matérias: calcular o progresso de cada matéria a partir do cronograma e dos simulados e mostrar os detalhes ao clicar | `relatorio_use.html` | HU12 |
| Brian | Criar exercícios e simulados (administrador): validar os campos, salvar no banco de questões e de simulados, listar e excluir | `criar_exercicios.html`, `criar_simulados.html` | HU10 |
| Brian | Redação: escolher o tema, contar linhas e palavras, salvar rascunho e enviar; o administrador vê as redações enviadas e corrige por competência, com nota | `redacao.html`, `verifica_redacao.html` | HU13 |

## Persistência de dados

O TI1 não usa backend nesta etapa, então os dados ficam no `localStorage` do navegador, em JSON. Cada funcionalidade grava na sua própria chave e as outras só leem, para que o trabalho de um integrante não apague o de outro. Quando uma chave ainda está vazia, a tela carrega dados de exemplo, para o protótipo continuar funcionando na primeira visita.

| Chave | O que guarda | Quem grava | Quem lê |
|-------|--------------|------------|---------|
| `pontoedu.usuarios` | Usuários cadastrados (nome, e-mail, senha, perfil) | Caio | Caio |
| `pontoedu.sessao` | Usuário que está logado | Caio | Todas as telas (cabeçalho e proteção) |
| `pontoedu.preferencias` | Objetivo, horas por dia e matérias de foco de cada usuário | Arthur | Arthur |
| `pontoedu.progresso` | Etapas e tópicos concluídos, XP e tópicos em revisão | Arthur | Erick |
| `pontoedu.materias` | Matérias e módulos cadastrados pelo administrador | Caio | Arthur, Brian |
| `pontoedu.questoes` | Banco de questões | Brian | Matheus, Arthur |
| `pontoedu.simulados` | Simulados disponíveis | Brian | Matheus |
| `pontoedu.resultados` | Respostas, nota e acertos por área de cada simulado feito | Matheus | Erick |
| `pontoedu.redacoes` | Rascunhos, redações enviadas e correções | Brian | Brian |

Os dados ficam só no navegador de quem usa: limpar os dados do navegador apaga tudo. A troca do `localStorage` por uma API fica para a Sprint 3.

## Ajustes realizados durante a Sprint

| Mudança   | Motivo   | Impacto   |
| --------- | -------- | --------- |
| Arthur Dornas: CSS base (`assets/css/base.css`) com o visual das telas de simulados (cores, fontes, botões, cards) e o logo do cronograma; cabeçalho e menu lateral iguais em todas as telas, inclusive nas que não tinham cabeçalho | Cada integrante tinha feito o próprio cabeçalho, com cores e fontes diferentes, e algumas telas não tinham cabeçalho | Todas as telas ficam com a mesma identidade visual; o CSS de cada tela guarda só o que é dela e usa as variáveis do `base.css` (`var(--roxo)`, `var(--fonte)`), e o JavaScript da Sprint 2 encontra o mesmo cabeçalho em todas as páginas |

## Resultado da Sprint 2

| Integrante | Funcionalidade | Planejado | Realizado | Observações |
|------------|---------|-----------|-----------|-------------|
| Caio Silveira | Login e cadastro no sistema | Cadastro e login: validar os campos, impedir e-mail repetido, conferir a senha, manter a sessão, mostrar o nome do usuário no cabeçalho, sair e levar para o login quem não entrou | O sistema permite o login no sistema para usuários já cadastrados, fazendo uma distinção entre administradores e estudantes de acordo com cada caso, não permitindo que o estudante acesse áreas de atuação do administrador. Além disso, o sistema direciona para a página de login todo usuário não logado que tente acessar qualquer outra página. Também é possível cadastrar novos usuários no sistema  | - |
| Caio Silveira | Gerenciamento de matérias e conteúdos pelo adm | Gerenciar matérias e módulos (administrador): cadastrar, listar, editar e excluir com confirmação | O sistema permite que o administrador acesse as matérias, módulos e materiais cadastradas no sistema e, em cada um dos três níveis, ele pode realizar um CRUD completo, permitindo que seja possível cadastrar, acessar, modificar e excxluír esses elementos do sistema | - |
| Caio Silveira | Definição de preferências pelo usuário | Permitir que o usuário configure suas preferências de estudo no sistema | O sistema salva e disponibiliza via Localstorage todas as preferências do usuário | Essa funcionalidade não estava presente no planejamento inicial, mas também foi implementada|

# Sprint 3 — Integração do MVP e API REST

## Objetivo

Integrar o produto, consolidar os principais fluxos do MVP e consumir pelo menos uma API REST externa de forma significativa.

## API REST

**API escolhida:** [Nome]

**Documentação da API:** [URL]

**Finalidade no produto:** [Por que esses dados são necessários?]

**Histórias/Fluxos relacionados:** [HU/Fluxo]

## Integração coletiva

| Item                         | Situação                         | Observações   |
| ---------------------------- | -------------------------------- | ------------- |
| Principais fluxos integrados | [A fazer/Em andamento/Concluído] | [Observações] |
| Persistência revisada        | [Situação]                       | [Observações] |
| API REST integrada           | [Situação]                       | [Observações] |
| Estado de carregamento       | [Situação]                       | [Observações] |
| Ausência de resultados       | [Situação]                       | [Observações] |
| Tratamento de falha          | [Situação]                       | [Observações] |
| Publicação no GitHub Pages   | [Situação]                       | [Observações] |

## Ajustes realizados durante a Sprint

| Mudança   | Motivo   | Impacto   |
| --------- | -------- | --------- |
| [Mudança] | [Motivo] | [Impacto] |

## Resultado da Sprint 3

[Resuma o estado do MVP integrado ao criar a baseline `sprint-3`.]
