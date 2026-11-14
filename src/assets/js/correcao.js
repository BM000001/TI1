/* =========================================================
   PontoEdu — Correção dos exercícios do tópico (HU11)
   Responsável: Arthur Dornas

   1) exercicios.html: o aluno marca as alternativas e envia o
      formulário. As respostas vão no endereço da próxima página:
      gabarito-topico.html?topico=3&q1=A&q2=D
   2) gabarito-topico.html: este arquivo lê as respostas do
      endereço, compara com o gabarito, mostra certo/errado em cada
      questão e salva no progresso (pontoedu.progresso):
      - acertou tudo: a etapa "exercícios" do tópico fica concluída
      - errou alguma: a etapa fica pendente e o tópico vai para revisão

   Situações especiais tratadas:
   - tentar enviar sem responder todas as questões: o envio é
     bloqueado e aparece uma mensagem;
   - abrir o gabarito sem ter respondido (sem respostas no endereço):
     mostra um aviso e não salva nada;
   - questão em branco no endereço: conta como erro.

   Usa lerProgresso, salvarProgresso, calcularXp e mostrarXp,
   que estão em progresso.js (carregado antes deste arquivo).
   ========================================================= */

// Resposta certa de cada questão
const GABARITO_TOPICO = { q1: 'B', q2: 'D' };

// Lê um valor do endereço da página. ex.: ?topico=3 -> "3"
function lerDoEndereco(nome) {
  const parametros = new URLSearchParams(window.location.search);
  return parametros.get(nome);
}

// exercicios.html: o número do tópico vem no endereço (o link do
// dia.html é exercicios.html?topico=3). Ele é colocado num campo
// escondido do formulário, para seguir junto com as respostas.
function prepararExercicios() {
  const campo = document.querySelector('input[name="topico"]');
  if (campo === null) {
    return;
  }
  campo.form.addEventListener('submit', validarEnvio);
  const topico = lerDoEndereco('topico');
  if (topico === null) {
    campo.disabled = true; // campo desativado não vai no envio
  } else {
    campo.value = topico;
  }
}

// Lista as questões do formulário que ficaram sem resposta
// ex.: ["1"] quando o aluno não marcou nada na questão 1
function questoesEmBranco(formulario) {
  return Object.keys(GABARITO_TOPICO)
    .filter(function (questao) {
      return formulario.querySelector('input[name="' + questao + '"]:checked') === null;
    })
    .map(function (questao) {
      return questao.replace('q', '');
    });
}

// exercicios.html: antes de enviar, confere se todas as questões
// foram respondidas. Se faltar alguma, cancela o envio e avisa.
function validarEnvio(evento) {
  const formulario = evento.target;
  const emBranco = questoesEmBranco(formulario);
  const erro = formulario.querySelector('.ex-erro');

  if (emBranco.length === 0) {
    erro.hidden = true;
    return; // tudo respondido: deixa o formulário ir para o gabarito
  }

  evento.preventDefault();
  erro.textContent = emBranco.length === 1
    ? 'Marque uma alternativa na questão ' + emBranco[0] + ' antes de ver o gabarito.'
    : 'Marque uma alternativa nas questões ' + emBranco.join(' e ') + ' antes de ver o gabarito.';
  erro.hidden = false;
  window.location.hash = 'ex' + emBranco[0]; // leva até a primeira questão em branco
}

// Compara as respostas marcadas com o gabarito.
// Devolve uma lista: [{ questao: "q1", marcada: "A", correta: "B", acertou: false }, ...]
function corrigir() {
  return Object.keys(GABARITO_TOPICO).map(function (questao) {
    const marcada = lerDoEndereco(questao);
    return {
      questao: questao,
      marcada: marcada,
      correta: GABARITO_TOPICO[questao],
      acertou: marcada === GABARITO_TOPICO[questao]
    };
  });
}

