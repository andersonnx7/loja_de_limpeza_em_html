document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector(".cadastro");
    const nome = document.querySelector('input[name="nomec"]');
    const codigo = document.querySelector('input[name="codigoc"]');
    const endereco = document.querySelector('input[name="endereçoc"]');
    const status = document.querySelector('select[name="opcao_statusc"]');
    const limite = document.querySelector('input[name="limitec"]');

    if (!formulario || !nome || !codigo || !endereco || !status || !limite) {
        return;
    }

    formulario.addEventListener("submit", (evento) => {
        if (Number(codigo.value) <= 0) {
            evento.preventDefault();
            alert("Digite um código de cliente maior que zero.");
            codigo.focus();
            return;
        }

        if (Number(limite.value) < 0) {
            evento.preventDefault();
            alert("O limite não pode ser negativo.");
            limite.focus();
            return;
        }

        const cliente = {
            nome: nome.value.trim(),
            codigo: Number(codigo.value),
            endereco: endereco.value.trim(),
            status: status.options[status.selectedIndex].text,
            limite: Number(limite.value)
        };

        const clientesSalvos = JSON.parse(localStorage.getItem("clientes")) || [];
        clientesSalvos.push(cliente);
        localStorage.setItem("clientes", JSON.stringify(clientesSalvos));

        alert("Cliente cadastrado com sucesso!");
    });
});
