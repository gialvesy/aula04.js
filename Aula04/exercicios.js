// exercício 1 
function dobro(numero) {
return numero * 2;
}
console.log(dobro(5));


// exercício 2 
function triplo(numero) {
return numero * 3;
}
console.log(triplo(5));


// exercício 3 
function soma(a, b) {
return a + b;
}
console.log(soma(4, 6));


// exercício 4
function multiplicar(a, b) {
return a * b;
}
console.log(multiplicar(3, 7));


// exercício 5 
function realParaDolar(valorReal, cotacao) {
return valorReal / cotacao;
}
console.log(realParaDolar(100, 5.0));


// exercício 6 
function dolarParaReal(valorDolar, cotacao) {
return valorDolar * cotacao;
}
console.log(dolarParaReal(20, 5.0));


// exercício 7 
function calcularAumento(salario) {
return salario + (salario * 0.10);
}
console.log(calcularAumento(1000));


// exercício 8 
function ehPar(numero) {
return numero % 2 === 0;
}
console.log(ehPar(4));


// exercício 9
function contar () {
    for (let i = 1; i<=10; i++){
        console.log(1)
    }
}


// exercício 10
function imprimirLimite(limite) {
for (let i = 1; i <= limite; i++) {
console.log(i);
}
}
imprimirLimite(5);


// exercício 11 
function somarAte10() {
let soma = 0;
for (let i = 1; i <= 10; i++) {
soma += i;
}
return soma;
}
console.log(somarAte10());


// exercício 12
function contarParesAte10() {
let contador = 0;
for (let i = 1; i <= 10; i++) {
if (i % 2 === 0) {
contador++;
}
}
return contador;
}
console.log(contarParesAte10());


// exercício 13 
function tabuada(numero) {
for (let i = 1; i <= 10; i++) {
console.log(numero + " x " + i + " = " + (numero * i));
}
}
console.log("\n Tabuada do 5:");
Tabuada (5)


// execício 14
function contagemRegressiva() {
for (let i = 10; i >= 1; i--) {
console.log(i);
}
}
contagemRegressiva();

// exercício 15
function encontrar27() {
for (let i = 1; i <= 50; i++) {
if (i === 27) {
return "Número 27 encontrado!";
}
}
}
console.log(encontrar27());


// exercício 16
function somarPares(limite) {
let soma = 0;
for (let i = 1; i <= limite; i++) {
if (i % 2 === 0) {
soma += i;
}
}
return soma;
}
console.log(somarPares(10));


// exercício 17
function contarImpares() {
let contador = 0;
for (let i = 1; i <= 10; i++) {
if (i % 2 !== 0) {
contador++;
}
}
return contador;
}
console.log(contarImpares());


// exercício 18
function media(a, b) {
return (a + b) / 2;
}
console.log(media(8, 6));


// exercício 19
function quadrado(numero) {
return numero * numero;
}
console.log(quadrado(4));