// Mostra em cada questão se o aluno acertou e o que ele marcou
function mostrarQuestao(resultado) {
  const card = document.querySelector('[data-questao="' + resultado.questao + '"]');
  if (card === null) {
    return;
  }

  const selo = card.querySelector('.answer-result');
  const emBranco = resultado.marcada === null || resultado.marcada === '';
  selo.classList.toggle('is-correct', resultado.acertou);
  selo.classList.toggle('is-wrong', !resultado.acertou && !emBranco);
  selo.classList.toggle('is-sem-resposta', emBranco);

  if (resultado.acertou) {
    selo.innerHTML = '<span aria-hidden="true">✓</span> Correto';
  } else if (emBranco) {
    selo.innerHTML = '<span aria-hidden="true">–</span> Em branco';
  } else {
    selo.innerHTML = '<span aria-hidden="true">✗</span> Incorreto';
  }

  card.querySelector('.sua-resposta').textContent = emBranco
    ? 'Sua resposta: —'
    : 'Sua resposta: ' + resultado.marcada;
}

// Troca o aviso do topo conforme a quantidade de erros
function mostrarAviso(erros, total) {
  const aviso = document.querySelector('.callout');
  const titulo = aviso.querySelector('.callout-titulo-texto');
  const texto = aviso.querySelector('.callout-texto');

  if (erros === 0) {
    aviso.classList.remove('revisao');
    aviso.classList.add('sucesso');
    titulo.textContent = 'Tudo certo — ' + total + ' de ' + total + ' questões';
    texto.textContent = 'A etapa de exercícios deste tópico foi concluída.';
  } else {
    aviso.classList.remove('sucesso');
    aviso.classList.add('revisao');
    titulo.textContent = 'Tópico em revisão — ' + erros + (erros === 1 ? ' erro' : ' erros');
    texto.textContent = 'Releia o resumo e refaça os exercícios para concluir o tópico.';
  }
}

// Salva o resultado no progresso do aluno: a etapa "exercícios" só
// conta como feita quando o aluno acerta todas as questões
function salvarCorrecao(topico, erros) {
  const progresso = lerProgresso();
  progresso.etapas[topico + '-exercicios'] = erros === 0;
  progresso.xp = calcularXp(progresso);
  salvarProgresso(progresso);
  mostrarXp(progresso.xp);
}

// Gabarito aberto direto, sem ter respondido: só mostra as
// explicações, com um aviso para fazer os exercícios antes
function mostrarSemRespostas() {
  const aviso = document.querySelector('.callout');
  aviso.classList.remove('revisao', 'sucesso');
  aviso.querySelector('.callout-title > span[aria-hidden="true"]').textContent = 'ℹ';
  aviso.querySelector('.callout-titulo-texto').textContent = 'Você ainda não respondeu os exercícios';
  aviso.querySelector('.callout-texto').innerHTML =
    'As explicações estão abaixo, mas nada foi salvo no seu progresso. '
    + '<a class="text-link" href="exercicios.html">Fazer os exercícios</a>';

  document.querySelectorAll('[data-questao] .answer-result').forEach(function (selo) {
    selo.hidden = true;
  });
}

// gabarito-topico.html: corrige, mostra e salva
function mostrarGabarito() {
  if (document.querySelector('[data-questao]') === null) {
    return; // não é a página do gabarito
  }

  // Nenhuma resposta no endereço: o aluno abriu o gabarito sem responder
  const respondeuAlguma = Object.keys(GABARITO_TOPICO).some(function (questao) {
    return lerDoEndereco(questao) !== null;
  });
  if (!respondeuAlguma) {
    mostrarSemRespostas();
    return;
  }

  const resultados = corrigir();
  resultados.forEach(mostrarQuestao);

  const erros = resultados.filter(function (r) {
    return !r.acertou;
  }).length;
  mostrarAviso(erros, resultados.length);

  const topico = lerDoEndereco('topico');
  if (topico !== null) {
    salvarCorrecao(topico, erros);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  prepararExercicios();
  mostrarGabarito();
});
