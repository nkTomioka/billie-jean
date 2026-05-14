const botoes = document.querySelectorAll(".botao");

botoes.forEach((button)=>{
    button.addEventListener("click", () => {
        alert("Mais informações em breve!");
    });
});

const elemento = {
email: document.querySelector("#email"),
senha: document.querySelector("senha"),
form: document.querySelector("form"),
button: document.querySelector("button"),
};

const dadosDigitados = {
    email: "",
    senha: "",
};

elemento.form.addEventListener("submit", (event)=> {
    event.preventDefault();
    getDadosDigitados(elemento.email.value, elemento)
});

function getDadosDigitados(email, senha) {
    dadosDigitados.email = email;
    dadosDigitados.senha = senha;
}