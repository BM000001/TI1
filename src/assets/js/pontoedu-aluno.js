(function () {
  'use strict';
  const db=window.PontoEduLocal;
  if (!db)return;
  const status=document.getElementById('pontoedu-status');
  const params=new URLSearchParams(location.search);
  function el(tag,txt,cls) {const node=document.createElement(tag);if(txt!==undefined)node.textContent=txt;if(cls)node.className=cls;return node;}
  function error(e){if(status) status.textContent='Erro: '+e.message;}
  function appendQuestion(container,q,index,prefix) {
    const field=el('fieldset',undefined,'pontoedu-questao');
    field.append(el('legend',(index+1)+'. '+q.enunciado));
    db.letras.forEach((letter,i)=>{
      const label=el('label',undefined,'pontoedu-alternativa');
      const radio=el('input');radio.type='radio';radio.name=prefix+index;radio.value=letter;radio.required=true;
      label.append(radio,el('span',letter+') '+q.alternativas[i]));field.append(label);
    });
    container.append(field);
  }
  function score(questions,respostas) {return questions.filter((q,i)=>q.correta===respostas[i]).length;}
  function renderAnswerList(parent,questions,respostas) {
    const ol=el('ol',undefined,'pontoedu-gabarito');
    questions.forEach((q,i)=>{
      const chosen=respostas[i]||'—',correct=q.correta;
      const item=el('li',undefined,'pontoedu-resultado-item');
      item.append(el('strong','Questão '+(i+1)+': '+(chosen===correct?'Correta':'Incorreta')));
      item.append(el('p',q.enunciado));
      item.append(el('p','Sua resposta: '+chosen+' · Gabarito: '+correct+' — '+q.alternativas[db.letras.indexOf(correct)]));
      ol.append(item);
    });parent.append(ol);
  }
  const TEMA_POR_TOPICO={'1':'matematica','2':'portugues','3':'matematica','4':'fisica','5':'historia','6':'quimica','7':'matematica','8':'portugues','9':'biologia','10':'geografia'};
  function exercises() {
    const form=document.getElementById('form-exercicios');if(!form)return;
    const filtro=document.getElementById('filtro-materia');
    const all=el('option','Todas as matérias');all.value='';filtro.append(all);
    Object.entries(db.materias).forEach(([value,text])=>{const o=el('option',text);o.value=value;filtro.append(o);});
    const topico=params.get('topico');
    const provided=db.normalizeMateria(params.get('materia'));
    const initial=provided||TEMA_POR_TOPICO[topico]||'';
    if (db.materias[initial]) filtro.value=initial;
    function render() {
      form.replaceChildren();
      const questions=db.availableQuestions().filter(q=>!filtro.value||db.normalizeMateria(q.materia)===filtro.value);
      status.textContent=questions.length+' questão(ões) disponível(is)'+(filtro.value?' em '+db.materias[filtro.value]:'')+'.';
      if(!questions.length){form.append(el('p','Não há questões cadastradas para esta matéria. Peça ao administrador para cadastrá-las.'));return;}
      questions.forEach((q,i)=>appendQuestion(form,q,i,'questao-'));
      const button=el('button','Confirmar e ver gabarito','button button-primary');button.type='submit';form.append(button);
      form.onsubmit=e=>{
        e.preventDefault();
        const respostas=questions.map((q,i)=>form.querySelector('input[name="questao-'+i+'"]:checked')?.value||null);
        if(respostas.some(r=>!r)){status.textContent='Responda todas as questões antes de continuar.';return;}
        try {
          const tentativa={id:db.id(),topico,questoes:questions.map(q=>q.id),respostas,criadoEm:new Date().toISOString()};
          db.write('exercicios',[...db.read('exercicios'),tentativa]);
          location.href='gabarito-topico.html?tentativa='+encodeURIComponent(tentativa.id);
        }catch(err){error(err);}
      };
    }
    filtro.addEventListener('change',render);try{render();}catch(e){error(e);}
  }
  function answers() {
    const root=document.getElementById('resultado-exercicios');if(!root)return;
    try {
      const tentativa=db.read('exercicios').find(t=>t.id===params.get('tentativa'));
      if(!tentativa){status.textContent='Não há uma tentativa para corrigir. Faça os exercícios primeiro.';return;}
      const bank=db.read('questoes');const questions=tentativa.questoes.map(id=>bank.find(q=>q.id===id));
      if(questions.some(q=>!q||!db.validQuestion(q))){status.textContent='Uma questão foi excluída. O gabarito não pode ser calculado.';return;}
      const correct=score(questions,tentativa.respostas);
      root.append(el('h2','Você acertou '+correct+' de '+questions.length+' questão(ões).'));
      renderAnswerList(root,questions,tentativa.respostas);
      const retry=el('a','Refazer exercícios','button button-primary');retry.href='exercicios.html'+(tentativa.topico?'?topico='+encodeURIComponent(tentativa.topico):'');root.append(retry);
      // Integração com progresso existente somente para tópico conhecido.
      if(tentativa.topico && /^\d+$/.test(tentativa.topico) && typeof lerProgresso==='function') {
        const prog=lerProgresso(),key=tentativa.topico+'-exercicios';
        const done=correct===questions.length;
        if (prog.etapas[key]!==done){prog.etapas[key]=done;prog.xp=calcularXp(prog);salvarProgresso(prog);mostrarXp(prog.xp);}
      }
    }catch(e){error(e);}
  }
  function simulados() {
    const root=document.getElementById('simulados-locais');if(!root)return;
    try{
      const records=db.read('simulados'),tentativas=db.read('tentativas');
      status.textContent=records.length+' simulado(s) cadastrado(s).';
      if(!records.length){const li=el('li','Nenhum simulado cadastrado. Cadastre questões e um simulado no painel de administração.');root.append(li);return;}
      for(const s of records){
        const li=el('li',undefined,'exam-item'),article=el('article',undefined,'card exam-card');
        const header=el('header',undefined,'exam-card-header');
        const title=el('h2',s.nome,'exam-card-title');header.append(title);article.append(header);
        const t=tentativas.find(x=>x.simuladoId===s.id);
        article.append(el('p',s.quantidade+' questões · '+s.tempo+' minutos · '+(s.materias||[]).map(m=>db.materias[db.normalizeMateria(m)]||m).join(', ')));
        const link=el('a',t?.finalizadoEm?'Ver resultado':t?'Continuar':'Iniciar simulado','button button-primary');
        link.href='realizar-simulado.html?id='+encodeURIComponent(s.id);article.append(link);li.append(article);root.append(li);
      }
    }catch(e){error(e);}
  }
  function realizar() {
    const form=document.getElementById('form-prova');if(!form)return;
    const result=document.getElementById('resultado-prova'),clock=document.getElementById('tempo-restante'),title=document.getElementById('nome-prova');
    let ticker=null;
    try{
      const sim=db.findSimulado(params.get('id'));
      if(!sim){status.textContent='Simulado não encontrado.';return;}
      title.textContent=sim.nome;
      const ids=Array.isArray(sim.questaoIds)?sim.questaoIds:[];
      const bank=db.read('questoes'),questions=ids.map(id=>bank.find(q=>q.id===id));
      if(!ids.length||questions.some(q=>!q||!db.validQuestion(q))){status.textContent='Este simulado possui questões ausentes ou inválidas.';return;}
      const old=db.read('tentativas');
      let current=old.find(t=>t.simuladoId===sim.id);
      function saveAttempt(next){db.write('tentativas',[...db.read('tentativas').filter(t=>t.simuladoId!==sim.id),next]);current=next;}
      function showResults(){
        if(ticker)clearInterval(ticker);
        form.hidden=true;clock.textContent='Simulado finalizado.';result.replaceChildren();
        result.append(el('h2','Resultado: '+current.acertos+' de '+questions.length+' acertos.'));
        renderAnswerList(result,questions,current.respostas);
        const again=el('button','Refazer simulado','button button-outline-primary');again.type='button';
        again.addEventListener('click',()=>{if(!confirm('Refazer simulado? O resultado atual será substituído.'))return;db.write('tentativas',db.read('tentativas').filter(t=>t.simuladoId!==sim.id));location.reload();});
        result.append(again);
      }
      function finish(){
        if(current.finalizadoEm)return;
        const respostas=questions.map((q,i)=>current.respostas[i]||null);
        saveAttempt({...current,respostas,finalizadoEm:new Date().toISOString(),acertos:score(questions,respostas),total:questions.length});
        showResults();
      }
      if(current?.finalizadoEm){showResults();return;}
      if(!current){current={simuladoId:sim.id,iniciadoEm:Date.now(),respostas:Array(questions.length).fill(null)};saveAttempt(current);}
      questions.forEach((q,i)=>appendQuestion(form,q,i,'prova-'));
      questions.forEach((q,i)=>{
        form.querySelectorAll('input[name="prova-'+i+'"]').forEach(input=>{
          input.checked=current.respostas[i]===input.value;
          input.required=false; // em simulado, não respondidas contam como erradas
          input.addEventListener('change',()=>{const r=[...current.respostas];r[i]=input.value;saveAttempt({...current,respostas:r});});
        });
      });
      const finishButton=el('button','Finalizar simulado','button button-primary');finishButton.type='submit';form.append(finishButton);
      form.addEventListener('submit',event=>{event.preventDefault();finish();});
      function tick(){
        const remains=Math.max(0,Math.ceil((current.iniciadoEm+Number(sim.tempo)*60000-Date.now())/1000));
        clock.textContent='Tempo restante: '+Math.floor(remains/60)+'m '+String(remains%60).padStart(2,'0')+'s';
        if(remains<=0){status.textContent='O tempo terminou. O simulado foi finalizado.';finish();}
      }
      tick();if(!current.finalizadoEm)ticker=setInterval(tick,1000);
    }catch(e){error(e);}
  }
  exercises();answers();simulados();realizar();
})();
