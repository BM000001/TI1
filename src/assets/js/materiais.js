/* =========================================================
   PontoEdu — Materiais do tópico marcam o progresso sozinhos (HU11)
   Responsável: Arthur Dornas

   O aluno chega aos materiais pelo dia.html com o número do tópico
   no endereço (ex.: conteudo.html?topico=3). A partir daí:
   - o número do tópico é levado junto em todos os links entre
     Resumo, Videoaula e Exercícios;
   - Resumo: quando o aluno rola até o fim do texto, a etapa
     "resumo" do tópico é marcada como feita.
   - Videoaula: o botão de play simula o vídeo tocando (barra e
     tempo avançam, em velocidade acelerada para a demonstração).
     Quando o vídeo chega ao fim, a etapa "video" é marcada.

   Se a página for aberta sem tópico no endereço (ex.: pelo
   cronograma de outro dia), o aluno só lê: nada é salvo.

   Usa lerProgresso, salvarProgresso, calcularXp e mostrarXp,
   que estão em progresso.js (carregado antes deste arquivo).
   ========================================================= */

// Número do tópico que veio no endereço (?topico=3), ou null
function topicoDaPagina() {
  return new URLSearchParams(window.location.search).get('topico');
}

// Acrescenta ?topico=3 nos links para as telas de material,
// para o tópico não se perder quando o aluno troca de aba
function levarTopicoNosLinks(topico) {
  const seletor = 'a[href^="conteudo.html"], a[href^="videoaula.html"], a[href^="exercicios.html"]';
  document.querySelectorAll(seletor).forEach(function (link) {
    const endereco = new URL(link.getAttribute('href'), window.location.href);
    endereco.searchParams.set('topico', topico);
    link.href = endereco.href;
  });
}

// Mostra a mensagem "✓ Resumo lido" embaixo do material
function mostrarEtapaFeita(texto) {
  const status = document.querySelector('.etapa-status');
  if (status === null) {
    return;
  }
  status.textContent = '✓ ' + texto;
  status.hidden = false;
}

// Marca uma etapa do tópico como feita e salva no progresso.
// Se ela já estava feita, não faz nada.
function marcarEtapaFeita(topico, etapa) {
  const progresso = lerProgresso();
  const id = topico + '-' + etapa;
  if (progresso.etapas[id] === true) {
    return;
  }
  progresso.etapas[id] = true;
  progresso.xp = calcularXp(progresso);
  salvarProgresso(progresso);
  mostrarXp(progresso.xp);
}

// Resumo: observa o último bloco do texto. Quando ele aparece na
// tela, o aluno chegou ao fim do resumo -> etapa "resumo" feita.
function observarFimDoResumo(topico) {
  const ultimoBloco = document.querySelector('.resumo .bloco:last-of-type');
  if (ultimoBloco === null) {
    return;
  }

  // Se o resumo já estava lido, só mostra a mensagem
  if (lerProgresso().etapas[topico + '-resumo'] === true) {
    mostrarEtapaFeita('Resumo lido');
    return;
  }

  const observador = new IntersectionObserver(function (entradas) {
    if (entradas[0].isIntersecting) {
      marcarEtapaFeita(topico, 'resumo');
      mostrarEtapaFeita('Resumo lido');
      observador.disconnect(); // basta marcar uma vez
    }
  }, { threshold: 1 }); // 1 = o bloco inteiro precisa aparecer

  observador.observe(ultimoBloco);
}

// ---------- Videoaula ----------

// Duração do vídeo (18 min) e velocidade da simulação: a cada
// segundo de verdade, o vídeo anda 2 minutos (18 min em 9 s)
const DURACAO_VIDEO = 18 * 60;
const SEGUNDOS_POR_SEGUNDO = 120;
const INTERVALO_MS = 100;

const ICONE_PLAY = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 4 20 12 7 20 7 4"/></svg>';
const ICONE_PAUSA = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';

// 364 segundos -> "6:04"
function formatarTempo(segundos) {
  const minutos = Math.floor(segundos / 60);
  const resto = Math.floor(segundos % 60);
  return minutos + ':' + String(resto).padStart(2, '0');
}

// Atualiza a barra de progresso e o tempo assistido
function mostrarTempoDoVideo(segundos) {
  const porcentagem = (segundos / DURACAO_VIDEO) * 100;
  document.querySelector('.video-progresso span').style.width = porcentagem + '%';
  document.querySelector('.video-atual').textContent = formatarTempo(segundos);
}

// Troca o botão entre "play" e "pausa"
function mostrarBotaoDoVideo(botao, tocando) {
  botao.innerHTML = tocando ? ICONE_PAUSA : ICONE_PLAY;
  botao.setAttribute('aria-label', tocando ? 'Pausar a videoaula' : 'Assistir à videoaula');
}

// Liga o botão de play. topico pode ser null (página aberta sem
// tópico): o vídeo toca, mas nada é salvo no progresso.
function iniciarVideo(topico) {
  const botao = document.querySelector('.video-play');
  if (botao === null) {
    return;
  }

  const jaAssistido = topico !== null && lerProgresso().etapas[topico + '-video'] === true;
  let segundos = jaAssistido ? DURACAO_VIDEO : 0;
  let relogio = null; // guarda o setInterval enquanto o vídeo toca

  mostrarTempoDoVideo(segundos);
  if (jaAssistido) {
    mostrarEtapaFeita('Videoaula assistida');
  }

  // Chamada a cada 100 ms enquanto o vídeo toca
  function avancar() {
    segundos = Math.min(DURACAO_VIDEO, segundos + SEGUNDOS_POR_SEGUNDO * INTERVALO_MS / 1000);
    mostrarTempoDoVideo(segundos);

    if (segundos === DURACAO_VIDEO) {
      clearInterval(relogio);
      relogio = null;
      mostrarBotaoDoVideo(botao, false);
      if (topico !== null) {
        marcarEtapaFeita(topico, 'video');
        mostrarEtapaFeita('Videoaula assistida');
      }
    }
  }

  botao.addEventListener('click', function () {
    if (relogio !== null) {
      // estava tocando: pausa
      clearInterval(relogio);
      relogio = null;
      mostrarBotaoDoVideo(botao, false);
      return;
    }
    if (segundos === DURACAO_VIDEO) {
      segundos = 0; // já tinha terminado: assiste de novo
    }
    relogio = setInterval(avancar, INTERVALO_MS);
    mostrarBotaoDoVideo(botao, true);
  });
}

function iniciarMateriais() {
  const topico = topicoDaPagina();
  iniciarVideo(topico);

  if (topico === null) {
    return; // aberto sem tópico: só leitura, nada é salvo
  }
  levarTopicoNosLinks(topico);
  observarFimDoResumo(topico);
}

document.addEventListener('DOMContentLoaded', iniciarMateriais);
