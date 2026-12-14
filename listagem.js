document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".interface");
    if (!container) {
        return;
    }

    const produtosSalvos = JSON.parse(localStorage.getItem("produtos")) || [];
    if (produtosSalvos.length === 0) {
        return;
    }

    produtosSalvos.forEach((produto) => {
        const blocoProduto = document.createElement("div");

        const imagem = document.createElement("img");
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;

        const descricao = document.createElement("p");
        const precoFormatado = Number(produto.preco).toFixed(2);
        descricao.textContent = `${produto.nome}: R$ ${precoFormatado}`;

        const quantidadeTexto = document.createTextNode(`${produto.quantidade} Unidades`);

        const espaco1 = document.createElement("br");
        const espaco2 = document.createElement("br");

        blocoProduto.appendChild(imagem);
        blocoProduto.appendChild(descricao);
        blocoProduto.appendChild(quantidadeTexto);
        blocoProduto.appendChild(espaco1);
        blocoProduto.appendChild(espaco2);

        container.appendChild(blocoProduto);
    });
});
