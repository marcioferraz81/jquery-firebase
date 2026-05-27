//efetua logoff do usuário
function logout() {
    firebase.auth().signOut().then(() => window.location.href = "login.html");
}

//verifica se o usuário está logado e exibe o email do usuário
firebase.auth().onAuthStateChanged(function (user) {
    if (user && document.getElementById("userEmail")) {
        document.getElementById("userEmail").innerText = user.email;
    }
});