/* =========================================================
   PontoEdu — Progresso do estudo (HU11 e HU06)
   Responsável: Arthur Dornas

   Na tela "Estudos de hoje" (dia.html) o aluno marca as etapas
   de cada tópico (videoaula, resumo e exercícios). O que ele
   marcou fica salvo no localStorage. Quando as 3 etapas de um
   tópico estão marcadas, o tópico aparece como concluído e o
   aluno ganha 10 XP.

   O mesmo progresso salvo é lido nas outras telas do cronograma:
   - dia.html: checkboxes, cards, resumo do dia e trilha do dia
   - cronograma.html: cards de hoje e trilha da semana
   - todas as telas do cronograma: XP no selo do cabeçalho

   Formato do dado salvo na chave "pontoedu.progresso":
   {
     "etapas": { "3-video": true, "3-resumo": false, ... },
     "xp": 120
   }
   O id de cada etapa é "<número do tópico>-<etapa>", igual ao
   atributo data-etapa do checkbox no HTML.
   ========================================================= */

// Chave do localStorage onde o progresso do aluno fica guardado
const CHAVE_PROGRESSO = 'pontoedu.progresso';

// As 3 etapas que todo tópico tem
const ETAPAS = ['video', 'resumo', 'exercicios'];

// Tópicos do dia de hoje (terça). Por enquanto o cronograma é fixo;
// quando ele for gerado pelas preferências, esta lista virá de lá.
const TOPICOS_DE_HOJE = ['3', '4'];

// XP que o aluno já tinha antes dos tópicos de hoje (tópicos 1 e 2,
// feitos na segunda-feira) e quanto vale cada tópico concluído
const XP_INICIAL = 120;
const XP_POR_TOPICO = 10;

// Progresso de quem ainda não marcou nada: o mesmo estado que
// a tela mostrava na Sprint 1 (videoaula do tópico 3 já assistida)
const PROGRESSO_INICIAL = {
  etapas: { '3-video': true },
  xp: XP_INICIAL
};

// Cópia nova do progresso inicial (para não alterar a constante)
function progressoInicial() {
  return JSON.parse(JSON.stringify(PROGRESSO_INICIAL));
}

// Confere se o objeto lido tem o formato esperado:
// { etapas: { ... }, xp: número }
function progressoValido(progresso) {
  return progresso !== null
    && typeof progresso === 'object'
    && typeof progresso.etapas === 'object'
    && progresso.etapas !== null
    && typeof progresso.xp === 'number';
}

// Lê o progresso salvo. Trata duas situações especiais:
// - primeira visita: ainda não existe nada no localStorage;
// - dado inválido: o texto salvo não é um JSON válido ou não tem o
//   formato esperado (ex.: alguém editou o localStorage na mão).
// Nos dois casos, começa de novo pelo progresso inicial.
function lerProgresso() {
  const texto = localStorage.getItem(CHAVE_PROGRESSO);
  if (texto === null) {
    return progressoInicial();
  }

  try {
    const progresso = JSON.parse(texto);
    if (progressoValido(progresso)) {
      return progresso;
    }
  } catch (erro) {
    // JSON.parse lança um erro quando o texto não é JSON válido
  }

  console.warn('Progresso salvo inválido: começando de novo.');
  localStorage.removeItem(CHAVE_PROGRESSO);
  return progressoInicial();
}

// Grava o objeto inteiro de volta. O localStorage só guarda texto,
// por isso o objeto vira JSON com JSON.stringify.
function salvarProgresso(progresso) {
  localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify(progresso));
}

// Um tópico está concluído quando as 3 etapas dele estão marcadas
function topicoConcluido(progresso, topico) {
  return ETAPAS.every(function (etapa) {
    return progresso.etapas[topico + '-' + etapa] === true;
  });
}

// Lista os números dos tópicos que aparecem no progresso salvo
// ex.: { "3-video": true, "4-resumo": false } -> ["3", "4"]
function listarTopicos(progresso) {
  const topicos = [];
  Object.keys(progresso.etapas).forEach(function (id) {
    const topico = id.split('-')[0];
    if (!topicos.includes(topico)) {
      topicos.push(topico);
    }
  });
  return topicos;
}

// O XP é sempre recalculado a partir das etapas (e não somado a cada
// clique): assim marcar e desmarcar várias vezes não gera XP a mais.
function calcularXp(progresso) {
  const concluidos = listarTopicos(progresso).filter(function (topico) {
    return topicoConcluido(progresso, topico);
  });
  return XP_INICIAL + concluidos.length * XP_POR_TOPICO;
}

// Mostra o XP no selo amarelo do cabeçalho
function mostrarXp(xp) {
  const selo = document.querySelector('.xp-badge');
  if (selo === null) {
    return;
  }
  selo.textContent = '⚡ ' + xp + ' XP';
  selo.setAttribute('aria-label', 'Você tem ' + xp + ' XP');
}

// Deixa a linha da etapa com cara de "feita" (texto cinza) ou não
function mostrarEtapa(caixa) {
  const linha = caixa.closest('li');
  linha.classList.toggle('etapa-feita', caixa.checked);
}

