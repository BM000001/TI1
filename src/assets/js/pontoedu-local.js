/* Dados locais para exercícios e simulados do PontoEdu. Compartilha dados na MESMA origem do navegador. */
(function () {
  'use strict';
  const KEYS = Object.freeze({ questoes: 'pontoedu.questoes', simulados: 'pontoedu.simulados', exercicios: 'pontoedu.respostasExercicios', tentativas: 'pontoedu.tentativasSimulados' });
  const materias = Object.freeze({ matematica:'Matemática', portugues:'Língua Portuguesa', historia:'História', biologia:'Biologia', fisica:'Física', geografia:'Geografia' });
  const letras = Object.freeze(['A','B','C','D']);
  function normalizeMateria(value) { return String(value || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function read(type) {
    const value = localStorage.getItem(KEYS[type]);
    if (!value) return [];
    const array = JSON.parse(value);
    if (!Array.isArray(array)) throw new Error('Dados inválidos em ' + KEYS[type] + '.');
    return array;
  }
  function write(type, value) { localStorage.setItem(KEYS[type], JSON.stringify(value)); }
  function id() {
    return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
  }
  function validQuestion(q) {
    return q && typeof q.id === 'string' && q.enunciado && Array.isArray(q.alternativas)
      && q.alternativas.length === 4 && q.alternativas.every(x => typeof x === 'string' && x.trim())
      && letras.includes(q.correta) && !!materias[normalizeMateria(q.materia)];
  }
  function availableQuestions() { return read('questoes').filter(validQuestion); }
  function findSimulado(simuladoId) { return read('simulados').find(s => s.id === simuladoId); }
  window.PontoEduLocal = Object.freeze({ KEYS, materias, letras, normalizeMateria, read, write, id, validQuestion, availableQuestions, findSimulado });
})();
