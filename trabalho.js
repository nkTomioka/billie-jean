const botoes = document.querySelectorAll(".botao");

botoes.forEach((button)=>{
    button.addEventListener("click", () => {
        alert("Mais informações em breve!");
    });
});

function acessar() {

    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    if(usuario === "admin" && senha === "12345") {
        window.location.href = "bemvindo.html";
    } else {
        alert("Usuário ou senha inválidos!");
    }
}

const bombas = [ {
id: 1,
nome: "Bomba de Alta Pressão",
potencia: "5 CV",
descricao: "Ideal para prédios e sistemas que exigem força total.",
imagem: "assets/1.jpg"
},

{
id: 2,
nome: "Bomba Submersível",
potencia: "3 CV",
descricao: "Bombas projetadas para trabalhar dentro da água.",
imagem: "assets/2.jpg"
},

{
id: 3,
nome: "Bomba de Manutenção",
potencia: "2 CV",
descricao: "Ideal para manutenção hidráulica e testes.",
imagem: "assets/3.jpg"
},


];


const btnConsulta = document.getElementById("btnConsulta");
btnConsulta.addEventListener("click", () => {
    document.getElementById("conteudo").innerHTML = ` <h2>Consulta de Bombas</h2>
    <p>Digite o ID do produto:</p>
    <input type="number" id="idProduto" min="1" max="3" placeholder="Digite o ID">
    <button id="btnBuscar">
    Buscar
    </button>
    <div id="resultado"></div>
    `;
    document.getElementById("btnBuscar").addEventListener("click", buscarProduto);
});

function buscarProduto() {
    
const id = Number(
    document.getElementById("idProduto").value);
    console.log("ID digitado:", id);

const produto = bombas.find(
    bomba => bomba.id === id
);
console.log("Produto encontrado:", produto);
const resultado = document.getElementById("resultado");
if(produto) {
    resultado.innerHTML = `
    <img src="${produto.imagem}" alt="${produto.nome} width="180">
    <h3>${produto.nome}</h3>
    <p><strong>ID:</strong> ${produto.id}</p>
    <p><strong>Potência:</strong> ${produto.potencia}</p>
    <p>${produto.descricao}</p>
    `;
} else {
resultado.innerHTML = `
<p>Produto não encontrado.</p>
`;

}

}

