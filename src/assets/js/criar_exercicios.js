const opcoesPorMateria = {
  matematica: ['Álgebra', 'Geometria', 'Trigonometria'],
  portugues: ['Interpretação de Texto', 'Gramática', 'Redação'],
  historia: ['Idade Média', 'Brasil Império', 'Revolução Francesa'],
  biologia: ['Células', 'Genética', 'Ecologia'],
  fisica: ['Movimento', 'Eletricidade', 'Energia'],
  geografia: ['Mapas', 'Climas', 'Urbanização']
};
const selectMateria = document.getElementById('materia');
const selectConteudo = document.getElementById('produto');
if (selectMateria && selectConteudo) {
  function atualizarConteudos() {
    const lista = opcoesPorMateria[selectMateria.value] || [];
    selectConteudo.replaceChildren();
    const vazio = document.createElement('option');
    vazio.value = ''; vazio.textContent = 'Selecione o conteúdo';
    selectConteudo.append(vazio);
    for (const item of lista) {
      const option = document.createElement('option');
      option.value = item.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g,'-');
      option.textContent = item;
      selectConteudo.append(option);
    }
    selectConteudo.disabled = !lista.length;
  }
  selectMateria.addEventListener('change', atualizarConteudos);
  atualizarConteudos();
}
