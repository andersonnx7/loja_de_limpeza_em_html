document.addEventListener("DOMContentLoaded", () => {
    const botaoSair = document.querySelector(".btn-danger");

    if (botaoSair) {
        botaoSair.addEventListener("click", (evento) => {
            const confirmar = confirm("Deseja realmente sair?");
            if (!confirmar) {
                evento.preventDefault();
            }
        });
    }
});
