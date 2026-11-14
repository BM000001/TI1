(() => {
  "use strict";

  const CHAVE = "pontoedu_materias_v1";
  const AREAS = Object.freeze({
    exatas: "Exatas",
    humanas: "Humanas",
    linguagens: "Linguagens",
    natureza: "Ciências da Natureza",
    redacao: "Redação"
  });
  const TIPOS = Object.freeze({
    video: "Videoaula",
    resumo: "Resumo",
    pdf: "PDF",
    link: "Link complementar"
  });

  function ler() {
    let valor;
    try {
      valor = localStorage.getItem(CHAVE);
    } catch {
      throw new Error("Não foi possível acessar o LocalStorage. Verifique as permissões do navegador.");
    }
    if (valor === null) return [];
    try {
      const dados = JSON.parse(valor);
      if (!Array.isArray(dados)) throw new Error("Formato inesperado");
      return dados;
    } catch {
      throw new Error("Os dados locais estão inválidos. Faça uma cópia da chave '" + CHAVE + "' antes de corrigir.");
    }
  }

  function gravar(lista) {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(lista));
    } catch {
      throw new Error("Não foi possível salvar. O armazenamento pode estar cheio ou bloqueado.");
    }
  }

  function id() {
    return typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
  }

  function texto(valor, campo, limite = 3000, obrigatorio = true) {
    const limpo = String(valor ?? "").trim();
    if (obrigatorio && !limpo) throw new Error("Preencha o campo " + campo + ".");
    if (limpo.length > limite) throw new Error("O campo " + campo + " ultrapassa " + limite + " caracteres.");
    return limpo;
  }

  function endereco(valor) {
    const limpo = texto(valor, "link", 2000, false);
    if (!limpo) return "";
    let url;
    try {
      url = new URL(limpo, window.location.href);
    } catch {
      throw new Error("Informe um link válido.");
    }
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error("O link precisa usar HTTP ou HTTPS (ou um caminho relativo do projeto).");
    }
    return limpo;
  }

  function encontrarMateria(lista, materiaId) {
    const materia = lista.find(item => item.id === materiaId);
    if (!materia) throw new Error("Matéria não encontrada.");
    return materia;
  }

  function encontrarModulo(materia, moduloId) {
    const modulo = (materia.modulos || []).find(item => item.id === moduloId);
    if (!modulo) throw new Error("Módulo não encontrado.");
    return modulo;
  }

  function verificarDuplicidade(lista, nome, ignorarId = null) {
    const duplicado = lista.some(item => item.id !== ignorarId &&
      item.nome.trim().toLocaleLowerCase("pt-BR") === nome.toLocaleLowerCase("pt-BR"));
    if (duplicado) throw new Error("Já existe um cadastro com esse nome neste nível.");
  }

  function criarMateria(campos) {
    const lista = ler();
    const nome = texto(campos.nome, "nome da matéria", 120);
    const descricao = texto(campos.descricao, "descrição", 3000);
    if (!Object.hasOwn(AREAS, campos.area)) throw new Error("Selecione uma área de conhecimento válida.");
    verificarDuplicidade(lista, nome);
    const nova = { id: id(), nome, descricao, area: campos.area, modulos: [] };
    lista.push(nova);
    gravar(lista);
    return nova;
  }

  function editarMateria(materiaId, campos) {
    const lista = ler();
    const materia = encontrarMateria(lista, materiaId);
    const nome = texto(campos.nome, "nome da matéria", 120);
    const descricao = texto(campos.descricao, "descrição", 3000);
    if (!Object.hasOwn(AREAS, campos.area)) throw new Error("Selecione uma área de conhecimento válida.");
    verificarDuplicidade(lista, nome, materiaId);
    Object.assign(materia, { nome, descricao, area: campos.area });
    gravar(lista);
    return materia;
  }

  function excluirMateria(materiaId) {
    const lista = ler();
    encontrarMateria(lista, materiaId);
    gravar(lista.filter(item => item.id !== materiaId));
  }

  function criarModulo(materiaId, campos) {
    const lista = ler();
    const materia = encontrarMateria(lista, materiaId);
    const nome = texto(campos.nome, "nome do módulo", 120);
    const descricao = texto(campos.descricao, "descrição", 3000);
    if (!Array.isArray(materia.modulos)) materia.modulos = [];
    verificarDuplicidade(materia.modulos, nome);
    const novo = { id: id(), nome, descricao, materiais: [] };
    materia.modulos.push(novo);
    gravar(lista);
    return novo;
  }

  function editarModulo(materiaId, moduloId, campos) {
    const lista = ler();
    const materia = encontrarMateria(lista, materiaId);
    const modulo = encontrarModulo(materia, moduloId);
    const nome = texto(campos.nome, "nome do módulo", 120);
    const descricao = texto(campos.descricao, "descrição", 3000);
    verificarDuplicidade(materia.modulos, nome, moduloId);
    Object.assign(modulo, { nome, descricao });
    gravar(lista);
    return modulo;
  }

  function excluirModulo(materiaId, moduloId) {
    const lista = ler();
    const materia = encontrarMateria(lista, materiaId);
    encontrarModulo(materia, moduloId);
    materia.modulos = materia.modulos.filter(item => item.id !== moduloId);
    gravar(lista);
  }

  function validarMaterial(campos) {
    const titulo = texto(campos.titulo, "título do material", 150);
    const tipo = campos.tipo;
    if (!Object.hasOwn(TIPOS, tipo)) throw new Error("Selecione um tipo de material válido.");
    const descricao = texto(campos.descricao, "descrição do material", 1500, false);
    const conteudo = texto(campos.conteudo, "texto do resumo", 25000, false);
    const url = endereco(campos.url);
    if (tipo === "resumo" && !conteudo && !url) {
      throw new Error("Adicione o texto do resumo ou um link para ele.");
    }
    if (tipo !== "resumo" && !url) {
      throw new Error("Informe o link do material (pode ser o caminho de um PDF do projeto).");
    }
    return { titulo, tipo, descricao, conteudo: tipo === "resumo" ? conteudo : "", url };
  }

  function criarMaterial(materiaId, moduloId, campos) {
    const lista = ler();
    const modulo = encontrarModulo(encontrarMateria(lista, materiaId), moduloId);
    if (!Array.isArray(modulo.materiais)) modulo.materiais = [];
    const novo = { id: id(), ...validarMaterial(campos) };
    modulo.materiais.push(novo);
    gravar(lista);
    return novo;
  }

  function editarMaterial(materiaId, moduloId, materialId, campos) {
    const lista = ler();
    const modulo = encontrarModulo(encontrarMateria(lista, materiaId), moduloId);
    const material = (modulo.materiais || []).find(item => item.id === materialId);
    if (!material) throw new Error("Material não encontrado.");
    Object.assign(material, validarMaterial(campos));
    gravar(lista);
    return material;
  }

  function excluirMaterial(materiaId, moduloId, materialId) {
    const lista = ler();
    const modulo = encontrarModulo(encontrarMateria(lista, materiaId), moduloId);
    if (!(modulo.materiais || []).some(item => item.id === materialId)) {
      throw new Error("Material não encontrado.");
    }
    modulo.materiais = modulo.materiais.filter(item => item.id !== materialId);
    gravar(lista);
  }

  window.PontoEduConteudos = Object.freeze({
    CHAVE, AREAS, TIPOS, ler, criarMateria, editarMateria, excluirMateria,
    criarModulo, editarModulo, excluirModulo,
    criarMaterial, editarMaterial, excluirMaterial
  });
})();
