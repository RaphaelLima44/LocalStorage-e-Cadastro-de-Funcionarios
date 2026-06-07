let funcionarios = [];

function carregarFuncionarios() {

    const dadosSalvos = localStorage.getItem("funcionarios");

    if (dadosSalvos) {
        funcionarios = JSON.parse(dadosSalvos);
    }

    mostrarFuncionarios();
}

function salvarFuncionarios() {

    localStorage.setItem(
        "funcionarios",
        JSON.stringify(funcionarios)
    );
}

function cadastrarFuncionario() {

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const cargo = document.getElementById("cargo").value;
    const departamento = document.getElementById("departamento").value;
    const senha = document.getElementById("senha").value;

    if (
        nome === "" ||
        email === "" ||
        cargo === "" ||
        departamento === "" ||
        senha === ""
    ) {
        alert("Preencha todos os campos.");
        return;
    }

    const novoFuncionario = {
        id: Date.now(),
        nome: nome,
        email: email,
        cargo: cargo,
        departamento: departamento,
        senha: senha
    };

    funcionarios.push(novoFuncionario);

    salvarFuncionarios();

    mostrarFuncionarios();

    limparCampos();
}

function mostrarFuncionarios() {

    const lista = document.getElementById("listaFuncionarios");

    lista.innerHTML = "";

    for (let funcionario of funcionarios) {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <h3>${funcionario.nome}</h3>
            <p><strong>E-mail:</strong> ${funcionario.email}</p>
            <p><strong>Cargo:</strong> ${funcionario.cargo}</p>
            <p><strong>Departamento:</strong> ${funcionario.departamento}</p>
        `;

        lista.appendChild(card);
    }

    atualizarQuantidade();
}

function atualizarQuantidade() {

    document.getElementById("quantidadeFuncionarios").textContent =
        `Total de funcionários: ${funcionarios.length}`;
}

function limparCampos() {

    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("cargo").value = "";
    document.getElementById("departamento").value = "";
    document.getElementById("senha").value = "";
}

document
    .getElementById("btnCadastrar")
    .addEventListener("click", cadastrarFuncionario);

carregarFuncionarios();