document.addEventListener("DOMContentLoaded", () => {
    const formLogin = document.getElementById("form-login");

    if (formLogin) {
        formLogin.addEventListener("submit", (evento) => {
            evento.preventDefault();

            const emailInput = document.getElementById("email").value.trim().toLowerCase();
            const senhaInput = document.getElementById("senha").value;

            const usuarios = JSON.parse(localStorage.getItem("pontoedu_usuarios")) || [];

            const usuarioEncontrado = usuarios.find(
                user => user.email === emailInput && user.senha === senhaInput
            );

            if (usuarioEncontrado) {
                localStorage.setItem("pontoedu_usuario_logado", JSON.stringify(usuarioEncontrado));
                if (usuarioEncontrado.perfil === "admin") {
                    window.location.href = "materias-adm.html";
                } else {
                    window.location.href = "cronograma.html";
                }
            } else {
                const usuarioEncontrado = usuarios.find(
                    user => user.email === emailInput
                );
                if (usuarioEncontrado) {
                    alert("Senha incorreta.");
                }
                else {
                    alert("Usuário não cadastrado no sistema.")
                }
            }
        });
    }
});