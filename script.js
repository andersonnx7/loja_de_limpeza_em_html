document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector(".formulario");
    const usuario = document.querySelector('input[name="usuario"]');
    const senha = document.querySelector('input[name="senha"]');

    if (!formulario || !usuario || !senha) {
        return;
    }

    formulario.addEventListener("submit", (evento) => {
        if (usuario.value.trim() === "" || senha.value.trim() === "") {
            evento.preventDefault();
            alert("Preencha usuário e senha para entrar.");
        }
    });
});
