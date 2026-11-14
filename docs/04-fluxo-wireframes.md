# User Flow e Wireframes

## 1. User Flow

### Fluxo 01 — Consultar cronograma e acessar material de estudos

**Objetivo do usuário:**
Visualizar a organização sequencial das disciplinas no cronograma diário e acessar os materiais didáticos (resumos, videoaulas e exercícios) para a realização do estudo autônomo.

**Ator:**
Alunos do 3º ano do Ensino Médio de escolas públicas

**Histórias de Usuário relacionadas:**
- HU01
- HU02

**Diagrama:**
```mermaid
flowchart TD
    A([Início]) --> B[Acessar Plataforma / Tela Inicial]
    B --> C[Visualizar Cronograma de Estudos Sequencial]
    C --> D[Selecionar Disciplina e Tópico do Dia]
    D --> E{Deseja consultar o resumo?}
    E -- Sim --> F[Visualizar Resumo Prático]
    E -- Não --> G{Deseja assistir à videoaula?}
    F --> G
    G -- Sim --> H[Assistir Videoaula Gratuita]
    G -- Não --> I[Acessar Lista de Exercícios Direcionada]
    H --> I
    I --> J[Responder Exercícios do Tópico]
    J --> K{Acertou a questão?}
    K -- Sim --> L[Registrar Tópico como Concluído]
    K -- Não --> M[Exibir Gabarito Comentado e Explicação]
    M --> N[Registrar Tópico em Revisão]
    L --> O([Fim])
    N --> O
```

---

### Fluxo 02 — Realizar simulado

**Objetivo do usuário:**
Realizar simulados estruturados no formato do ENEM/vestibulares para mensurar o nível de conhecimento e receber análises de desempenho.

**Ator:**
Alunos do 3º ano do Ensino Médio de escolas públicas

**Histórias de Usuário relacionadas:**
- HU04

**Diagrama:**
```mermaid
flowchart TD
    A([Início]) --> B[Acessar Seção de Simulados]
    B --> C[Selecionar Simulado Disponível]
    C --> D[Confirmar Início e Iniciar Cronômetro]
    D --> E[Responder Questões da Prova]
    E --> F{Todas as questões foram respondidas?}
    F -- Não --> G{Deseja finalizar mesmo com pendências?}
    G -- Não --> E
    G -- Sim --> H[Finalizar e Submeter Simulado]
    F -- Sim --> H
    H --> I[Calcular Desempenho por Área de Conhecimento]
    I --> J[Exibir Relatório de Notas e Gabarito Comentado]
    J --> K{Deseja revisar pontos fracos no cronograma?}
    K -- Sim --> L[Redirecionar para Cronograma nas Disciplinas Recomendadas]
    K -- Não --> M[Salvar Resultado no Perfil do Estudante]
    L --> N([Fim])
    M --> N
```

## 2. Wireframes

### Tela 01 — Cronograma de Estudos

**Objetivo da tela:**
Permitir que o aluno visualize a organização sequencial das disciplinas do dia, acompanhe seu progresso e selecione o tópico que deseja estudar.

**User Flows relacionados:**
- Fluxo 01

**Histórias de Usuário relacionadas:**
- HU01
- HU02

### Wireframe:
![Cronograma de Estudos](assets/wireframe/cronograma.webp)

**Principais elementos da tela:**
- Barra de progresso do dia (tópicos concluídos)
- Lista sequencial de disciplinas com status (concluído / em revisão)
- Indicador de área de conhecimento por disciplina
- Menu lateral de navegação (Cronograma / Simulados)

---

### Tela 02 — Material de Estudo: Resumo Prático

**Objetivo da tela:**
Apresentar ao aluno um resumo prático e objetivo do tópico selecionado, servindo de apoio antes da videoaula e dos exercícios.

**User Flows relacionados:**
- Fluxo 01

**Histórias de Usuário relacionadas:**
- HU01
- HU02

### Wireframe:
![Material de Estudo: Resumo Prático](assets/wireframe/material-resumo.webp)