// Atualiza um card: concluído ou volta ao estado original
function mostrarCard(card, concluido) {
  // Na primeira vez, guarda como o card era (em revisão ou pendente)
  if (card.dataset.estadoOriginal === undefined) {
    card.dataset.estadoOriginal = card.classList.contains('card-revisao')
      ? 'card-revisao'
      : 'card-pendente';
    const statusAtual = card.querySelector('.card-status');
    card.dataset.statusOriginal = statusAtual ? statusAtual.textContent : '';
  }

  // O card do tópico pendente não tem o selo de status: cria um
  let status = card.querySelector('.card-status');
  if (status === null) {
    status = document.createElement('span');
    status.className = 'card-status';
    card.querySelector('.card-meta').prepend(status);
  }

  card.classList.toggle('card-concluido', concluido);
  card.classList.toggle(card.dataset.estadoOriginal, !concluido);
  status.textContent = concluido ? '✓ Concluído' : card.dataset.statusOriginal;
  status.hidden = status.textContent === '';
}

// Atualiza todos os cards de um tópico que estão na página.
// Os cards são achados pelo atributo data-topico="3", que existe
// tanto na tela do dia quanto no cronograma da semana.
function mostrarTopico(progresso, topico) {
  const concluido = topicoConcluido(progresso, topico);
  const cards = document.querySelectorAll('[data-topico="' + topico + '"]');
  cards.forEach(function (card) {
    mostrarCard(card, concluido);
  });
}

// Atualiza a trilha (bolinhas) e o resumo em cima dela.
// Serve para a trilha do dia (tópicos 3 e 4) e para a da semana
// (tópicos 1 a 10): só os tópicos de hoje mudam conforme o progresso,
// os outros continuam como estão no HTML.
function mostrarTrilha(progresso) {
  const passos = document.querySelectorAll('.trilha-passos .passo');
  if (passos.length === 0) {
    return;
  }

  let feitos = 0;
  passos.forEach(function (passo) {
    const topico = passo.querySelector('.passo-numero').textContent.trim();

    if (passo.dataset.estadoOriginal === undefined) {
      passo.dataset.estadoOriginal = passo.className;
    }

    if (TOPICOS_DE_HOJE.includes(topico)) {
      passo.className = topicoConcluido(progresso, topico)
        ? 'passo passo-concluido'
        : passo.dataset.estadoOriginal;
    }

    if (passo.classList.contains('passo-concluido')) {
      feitos = feitos + 1;
    }
  });

  // "2 de 10 tópicos feitos" (semana) ou "1 de 2 tópicos feitos" (dia)
  const contagem = document.querySelector('.resumo-contagem');
  if (contagem !== null) {
    contagem.textContent = feitos + ' de ' + passos.length;
  }

  // XP ganho na semana (só existe no cronograma da semana)
  const xpSemana = document.querySelector('.resumo-xp');
  if (xpSemana !== null) {
    xpSemana.textContent = '+' + feitos * XP_POR_TOPICO + ' XP';
  }

  // Mensagem do dia: troca para "Parabéns" quando tudo está feito
  const meta = document.querySelector('.resumo-meta');
  const fim = document.querySelector('.resumo-fim');
  if (meta !== null && fim !== null) {
    const todosFeitos = feitos === passos.length;
    meta.hidden = todosFeitos;
    fim.hidden = !todosFeitos;
  }
}

// Liga cada checkbox de etapa ao progresso salvo (só existe em dia.html)
function iniciarEtapas(progresso) {
  const caixas = document.querySelectorAll('.etapa-check');

  caixas.forEach(function (caixa) {
    const id = caixa.dataset.etapa;     // ex.: "3-video"
    const topico = id.split('-')[0];    // ex.: "3"

    // 1) Ao abrir a página: marca o que já estava salvo
    caixa.checked = progresso.etapas[id] === true;
    mostrarEtapa(caixa);

    // 2) Quando o aluno marca ou desmarca: salva e atualiza a tela
    caixa.addEventListener('change', function () {
      const atual = lerProgresso();
      atual.etapas[id] = caixa.checked;
      atual.xp = calcularXp(atual);
      salvarProgresso(atual);
      mostrarEtapa(caixa);
      mostrarTopico(atual, topico);
      mostrarXp(atual.xp);
      mostrarTrilha(atual);
    });
  });
}

// Ao abrir qualquer tela que carrega este arquivo: lê o progresso
// salvo e mostra na tela o que existir nela (XP, cards, trilha, etapas)
function iniciarProgresso() {
  const progresso = lerProgresso();
  mostrarXp(progresso.xp);
  TOPICOS_DE_HOJE.forEach(function (topico) {
    mostrarTopico(progresso, topico);
  });
  mostrarTrilha(progresso);
  iniciarEtapas(progresso);
}

// Só começa depois que o HTML da página foi todo carregado
document.addEventListener('DOMContentLoaded', iniciarProgresso);
