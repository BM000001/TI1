console.log('TI1 — aplicação carregada.');

document.addEventListener("DOMContentLoaded", () => {
    const botaoSair = document.getElementById("botao-sair");
    const paginaAtual = window.location.pathname;

    if (botaoSair) {
        botaoSair.addEventListener("click", (evento) => {
            evento.preventDefault();
            localStorage.removeItem("pontoedu_usuario_logado");
            window.location.href = "login.html";
        });
    }

    let nome = "Administrador";
    let email = "administrador@email"
    let senha = "123456"
    let perfil = "admin"
    let usuarios = JSON.parse(localStorage.getItem("pontoedu_usuarios")) || [];
    const admExiste = usuarios.some(user => user.email === email);
    if (!admExiste) {
        const novoUsuario = { nome, email, senha, perfil };
        usuarios.push(novoUsuario);
        localStorage.setItem("pontoedu_usuarios", JSON.stringify(usuarios));
    }
    nome = "Estudante";
    email = "estudante@email"
    senha = "123456"
    perfil = "estudante"
    const estudanteExiste = usuarios.some(user => user.email === email);
    if (!estudanteExiste) {
        const novoUsuario = { nome, email, senha, perfil };
        usuarios.push(novoUsuario);
        localStorage.setItem("pontoedu_usuarios", JSON.stringify(usuarios));
    }

    
    // MATÉRIAS PADRÃO DO SISTEMA
    const chaveMaterias = "pontoedu_materias_v1";
    const chaveExemplosCarregados = "pontoedu_exemplos_carregados_v1";

    if (localStorage.getItem(chaveExemplosCarregados) !== "true") {
        const criarModuloExemplo = (
            id, nome, descricao, resumo, pdf, link, tipo = "link"
        ) => ({
            id,
            nome,
            descricao,
            materiais: [
                {
                    id: `${id}-resumo`,
                    titulo: `Resumo: ${nome}`,
                    tipo: "resumo",
                    descricao: "Resumo para revisão do ENEM.",
                    conteudo: resumo,
                    url: ""
                },
                {
                    id: `${id}-pdf`,
                    titulo: `Apostila: ${nome}`,
                    tipo: "pdf",
                    descricao: "Apostila em PDF.",
                    conteudo: "",
                    url: `assets/materiais/${pdf}`
                },
                {
                    id: `${id}-complemento`,
                    titulo: `${tipo === "video" ? "Videoaula" : "Material complementar"}: ${nome}`,
                    tipo,
                    descricao: "Conteúdo complementar para estudo.",
                    conteudo: "",
                    url: link
                }
            ]
        });

        const materiasPadrao = [
            {
                id: "demo-matematica",
                nome: "Matemática",
                descricao: "Conteúdos fundamentais de Matemática para o ENEM.",
                area: "exatas",
                modulos: [
                    criarModuloExemplo(
                        "demo-mat-razao",
                        "Razão e Proporção",
                        "Razão, proporção e regra de três.",
                        "Razão compara duas grandezas. Proporção é uma igualdade entre razões. A regra de três permite encontrar valores desconhecidos em situações proporcionais.",
                        "demo-mat-razao-proporcao.pdf",
                        "https://www.youtube.com/watch?v=DH2XX31xNEI",
                        "video"
                    ),
                    criarModuloExemplo(
                        "demo-mat-estatistica",
                        "Estatística Básica",
                        "Média, mediana e moda.",
                        "A média é a soma dos valores dividida pela quantidade. A mediana é o valor central dos dados ordenados. A moda é o valor mais frequente.",
                        "demo-mat-estatistica.pdf",
                        "https://www.youtube.com/watch?v=ZnOA9RdmTTU",
                        "video"
                    ),
                    criarModuloExemplo(
                        "demo-mat-funcao",
                        "Função do 1º Grau",
                        "Função afim e interpretação de gráficos.",
                        "Uma função do primeiro grau pode ser escrita como f(x) = ax + b, com a diferente de zero. Seu gráfico é uma reta.",
                        "demo-mat-funcao-afim.pdf",
                        "https://pt.khanacademy.org/math/algebra-basics"
                    )
                ]
            },
            {
                id: "demo-redacao",
                nome: "Redação",
                descricao: "Produção textual e argumentação para o ENEM.",
                area: "redacao",
                modulos: [
                    criarModuloExemplo(
                        "demo-red-estrutura",
                        "Estrutura da Redação",
                        "Introdução, desenvolvimento e conclusão.",
                        "A redação dissertativo-argumentativa apresenta uma tese na introdução, desenvolve argumentos e conclui com uma proposta de intervenção.",
                        "demo-red-estrutura.pdf",
                        "https://www.youtube.com/watch?v=ZtccVo9zYn8",
                        "video"
                    ),
                    criarModuloExemplo(
                        "demo-red-argumentacao",
                        "Argumentação e Repertório",
                        "Construção de argumentos e repertório sociocultural.",
                        "Os argumentos precisam sustentar a tese com explicações, exemplos e repertório pertinente ao tema.",
                        "demo-red-argumentacao.pdf",
                        "https://www.gov.br/inep/pt-br/centrais-de-conteudo/acervo-linha-editorial/publicacoes-institucionais/avaliacoes-e-exames-da-educacao-basica/a-redacao-do-enem-cartilha-do-a-participante/"
                    ),
                    criarModuloExemplo(
                        "demo-red-intervencao",
                        "Proposta de Intervenção",
                        "Como elaborar a conclusão da redação.",
                        "Uma proposta de intervenção deve conter uma ação, um agente responsável, um meio de execução, uma finalidade e detalhamento.",
                        "demo-red-intervencao.pdf",
                        "https://www.youtube.com/watch?v=isho55eUSwo",
                        "video"
                    )
                ]
            },
            {
                id: "demo-historia",
                nome: "História do Brasil",
                descricao: "Principais períodos da História brasileira.",
                area: "humanas",
                modulos: [
                    criarModuloExemplo(
                        "demo-hist-colonia",
                        "Brasil Colônia",
                        "Colonização e economia colonial.",
                        "O Brasil colonial foi marcado pela colonização portuguesa, produção agroexportadora, escravidão e diferentes formas de resistência.",
                        "demo-hist-colonia.pdf",
                        "https://www.youtube.com/watch?v=p6IxQbme1pI",
                        "video"
                    ),
                    criarModuloExemplo(
                        "demo-hist-imperio",
                        "Brasil Império",
                        "Independência e período imperial.",
                        "O período imperial começou em 1822 e terminou em 1889. Incluiu o Primeiro Reinado, o Período Regencial e o Segundo Reinado.",
                        "demo-hist-imperio.pdf",
                        "https://bndigital.bn.gov.br/"
                    ),
                    criarModuloExemplo(
                        "demo-hist-republica",
                        "República Brasileira",
                        "Proclamação da República e transformações políticas.",
                        "A República foi proclamada em 1889. A história republicana brasileira inclui disputas políticas, transformações econômicas e ampliação dos direitos sociais.",
                        "demo-hist-republica.pdf",
                        "https://bndigital.bn.gov.br/"
                    )
                ]
            }
        ];
        // Exemplos apenas na primeira inicialização; nunca sobrescrever cadastros existentes.
        if (localStorage.getItem(chaveMaterias) === null) {
            localStorage.setItem(chaveMaterias, JSON.stringify(materiasPadrao));
            console.log("Matérias padrão cadastradas com sucesso!");
        }
        localStorage.setItem(chaveExemplosCarregados, "true");
    }


    const ehPaginaPublica = paginaAtual.includes("login.html") || paginaAtual.includes("cadastro.html");
    if (!ehPaginaPublica) {
        const usuarioLogadoJson = localStorage.getItem("pontoedu_usuario_logado");
        if (!usuarioLogadoJson) {
            alert("Acesso negado! Você precisa fazer login para acessar esta página.");
            window.location.href = "login.html";
        }
    }

    // Somente configurações. A redação também tinha action="cronograma.html".
    const formularioConfiguracoes = paginaAtual.includes('configuracoes.html')
        ? document.querySelector('form[action="cronograma.html"]') : null;

    if (formularioConfiguracoes) {
        const objetivo = document.getElementById("goal");
        const horas = document.getElementById("hours");
        const materias = [
            ...formularioConfiguracoes.querySelectorAll(
                ".checkbox-grid label"
            )
        ];
        const usuarioLogado = JSON.parse(
            localStorage.getItem("pontoedu_usuario_logado")
        );
        if (!usuarioLogado || !usuarioLogado.email) {
            console.error("Usuário não identificado.");
            return;
        }
        const emailUsuario = usuarioLogado.email;
        const chavePreferencias = "pontoedu_preferencias";
        const todasPreferencias = JSON.parse(
            localStorage.getItem(chavePreferencias)
        ) || {};

        const preferenciasUsuario = todasPreferencias[emailUsuario];

        if (preferenciasUsuario) {
            objetivo.value = preferenciasUsuario.objetivo;
            horas.value = String(preferenciasUsuario.horasDiarias);

            materias.forEach(label => {
                const checkbox = label.querySelector("input");
                const nomeMateria = label.textContent.trim();
                checkbox.checked =
                    preferenciasUsuario.materiasFoco.includes(nomeMateria);
            });
        }

        formularioConfiguracoes.addEventListener("submit", (evento) => {
            evento.preventDefault();
            const materiasSelecionadas = materias
                .filter(label => label.querySelector("input").checked)
                .map(label => label.textContent.trim());
            const novasPreferencias = {
                objetivo: objetivo.value,
                horasDiarias: Number(horas.value),
                materiasFoco: materiasSelecionadas
            };

            try {
                const preferenciasSalvas = JSON.parse(
                    localStorage.getItem(chavePreferencias)
                ) || {};
                preferenciasSalvas[emailUsuario] = novasPreferencias;
                localStorage.setItem(
                    chavePreferencias,
                    JSON.stringify(preferenciasSalvas)
                );
                console.log("Preferências salvas:", novasPreferencias);
                window.location.href = "cronograma.html";
            } catch (erro) {
                console.error("Erro ao salvar preferências:", erro);
                alert("Não foi possível salvar suas preferências.");
            }
        });
    }
});