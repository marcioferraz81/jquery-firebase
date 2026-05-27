const ref = db.ref("clientes");

// Variável para controlar edição
let idcapturado = null;
$("#cancelar").hide();

$("#salvar").click(function () {
    let nome = $("#nome").val().toUpperCase();
    let email = $("#email").val().toLowerCase();

    if (nome === "" || email === "") {
        alert("Preencha todos os campos!");
        cancelar();
        return;
    }

    // Se estiver editando → UPDATE
    if (idcapturado) {
        ref.child(idcapturado).update({ nome, email });
        idcapturado = null;
        cancelar();
        $("#salvar").text("Salvar");
    } else {
        // INSERT
        ref.push({ nome, email });
    }

    limpar();
});

// Atualiza tabela em tempo real
ref.on("value", dados_tabela => {
    $("#lista").empty();

    dados_tabela.forEach(registro => {
        let reg = registro.val();
        let id = registro.key;

        $("#lista").append(`
            <tr>
                <td>${reg.nome}</td>
                <td>${reg.email}</td>
                <td>
                   <button class="btn btn-warning btn-sm" onclick="editar('${id}', '${reg.nome}', '${reg.email}')">
                        <i class="bi bi-pencil"></i>
                    </button>

                    <button class="btn btn-danger btn-sm" onclick="excluir('${id}')">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `);
    });
});

// Função EDITAR
function editar(id, nome, email) {
    $("#nome").val(nome);
    $("#email").val(email);

    idcapturado = id;

    $("#cancelar").show();

    $("#salvar")
        .text("Atualizar")
        .removeClass("btn-primary")
        .addClass("btn-success");

    $("#status").text("Editando registro...");
}
// EXCLUIR
function excluir(id) {
    if (confirm("Tem certeza que deseja excluir este registro?")) {
        db.ref("clientes/" + id).remove();
    }
}

// LIMPAR CAMPOS
function limpar() {
    $("#nome").val("");
    $("#email").val("");
    $("#nome").focus();
}

function cancelar() {
    idcapturado = null;
    limpar();



    $("#salvar")
        .text("Salvar")
        .removeClass("btn-success")
        .addClass("btn-primary");

    $("#status").text("");
}

$("#cancelar").click(function () {
    cancelar();
});