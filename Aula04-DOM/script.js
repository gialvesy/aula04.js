// O **DOM (Document Object Model)** é a representação do HTML em forma de **ARVORE DE OBJETOS**

// Isso permite que o JavaScript:

// - Leia elementos da página
// - Modifique textos
// - Troque imagens 
// - Reaja a cliques
// - Crie elementos novos

// O navegador transforma o HTML em objetos manipuláveis.

//  SELECIONANDO ELEMENTOS DO DOM

// Selecionando por ID
let titulo = document.getElementById("titulo")
let subtitulo = document.getElementById("subtitulo")
let paragrafo = document.getElementById("paragrafo")
let imagem = document.getElementById("imageteste")

// Selecionar por classe
let caixas = document.getElementsByClassName("box")

// Mostrando no console para o aluno visualizar
console.log(titulo);
console.log(caixas);
console.log(imagem);

// FUNÇÃO PARA ALTERAR O CONTEÚDO
function alterar() {
    titulo.innertext = "Novo Título :)"
    subtitulo.innerText = "Subtitulo alterado com sucesso";
    paragrafo.innerText = "O texto do parágrafo foi modificado"
}

// ALTERANDO O ELEMENTO DA CLASSE
caixas[0].innerText = "Primeiro parágrafo alterado"
caixas [1].innerText = "Segundo parágrafo alterado"

// ALTERANDO A IMAGEM
imagem.src = "https://www1.folha.uol.com.br/folha/ilustrada/images/20060619-creysson230.jpg";