**Principais elementos da tela:**
- Navegação por abas (Resumo / Videoaula / Exercícios)
- Bloco de texto explicativo do tópico
- Destaques/callouts de conceitos-chave
- Indicador de tempo estimado de leitura
- Botão de avanço para a videoaula

---

### Tela 03 — Material de Estudo: Videoaula

**Objetivo da tela:**
Disponibilizar a videoaula gratuita referente ao tópico do dia, permitindo que o aluno reforce o conteúdo de forma visual.

**User Flows relacionados:**
- Fluxo 01

**Histórias de Usuário relacionadas:**
- HU01
- HU02

### Wireframe:
![Material de Estudo: Videoaula](assets/wireframe/material-video.webp)

**Principais elementos da tela:**
- Player de vídeo (16:9) com barra de progresso
- Informações da aula (professor, duração, canal parceiro)
- Selo indicando aula gratuita
- Botão de avanço para os exercícios

---

### Tela 04 — Material de Estudo: Exercícios do Tópico

**Objetivo da tela:**
Permitir que o aluno pratique o conteúdo estudado por meio de exercícios diretamente relacionados ao tópico do dia.

**User Flows relacionados:**
- Fluxo 01

**Histórias de Usuário relacionadas:**
- HU01
- HU02

### Wireframe:
![Material de Estudo: Exercícios do Tópico](assets/wireframe/material-exercicios.webp)

**Principais elementos da tela:**
- Indicador de progresso da questão (ex: Questão 1 de 2)
- Enunciado da questão
- Alternativas de resposta com feedback visual (correta/incorreta)
- Mensagem de feedback imediato após responder
- Botão de avanço para o gabarito comentado

---

### Tela 05 — Gabarito Comentado

**Objetivo da tela:**
Exibir a explicação detalhada das questões respondidas, ajudando o aluno a entender seus erros e reforçando os pontos marcados para revisão.

**User Flows relacionados:**
- Fluxo 01

**Histórias de Usuário relacionadas:**
- HU01
- HU02

### Wireframe:
![Gabarito Comentado](assets/wireframe/gabarito.webp)

**Principais elementos da tela:**
- Aviso de tópico marcado para revisão
- Lista de questões com gabarito e explicação
- Botão de retorno ao cronograma

---

### Tela 06 — Simulados Disponíveis

**Objetivo da tela:**
Apresentar ao aluno os simulados disponíveis, no formato ENEM/vestibular, para que ele possa iniciar um novo simulado ou consultar resultados anteriores.

**User Flows relacionados:**
- Fluxo 02

**Histórias de Usuário relacionadas:**
- HU04

### Wireframe:
![Simulados Disponíveis](assets/wireframe/simulados.webp)

**Principais elementos da tela:**
- Lista de simulados disponíveis
- Informações de cada simulado (quantidade de questões, tempo, áreas)
- Nota de simulados já realizados
- Botão de iniciar simulado / ver resultado

---

### Tela 07 — Simulado: Resolução de Questões

**Objetivo da tela:**
Permitir que o aluno responda às questões do simulado dentro de um tempo cronometrado, navegando livremente entre as questões até a finalização.

**User Flows relacionados:**
- Fluxo 02

**Histórias de Usuário relacionadas:**
- HU04

### Wireframe:
![Simulado: Resolução de Questões](assets/wireframe/simulado-questoes.webp)

**Principais elementos da tela:**
- Cronômetro regressivo
- Indicador de questões respondidas
- Navegação por questões (dots numerados)
- Enunciado e alternativas da questão atual
- Botões de navegação (Anterior / Próxima)
- Modal de confirmação de finalização com pendências

---

### Tela 08 — Simulado: Resultado

**Objetivo da tela:**
Exibir o desempenho do aluno após a finalização do simulado, com nota geral, desempenho por área de conhecimento e gabarito comentado.

**User Flows relacionados:**
- Fluxo 02

**Histórias de Usuário relacionadas:**
- HU04

### Wireframe:
![Simulado: Resultado](assets/wireframe/simulado-resultado.webp)

**Principais elementos da tela:**
- Cartão com nota geral do simulado
- Gráfico de desempenho por área de conhecimento
- Bloco de recomendação de revisão com redirecionamento ao cronograma
- Gabarito comentado expansível

---
