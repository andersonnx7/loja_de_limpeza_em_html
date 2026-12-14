document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector(".cadastro");
    const nome = document.querySelector('input[name="nomep"]');
    const codigo = document.querySelector('input[name="codigop"]');
    const foto = document.querySelector('input[name="fotop"]');
    const preco = document.querySelector('input[name="precop"]');
    const quantidade = document.querySelector('input[name="quantidadep"]');

    if (!formulario || !nome || !codigo || !foto || !preco || !quantidade) {
        return;
    }

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        if (Number(codigo.value) <= 0) {
            alert("Digite um código de produto maior que zero.");
            codigo.focus();
            return;
        }

        if (Number(preco.value) < 0) {
            alert("O preço não pode ser negativo.");
            preco.focus();
            return;
        }

        if (Number(quantidade.value) < 0) {
            alert("A quantidade não pode ser negativa.");
            quantidade.focus();
            return;
        }

        const arquivoImagem = foto.files[0];
        if (!arquivoImagem) {
            alert("Selecione uma imagem para o produto.");
            return;
        }

        const leitor = new FileReader();

        leitor.addEventListener("load", () => {
            const produto = {
                nome: nome.value.trim(),
                codigo: Number(codigo.value),
                imagem: leitor.result,
                preco: Number(preco.value),
                quantidade: Number(quantidade.value)
            };

            const produtosSalvos = JSON.parse(localStorage.getItem("produtos")) || [];
            produtosSalvos.push(produto);

            try {
                localStorage.setItem("produtos", JSON.stringify(produtosSalvos));
                alert("Produto cadastrado com sucesso!");
                window.location.href = formulario.getAttribute("action") || "principal.html";
            } catch (erro) {
                alert("A imagem é muito grande para salvar no navegador. Escolha uma imagem menor.");
            }
        });

        leitor.readAsDataURL(arquivoImagem);
    });
});
