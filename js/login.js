//inicializa o Firebase
const auth = firebase.auth();

//efetua login do usuário
$("#login").click(function () {
    let email = $("#email").val();
    let senha = $("#senha").val();
    auth.signInWithEmailAndPassword(email, senha)
        .then(() => { window.location.href = "index.html"; })
        .catch(e => alert(e.message));
});

//efetua cadastro do usuário
$("#cadastro").click(function () {
    let email = $("#email").val();
    let senha = $("#senha").val();
    auth.createUserWithEmailAndPassword(email, senha)
        .then(() => alert("Usuário criado"))
        .catch(e => alert(e.message));
});