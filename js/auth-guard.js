//verifica se o usuário está logado, caso contrário redireciona para a página de login
firebase.auth().onAuthStateChanged(function (user) {
    if (!user) {
        window.location.href = "login.html";
    } else {
        document.body.style.display = "block";
    }
});