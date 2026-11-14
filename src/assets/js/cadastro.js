document.addEventListener("DOMContentLoaded", () => {
    const formCadastro = document.getElementById("form-cadastro");

    if (formCadastro) {
        formCadastro.addEventListener("submit", (evento) => {
            evento.preventDefault();

            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim().toLowerCase();
            const senha = document.getElementById("password").value;
            const perfil = document.getElementById("perfil").value;

            let usuarios = JSON.parse(localStorage.getItem("pontoedu_usuarios")) || [];

            const usuarioExiste = usuarios.some(user => user.email === email);
            if (usuarioExiste) {
                alert("Este e-mail já está cadastrado. Tente fazer login.");
                return;
            }

            const novoUsuario = { nome, email, senha, perfil };

            usuarios.push(novoUsuario);
            localStorage.setItem("pontoedu_usuarios", JSON.stringify(usuarios));

            localStorage.setItem("pontoedu_usuario_logado", JSON.stringify(novoUsuario));

            alert("Cadastro realizado com sucesso!");

            if (perfil === "admin") {
                window.location.href = "materias-adm.html";
            } else {
                window.location.href = "cronograma.html";
            }
        });
    }
});