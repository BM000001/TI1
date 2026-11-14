document.addEventListener("DOMContentLoaded", () => {
    const usuarioLogadoJson = localStorage.getItem("pontoedu_usuario_logado");

    if (!usuarioLogadoJson) {
        alert("Acesso negado! Você precisa fazer login para acessar esta página.");
        window.location.href = "login.html";
        return; 
    }
    const usuarioLogado = JSON.parse(usuarioLogadoJson);
    if (usuarioLogado.perfil !== "admin") {
        alert("Acesso restrito! Esta página é exclusiva para administradores.");
        window.location.href = "cronograma.html";
        return;
    }
    
    console.log("Bem-vindo ao painel administrativo, " + usuarioLogado.nome);
});