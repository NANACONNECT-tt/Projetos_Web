function verificarPaciente() {
    // Lê os valores digitados nos campos
    const nome = document.getElementById("nome").value;
    const idade = Number(document.getElementById("idade").value);
    const divResultado = document.getElementById("resultado");

    // Validação simples para evitar campos vazios
    if (nome === "" || document.getElementById("idade").value === "") {
        divResultado.innerText = "Por favor, preencha todos os campos.";
        divResultado.style.color = "red";
        return;
    }

    // Verifica se a idade é maior ou igual a 18
    if (idade >= 18) {
        divResultado.innerText = `${nome}: Adulto`;
        divResultado.style.color = "#0056b3";
    } else {
        divResultado.innerText = `${nome}: Criança`;
        divResultado.style.color = "#28a745";
    }
}
