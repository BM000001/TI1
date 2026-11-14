(function () {
  'use strict';
  const db = window.PontoEduLocal;
  const questionForm = document.querySelector('#form-questao');
  const simForm = document.querySelector('#form-simulado');
  const form = questionForm || simForm;
  if (!form || !db) return;
  const status = document.getElementById('pontoedu-status');
  const container = document.getElementById(questionForm ? 'questoes-cadastradas' : 'simulados-cadastrados');
  const heading = container.querySelector('h2');
  function el(tag, txt, cls) { const e=document.createElement(tag);if(txt !== undefined)e.textContent=txt;if(cls)e.className=cls;return e; }
  function run(fn) { try { fn(); } catch(e) { status.textContent='Erro: ' + e.message; status.dataset.erro='true'; } }
  function render() {
    container.replaceChildren(heading);
    const tipo = questionForm ? 'questoes' : 'simulados';
    const records = db.read(tipo);
    if (!records.length) { container.append(el('p','Nenhum cadastro até agora.'));return; }
    records.forEach(item => {
      const row = el('div',undefined,'pontoedu-linha');
      row.append(el('span', questionForm ? (db.materias[db.normalizeMateria(item.materia)]||item.materia) + ' — ' + item.enunciado : item.nome + ' — ' + item.quantidade + ' questões / ' + item.tempo + ' min'));
      const del = el('button','Excluir');del.type='button';del.className='pontoedu-excluir';
      del.addEventListener('click',()=> run(()=> {
        if (questionForm && db.read('simulados').some(s => Array.isArray(s.questaoIds) && s.questaoIds.includes(item.id))) {
          throw new Error('Esta questão faz parte de um simulado. Exclua o simulado primeiro.');
        }
        if (!window.confirm('Excluir este cadastro?')) return;
        db.write(tipo,db.read(tipo).filter(record=>record.id!==item.id));render();status.textContent='Cadastro excluído.';
      }));
      row.append(del);container.append(row);
    });
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    run(() => {
      status.dataset.erro='false';
      const data=new FormData(form);const get=k=>String(data.get(k)||'').trim();
      let item;
      if (questionForm) {
        const alternativas=['resposta','respostaB','respostaC','respostaD'].map(get);
        const correta=get('alternativa_correta'), materia=db.normalizeMateria(get('materia'));
        if (!db.materias[materia] || !get('produto') || !get('enunciado') || alternativas.some(x=>!x) || !db.letras.includes(correta)) {
          throw new Error('Preencha matéria, conteúdo, enunciado, 4 alternativas e resposta correta.');
        }
        item={ id:db.id(), materia, conteudo:get('produto'), enunciado:get('enunciado'), alternativas, correta, criadoEm:new Date().toISOString() };
      } else {
        const nome=get('nome_simulado'), quantidade=Number(get('quantidade')), tempo=Number(get('tempo'));
        const materias=[...form.querySelectorAll('input[type="checkbox"]:checked')].map(c=>db.normalizeMateria(c.value));
        if (!nome || !materias.length || !Number.isInteger(quantidade) || quantidade<1 || quantidade>100 || !Number.isInteger(tempo) || tempo<1) {
          throw new Error('Informe nome, matéria(s), quantidade (1 a 100) e tempo em minutos.');
        }
        const pool=db.availableQuestions().filter(q=>materias.includes(db.normalizeMateria(q.materia)));
        if (pool.length<quantidade) throw new Error('Há '+pool.length+' questão(ões) cadastrada(s) para estas matérias. Cadastre pelo menos '+quantidade+'.');
        // Mantém os IDs das questões, em ordem de cadastro. Não duplica o banco.
        item={ id:db.id(), nome, materias, quantidade, tempo, questaoIds:pool.slice(0,quantidade).map(q=>q.id), criadoEm:new Date().toISOString() };
      }
      const tipo=questionForm?'questoes':'simulados';
      db.write(tipo,[...db.read(tipo),item]);
      form.reset();
      if (questionForm) form.querySelector('#materia').dispatchEvent(new Event('change'));
      status.textContent=(questionForm?'Questão':'Simulado')+' salvo com sucesso.';
      render();
    });
  });
  run(render);
})();
