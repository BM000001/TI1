/* Redações PontoEdu: mesmo navegador/origem (sem backend). */
(() => {
  'use strict';
  const KEY = 'pontoedu.redacoes';
  const MAX_BYTES = 600 * 1024;
  const TYPES = new Set(['application/pdf', 'image/jpeg', 'image/png', 'image/webp']);
  const page = document.body.dataset.pontoedu;
  if (page !== 'redacao' && page !== 'correcao') return;
  const $ = (s, root=document) => root.querySelector(s);
  const el = (tag, text, parent, className) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = String(text);
    if (className) node.className = className;
    if (parent) parent.append(node);
    return node;
  };
  function read() {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(v)) throw new Error('Formato das redações incompatível.');
    return v;
  }
  function write(records) {
    try { localStorage.setItem(KEY, JSON.stringify(records)); }
    catch (error) {
      if (error.name === 'QuotaExceededError') throw new Error('Armazenamento cheio. Envie um arquivo menor ou libere espaço neste navegador.');
      throw error;
    }
  }
  function currentUser() {
    let user = null;
    try { user = JSON.parse(localStorage.getItem('pontoedu_usuario_logado') || 'null'); } catch (_) { /* invalid user */ }
    return user && typeof user.email === 'string' && user.email.trim()
      ? { id:user.email.trim().toLowerCase(), nome:user.nome || user.email, perfil:user.perfil } : null;
  }
  function uniqueId() {
    return (crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  }
  function showError(error, status) { status.textContent = error.message || 'Erro ao salvar.'; }
  function date(v) { return v ? new Date(v).toLocaleString('pt-BR') : 'Sem data'; }
  function filename(name) { return String(name || 'anexo').replace(/[\\/\x00-\x1f]/g, '_'); }
  function attachmentLink(parent, record) {
    if (!record.anexo?.dados) return;
    const a = el('a', 'Baixar anexo: ' + filename(record.anexo.nome), parent);
    a.href = record.anexo.dados;
    a.download = filename(record.anexo.nome);
  }
  function fileToData(file) {
    return new Promise((resolve, reject) => {
      if (!file) { resolve(null); return; }
      if (!TYPES.has(file.type)) { reject(new Error('Envie PDF, JPG, PNG ou WebP.')); return; }
      if (file.size > MAX_BYTES) { reject(new Error('O arquivo deve ter no máximo 600 KB.')); return; }
      const reader = new FileReader();
      reader.onload = () => resolve({ nome:filename(file.name), tipo:file.type, dados:reader.result, tamanho:file.size });
      reader.onerror = () => reject(new Error('Falha ao ler o arquivo.'));
      reader.readAsDataURL(file);
    });
  }
  if (page === 'redacao') {
    const form = $('#form-redacao');
    const tema = $('#tema');
    const texto = $('#texto-redacao');
    const file = $('#arquivo-redacao');
    const user = currentUser();
    const status = el('p', '', form, 'redacao-estado'); status.setAttribute('role', 'status');
    const count = el('p', '', texto.parentElement, 'redacao-contador');
    const results = el('section', '', form.parentElement, 'redacao-resultados');
    el('h2', 'Minhas redações e correções', results);
    const listing = el('div', '', results);
    const draftButton = el('button', 'Salvar rascunho', form, 'redacao-rascunho'); draftButton.type = 'button';
    // A redação do ENEM possui limite físico de linhas; quebra visual varia conforme o dispositivo.
    function countLines() {
      const value = texto.value;
      const words = value.trim() ? value.trim().split(/\s+/).length : 0;
      let lines = value.trim() ? value.split('\n').length : 0;
      if (value.trim() && texto.clientWidth) {
        const style = getComputedStyle(texto);
        const mirror = document.createElement('div');
        Object.assign(mirror.style, {
          position:'absolute', visibility:'hidden', pointerEvents:'none', left:'-99999px', top:'0',
          width: texto.getBoundingClientRect().width + 'px', boxSizing:style.boxSizing,
          font:style.font, fontFamily:style.fontFamily, fontSize:style.fontSize, lineHeight:style.lineHeight,
          letterSpacing:style.letterSpacing, padding:style.padding, border:style.border,
          whiteSpace:'pre-wrap', overflowWrap:'break-word', wordBreak:'normal'
        });
        mirror.textContent = value + '\u200b';
        document.body.append(mirror);
        const height = mirror.getBoundingClientRect().height;
        const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.6;
        const nonText = (parseFloat(style.paddingTop)||0) + (parseFloat(style.paddingBottom)||0) + (parseFloat(style.borderTopWidth)||0) + (parseFloat(style.borderBottomWidth)||0);
        lines = Math.max(1, Math.round((height - nonText) / lineHeight));
        mirror.remove();
      }
      count.textContent = `Aproximadamente ${lines} linhas visuais · ${words} palavras (varia com o tamanho da tela).`;
      return lines;
    }
    async function persist(send) {
      if (!user || user.perfil === 'admin') throw new Error('Entre com uma conta de estudante para escrever e enviar.');
      if (send && !tema.value) throw new Error('Selecione o tema da redação.');
      if (send && !texto.value.trim() && !file.files.length) throw new Error('Digite a redação ou selecione um anexo.');
      const lines = countLines();
      if (send && texto.value.trim() && lines > 30) throw new Error('O texto ultrapassa aproximadamente 30 linhas visuais. Revise antes de enviar.');
      const records = read();
      const draft = records.find(r => r.aluno === user.id && r.status === 'rascunho');
      const anexado = file.files.length ? await fileToData(file.files[0]) : (draft?.anexo || null);
      const record = {
        id:draft?.id || uniqueId(), aluno:user.id, nomeAluno:user.nome,
        tema:tema.value, texto:texto.value,
        anexo:anexado, status:send ? 'enviada' : 'rascunho',
        criadoEm:draft?.criadoEm || new Date().toISOString(), atualizadoEm:new Date().toISOString()
      };
      write([...records.filter(r => r.id !== record.id), record]);
      if (send) form.reset();
      countLines(); render();
      status.textContent = send ? 'Redação enviada para correção neste navegador.' : 'Rascunho salvo neste navegador.';
    }
    function render() {
      listing.replaceChildren();
      if (!user) { el('p','Faça login como estudante para consultar suas redações.',listing); return; }
      const mine = read().filter(r => r.aluno === user.id).sort((a,b)=>String(b.atualizadoEm||'').localeCompare(String(a.atualizadoEm||'')));
      if (!mine.length) el('p', 'Nenhuma redação cadastrada.',listing);
      for (const r of mine) {
        const card = el('article','',listing,'redacao-card');
        el('h3', `${r.tema || 'Sem tema'} — ${r.status}`,card);
        el('p', 'Atualizada em: ' + date(r.atualizadoEm),card);
        attachmentLink(card,r);
        if (r.status === 'corrigida') {
          el('p',`Nota final: ${r.nota} de 1000`,card,'redacao-nota');
          (r.competencias || []).forEach((score,i)=>el('p',`Competência ${i+1}: ${score} / 200`,card));
          if (r.comentario) el('p','Comentário do avaliador: ' + r.comentario,card);
        } else if (r.status === 'enviada') el('p','Aguardando correção.',card);
      }
    }
    draftButton.addEventListener('click', async () => { try { await persist(false); } catch(e){showError(e,status);} });
    form.addEventListener('submit', async event => { event.preventDefault(); try { await persist(true); } catch(e){showError(e,status);} });
    texto.addEventListener('input',countLines); window.addEventListener('resize',countLines);
    try {
      if (user) {
        const draft = read().find(r => r.aluno === user.id && r.status === 'rascunho');
        if (draft) { tema.value = draft.tema || ''; texto.value = draft.texto || ''; }
      }
      countLines(); render();
    } catch(e) {showError(e,status);}
  }
  if (page === 'correcao') {
    const panel = $('.painel');
    const listing = el('div','',panel,'redacao-lista');
    const status = el('p','',panel); status.setAttribute('role','status');
    const badge = $('.badge',panel);
    const empty = $('.empty-state',panel);
    function render() {
      listing.replaceChildren();
      const user = currentUser();
      if (!user || user.perfil !== 'admin') {
        empty.hidden = true; badge.textContent = 'Acesso restrito';
        el('p','Faça login como administrador para corrigir redações.',listing);
        return;
      }
      const records = read().filter(r => r.status === 'enviada' || r.status === 'corrigida');
      badge.textContent = records.length + ' disponíveis'; empty.hidden = records.length > 0;
      for (const r of records) {
        const card = el('article','',listing,'redacao-card');
        el('h3',`${r.tema || 'Sem tema'} — ${r.nomeAluno || r.aluno}`,card);
        el('p',`Aluno: ${r.aluno} · Enviada em ${date(r.atualizadoEm)}`,card);
        if (r.texto) { const pre = el('pre',r.texto,card); pre.style.whiteSpace='pre-wrap'; }
        attachmentLink(card,r);
        const form = el('form','',card,'redacao-avaliacao');
        const scores = [];
        for (let i=0;i<5;i++) {
          const label = el('label','Competência '+(i+1)+': ',form);
          const field = el('input','',label);
          field.type='number'; field.min='0'; field.max='200'; field.step='40'; field.required=true;
          field.value = r.competencias?.[i] ?? ''; scores.push(field);
        }
        const commentary = el('label','Comentário para o aluno:',form);
        const notes = el('textarea','',commentary); notes.value=r.comentario||''; notes.rows=3;
        const button = el('button','Salvar correção',form); button.type='submit';
        if (r.status === 'corrigida') el('p','Nota atual: '+r.nota+' / 1000',card);
        form.addEventListener('submit', event => {
          event.preventDefault();
          try {
            const competencias = scores.map(f => Number(f.value));
            if (competencias.some(n => !Number.isInteger(n) || n < 0 || n > 200 || n%40 !== 0)) throw new Error('Use notas de 0 a 200, em passos de 40.');
            const nota = competencias.reduce((sum,n)=>sum+n,0);
            write(read().map(item => item.id !== r.id ? item : { ...item, competencias, nota, comentario:notes.value.trim(), status:'corrigida', corrigidoEm:new Date().toISOString() }));
            render(); status.textContent='Correção salva. A nota já está disponível para o aluno neste navegador.';
          } catch(e) {showError(e,status);}
        });
      }
    }
    try { render(); } catch(e) {showError(e,status);}
  }
})();
