/* PontoEdu: controlador das telas de matérias, módulos e materiais. */
(() => {
  "use strict";

  const D = window.PontoEduConteudos;
  if (!D) throw new Error("Carregue conteudos-storage.js antes de conteudos-ui.js.");
  const parametros = new URLSearchParams(window.location.search);
  const materiaId = parametros.get("materiaId");
  const moduloId = parametros.get("moduloId");
  const materialId = parametros.get("materialId");

  function pagina(nome, ids = {}) {
    const busca = new URLSearchParams();
    Object.entries(ids).forEach(([chave, valor]) => { if (valor) busca.set(chave, valor); });
    const parte = busca.toString();
    return nome + (parte ? "?" + parte : "");
  }

  function el(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe) elemento.className = classe;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  }

  function link(texto, destino, classe = "pd-link") {
    const a = el("a", classe, texto);
    a.href = destino;
    return a;
  }

  function botao(texto, acao, id, aviso) {
    const b = el("button", "pd-acao", texto);
    b.type = "button";
    b.dataset.acao = acao;
    b.dataset.id = id;
    b.setAttribute("aria-label", aviso || texto);
    return b;
  }

  function mensagem(texto, tipo = "erro") {
    const alvo = document.getElementById("pd-mensagem");
    if (!alvo) return;
    alvo.textContent = texto;
    alvo.className = "pd-mensagem pd-" + tipo;
    alvo.hidden = !texto;
  }

  function vazio(texto, destino, rotulo) {
    const bloco = el("div", "pd-vazio");
    bloco.append(el("p", "", texto));
    if (destino) bloco.append(link(rotulo, destino, "pd-link pd-link-destaque"));
    return bloco;
  }

  function limpar(elemento) { elemento.replaceChildren(); }

  function localizar() {
    const materia = D.ler().find(item => item.id === materiaId);
    if (!materia) throw new Error("A matéria informada não existe ou foi excluída.");
    const modulo = (materia.modulos || []).find(item => item.id === moduloId);
    if (moduloId && !modulo) throw new Error("O módulo informado não existe ou foi excluído.");
    return { materia, modulo };
  }

  function mostrarErroDeRota(erro) {
    mensagem(erro.message);
    document.querySelectorAll("[data-requer-registro]").forEach(elemento => elemento.hidden = true);
  }

  function dentroFormulario(id, preparar, salvar, voltar) {
    const form = document.getElementById(id);
    if (!form) return;
    try { preparar(); } catch (erro) { mostrarErroDeRota(erro); form.hidden = true; return; }
    form.addEventListener("submit", evento => {
      evento.preventDefault();
      if (!form.reportValidity()) return;
      try {
        const destino = salvar();
        window.location.assign(destino || voltar);
      } catch (erro) {
        mensagem(erro.message);
      }
    });
  }

  function listaMateriasAdmin() {
    const container = document.getElementById("lista-materias");
    const renderizar = () => {
      const materias = D.ler();
      limpar(container);
      if (!materias.length) {
        container.append(vazio("Nenhuma matéria cadastrada. Comece adicionando uma disciplina.", "cadastro-materia.html", "Cadastrar matéria"));
        return;
      }
      materias.forEach(materia => {
        const card = el("article", "subject-card pd-card");
        const dados = el("div", "dados-materia");
        dados.append(el("span", "badge", D.AREAS[materia.area] || materia.area));
        dados.append(el("h3", "", materia.nome));
        dados.append(el("p", "pd-descricao", materia.descricao));
        const n = (materia.modulos || []).length;
        dados.append(el("p", "pd-contagem", n + (n === 1 ? " módulo cadastrado" : " módulos cadastrados")));
        const acoes = el("div", "action-links pd-acoes");
        acoes.append(link("Gerenciar módulos", pagina("materia.html", { materiaId: materia.id })));
        acoes.append(link("Editar", pagina("cadastro-materia.html", { materiaId: materia.id })));
        acoes.append(botao("Excluir", "excluir-materia", materia.id, "Excluir matéria " + materia.nome));
        card.append(dados, acoes);
        container.append(card);
      });
    };
    renderizar();
    container.addEventListener("click", evento => {
      const b = evento.target.closest('[data-acao="excluir-materia"]');
      if (!b) return;
      try {
        const materia = D.ler().find(m => m.id === b.dataset.id);
        if (!materia) throw new Error("Matéria não encontrada.");
        if (!window.confirm('Excluir "' + materia.nome + '" e TODOS os seus módulos e materiais? Esta ação não pode ser desfeita.')) return;
        D.excluirMateria(materia.id);
        mensagem("Matéria excluída.", "sucesso");
        renderizar();
      } catch (erro) { mensagem(erro.message); }
    });
    window.addEventListener("storage", e => { if (e.key === D.CHAVE) renderizar(); });
  }

  function formularioMateria() {
    const editar = Boolean(materiaId);
    dentroFormulario("form-materia", () => {
      if (!editar) return;
      const materia = D.ler().find(item => item.id === materiaId);
      if (!materia) throw new Error("Matéria não encontrada para edição.");
      document.getElementById("titulo-form").textContent = "Editar matéria";
      document.getElementById("materia").value = materia.nome;
      document.getElementById("descricao").value = materia.descricao;
      document.getElementById("area").value = materia.area;
      document.getElementById("salvar-form").textContent = "Salvar alterações";
    }, () => {
      const campos = {
        nome: document.getElementById("materia").value,
        descricao: document.getElementById("descricao").value,
        area: document.getElementById("area").value
      };
      if (editar) D.editarMateria(materiaId, campos);
      else D.criarMateria(campos);
      return "materias-adm.html";
    }, "materias-adm.html");
  }

  function listaModulosAdmin() {
    const container = document.getElementById("lista-modulos");
    const renderizar = () => {
      const { materia } = localizar();
      document.getElementById("nome-materia").textContent = materia.nome;
      document.getElementById("descricao-materia").textContent = materia.descricao;
      document.getElementById("adicionar-modulo").href = pagina("cadastro-modulo.html", { materiaId });
      limpar(container);
      if (!(materia.modulos || []).length) {
        container.append(vazio("Nenhum módulo cadastrado nesta matéria.", pagina("cadastro-modulo.html", { materiaId }), "Cadastrar módulo"));
        return;
      }
      materia.modulos.forEach((modulo, indice) => {
        const card = el("article", "content-item pd-card");
        const info = el("div", "content-info");
        info.append(el("h4", "", `Módulo ${indice + 1}: ${modulo.nome}`));
        info.append(el("p", "pd-descricao", modulo.descricao));
        const qtd = (modulo.materiais || []).length;
        info.append(el("p", "pd-contagem", qtd + (qtd === 1 ? " material" : " materiais")));
        const acoes = el("div", "botoes pd-acoes");
        acoes.append(link("Ver materiais", pagina("modulo.html", { materiaId, moduloId: modulo.id })));
        acoes.append(link("Editar", pagina("cadastro-modulo.html", { materiaId, moduloId: modulo.id })));
        acoes.append(botao("Excluir", "excluir-modulo", modulo.id, "Excluir módulo " + modulo.nome));
        card.append(info, acoes);
        container.append(card);
      });
    };
    try { renderizar(); } catch (erro) { mostrarErroDeRota(erro); return; }
    container.addEventListener("click", evento => {
      const b = evento.target.closest('[data-acao="excluir-modulo"]');
      if (!b) return;
      try {
        const { materia } = localizar();
        const modulo = materia.modulos.find(item => item.id === b.dataset.id);
        if (!modulo) throw new Error("Módulo não encontrado.");
        if (!window.confirm('Excluir "' + modulo.nome + '" e todos os seus materiais?')) return;
        D.excluirModulo(materiaId, modulo.id);
        mensagem("Módulo excluído.", "sucesso");
        renderizar();
      } catch (erro) { mensagem(erro.message); }
    });
    window.addEventListener("storage", e => { if (e.key === D.CHAVE) { try { renderizar(); } catch (erro) { mostrarErroDeRota(erro); } } });
  }

  function formularioModulo() {
    const editar = Boolean(moduloId);
    dentroFormulario("form-modulo", () => {
      const { materia, modulo } = localizar();
      document.getElementById("voltar-modulo").href = pagina("materia.html", { materiaId });
      document.getElementById("subtitulo-form").textContent = "Matéria: " + materia.nome;
      if (!editar) return;
      document.getElementById("titulo-form").textContent = "Editar módulo";
      document.getElementById("modulo").value = modulo.nome;
      document.getElementById("descricao").value = modulo.descricao;
      document.getElementById("salvar-form").textContent = "Salvar alterações";
    }, () => {
      const campos = { nome: document.getElementById("modulo").value, descricao: document.getElementById("descricao").value };
      if (editar) D.editarModulo(materiaId, moduloId, campos);
      else D.criarModulo(materiaId, campos);
      return pagina("materia.html", { materiaId });
    });
  }

  function listaMateriaisAdmin() {
    const container = document.getElementById("lista-materiais");
    const renderizar = () => {
      const { materia, modulo } = localizar();
      if (!modulo) throw new Error("Informe um módulo válido.");
      document.getElementById("nome-modulo").textContent = modulo.nome;
      document.getElementById("descricao-modulo").textContent = modulo.descricao;
      document.getElementById("voltar-materia").href = pagina("materia.html", { materiaId });
      document.getElementById("adicionar-material").href = pagina("cadastro-material.html", { materiaId, moduloId });
      document.getElementById("trilha-modulo").textContent = materia.nome + " / " + modulo.nome;
      limpar(container);
      if (!(modulo.materiais || []).length) {
        container.append(vazio("Este módulo ainda não possui materiais.", pagina("cadastro-material.html", { materiaId, moduloId }), "Adicionar material"));
        return;
      }
      modulo.materiais.forEach(material => {
        const card = el("article", "content-item pd-card");
        const info = el("div", "content-info");
        info.append(el("span", "pd-tipo", D.TIPOS[material.tipo] || material.tipo));
        info.append(el("h4", "", material.titulo));
        if (material.descricao) info.append(el("p", "pd-descricao", material.descricao));
        const acoes = el("div", "botoes pd-acoes");
        acoes.append(link("Visualizar", pagina("estudo-modulo.html", { materiaId, moduloId }) + "#material-" + encodeURIComponent(material.id)));
        acoes.append(link("Editar", pagina("cadastro-material.html", { materiaId, moduloId, materialId: material.id })));
        acoes.append(botao("Excluir", "excluir-material", material.id, "Excluir material " + material.titulo));
        card.append(info, acoes);
        container.append(card);
      });
    };
    try { renderizar(); } catch (erro) { mostrarErroDeRota(erro); return; }
    container.addEventListener("click", evento => {
      const b = evento.target.closest('[data-acao="excluir-material"]');
      if (!b) return;
      try {
        const { modulo } = localizar();
        const material = modulo.materiais.find(item => item.id === b.dataset.id);
        if (!material) throw new Error("Material não encontrado.");
        if (!window.confirm('Excluir o material "' + material.titulo + '"?')) return;
        D.excluirMaterial(materiaId, moduloId, material.id);
        mensagem("Material excluído.", "sucesso");
        renderizar();
      } catch (erro) { mensagem(erro.message); }
    });
    window.addEventListener("storage", e => { if (e.key === D.CHAVE) { try { renderizar(); } catch (erro) { mostrarErroDeRota(erro); } } });
  }

  function formularioMaterial() {
    const editar = Boolean(materialId);
    const tipo = document.getElementById("tipo");
    const blocoResumo = document.getElementById("bloco-resumo");
    const campoUrl = document.getElementById("url");
    const textoAjuda = document.getElementById("ajuda-link");
    const alternarCampos = () => {
      const resumo = tipo.value === "resumo";
      blocoResumo.hidden = !resumo;
      campoUrl.required = !resumo;
      textoAjuda.textContent = resumo
        ? "Opcional se preencher o texto do resumo. Pode apontar para um arquivo ou site."
        : "Obrigatório. Use https://... ou um caminho do projeto, como assets/materiais/resumo.pdf";
    };
    tipo.addEventListener("change", alternarCampos);
    dentroFormulario("form-material", () => {
      const { materia, modulo } = localizar();
      if (!modulo) throw new Error("Módulo não encontrado.");
      document.getElementById("voltar-material").href = pagina("modulo.html", { materiaId, moduloId });
      document.getElementById("subtitulo-form").textContent = materia.nome + " / " + modulo.nome;
      if (editar) {
        const material = (modulo.materiais || []).find(item => item.id === materialId);
        if (!material) throw new Error("Material não encontrado para edição.");
        document.getElementById("titulo-form").textContent = "Editar material";
        document.getElementById("titulo").value = material.titulo;
        document.getElementById("tipo").value = material.tipo;
        document.getElementById("descricao").value = material.descricao || "";
        document.getElementById("url").value = material.url || "";
        document.getElementById("conteudo").value = material.conteudo || "";
        document.getElementById("salvar-form").textContent = "Salvar alterações";
      }
      alternarCampos();
    }, () => {
      const campos = {
        titulo: document.getElementById("titulo").value,
        tipo: tipo.value,
        descricao: document.getElementById("descricao").value,
        url: campoUrl.value,
        conteudo: document.getElementById("conteudo").value
      };
      if (editar) D.editarMaterial(materiaId, moduloId, materialId, campos);
      else D.criarMaterial(materiaId, moduloId, campos);
      return pagina("modulo.html", { materiaId, moduloId });
    });
    alternarCampos();
  }

  function listaMateriasAluno() {
    const container = document.getElementById("lista-materias");
    const materias = D.ler();
    limpar(container);
    if (!materias.length) { container.append(vazio("Ainda não há matérias disponíveis.")); return; }
    materias.forEach(materia => {
      const card = el("article", "subject-card pd-card");
      card.append(el("span", "badge", D.AREAS[materia.area] || materia.area));
      card.append(el("h3", "", materia.nome));
      card.append(el("p", "pd-descricao", materia.descricao));
      const n = (materia.modulos || []).length;
      card.append(el("p", "pd-contagem", n + (n === 1 ? " módulo disponível" : " módulos disponíveis")));
      card.append(link("Acessar matéria", pagina("estudo-materia.html", { materiaId }), "pd-link pd-link-destaque"));
      container.append(card);
    });
  }

  function listaModulosAluno() {
    const { materia } = localizar();
    const container = document.getElementById("lista-modulos");
    document.getElementById("nome-materia").textContent = materia.nome;
    document.getElementById("descricao-materia").textContent = materia.descricao;
    limpar(container);
    if (!(materia.modulos || []).length) { container.append(vazio("Esta matéria ainda não possui módulos.")); return; }
    materia.modulos.forEach((modulo, indice) => {
      const card = el("article", "content-item pd-card");
      card.append(el("h3", "", `Módulo ${indice + 1}: ${modulo.nome}`));
      card.append(el("p", "pd-descricao", modulo.descricao));
      const n = (modulo.materiais || []).length;
      card.append(el("p", "pd-contagem", n + (n === 1 ? " material disponível" : " materiais disponíveis")));
      card.append(link("Acessar módulo", pagina("estudo-modulo.html", { materiaId, moduloId: modulo.id }), "pd-link pd-link-destaque"));
      container.append(card);
    });
  }

  function idYoutube(texto) {
    if (!texto) return null;
    try {
      const url = new URL(texto, window.location.href);
      const hostname = url.hostname.toLowerCase();
      let codigo = null;
      if (hostname === "youtu.be" || hostname === "www.youtu.be") codigo = url.pathname.split("/")[1];
      if (["youtube.com", "www.youtube.com", "m.youtube.com", "www.youtube-nocookie.com", "youtube-nocookie.com"].includes(hostname)) {
        if (url.pathname === "/watch") codigo = url.searchParams.get("v");
        else if (/^\/(embed|shorts|live)\//.test(url.pathname)) codigo = url.pathname.split("/")[2];
      }
      return /^[\w-]{11}$/.test(codigo || "") ? codigo : null;
    } catch { return null; }
  }

  function renderizarMaterial(material) {
    const artigo = el("article", "pd-material pd-card");
    artigo.id = "material-" + material.id;
    artigo.append(el("span", "pd-tipo", D.TIPOS[material.tipo] || material.tipo));
    artigo.append(el("h3", "", material.titulo));
    if (material.descricao) artigo.append(el("p", "pd-descricao", material.descricao));
    if (material.tipo === "resumo" && material.conteudo) {
      artigo.append(el("div", "pd-resumo", material.conteudo));
    }
    const endereco = material.url || "";
    if (endereco) {
      const codigo = material.tipo === "video" ? idYoutube(endereco) : null;
      if (codigo) {
        const frame = el("iframe", "pd-video");
        frame.src = "https://www.youtube-nocookie.com/embed/" + codigo;
        frame.title = "Videoaula: " + material.titulo;
        frame.loading = "lazy";
        frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        frame.allowFullscreen = true;
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        artigo.append(frame);
      }
      const destino = new URL(endereco, window.location.href);
      if (["https:", "http:"].includes(destino.protocol)) {
        const a = link(material.tipo === "pdf" ? "Abrir PDF" : material.tipo === "video" ? "Abrir videoaula" : "Abrir material", destino.href, "pd-link pd-link-destaque");
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        artigo.append(a);
      }
    }
    return artigo;
  }

  function materiaisAluno() {
    const { materia, modulo } = localizar();
    if (!modulo) throw new Error("Módulo não encontrado.");
    const container = document.getElementById("lista-materiais");
    document.getElementById("nome-modulo").textContent = modulo.nome;
    document.getElementById("descricao-modulo").textContent = modulo.descricao;
    document.getElementById("trilha-modulo").textContent = materia.nome + " / " + modulo.nome;
    document.getElementById("voltar-materia").href = pagina("estudo-materia.html", { materiaId });
    limpar(container);
    if (!(modulo.materiais || []).length) { container.append(vazio("Ainda não há materiais publicados neste módulo.")); return; }
    modulo.materiais.forEach(material => container.append(renderizarMaterial(material)));
    if (window.location.hash) {
      const alvo = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (alvo) requestAnimationFrame(() => alvo.scrollIntoView({ block: "start" }));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const tipoPagina = document.body.dataset.pagina;
    if (!tipoPagina) return;
    // UX de autorização compatível com o esquema atual; não substitui segurança de servidor.
    if (tipoPagina.startsWith("admin-")) {
      let usuario = null;
      try { usuario = JSON.parse(localStorage.getItem("pontoedu_usuario_logado")); } catch { /* login inválido */ }
      if (!usuario || usuario.perfil !== "admin") {
        window.location.replace(usuario ? "materias.html" : "login.html");
        return;
      }
    }
    const rotas = {
      "admin-materias": listaMateriasAdmin,
      "admin-form-materia": formularioMateria,
      "admin-modulos": listaModulosAdmin,
      "admin-form-modulo": formularioModulo,
      "admin-materiais": listaMateriaisAdmin,
      "admin-form-material": formularioMaterial,
      "aluno-materias": listaMateriasAluno,
      "aluno-modulos": listaModulosAluno,
      "aluno-materiais": materiaisAluno
    };
    try { if (rotas[tipoPagina]) rotas[tipoPagina](); }
    catch (erro) { mostrarErroDeRota(erro); }
  });
})();
