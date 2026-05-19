// 1 - Usando arrays para fazer uma lista.
const frutas = ["Maçã", "Banana", "Manga", "Uva", "Abacaxi"];
console.log("Lista:", frutas);
console.log("Primeira:", frutas[0]);
console.log("Última:", frutas[frutas.length - 1]);

// 2 - Fazer a soma de 6 Números
const numeros = [10, 20, 30, 40, 50, 60];
let soma = 0;
for (let n of numeros) {
    soma += n;
}
console.log("Soma total:", soma);

// 3 - fazer a soma de 10 números inteiros 
const dezNumeros = [5, 12, 88, 21, 45, 67, 3, 99, 10, 54];
let maior = dezNumeros[0];
for (let n of dezNumeros) {
    if (n > maior) maior = n;
}
console.log ("número maior:", maior);


//Agora criação de tuplas.

const aluno = ("João vitor", 16, "3 ano A");

console.log ("---informações do aluno---");
console.log ("nome:",  aluno [0])
console.log ("idade:", aluno [1])
console.log ("Turma:", aluno [2])

//---2-tupla de produto---
const produto = ["teclado gamer", 1500, 15];

//Criando um frase organizada 
console.log (`\n0 produto ${produto[0]} custa R$ ${produto[1]} e temos ${produto[2]} unidade em estoque.`);

//Fazer uma lista de filmes
 
const filmes = [
    ["feliz ano novo de novo", 2023, "comédia"],
    ["emogi o filme", 2019, "drama"],
    ["tudo pelo poopstar", 2019, "assasinato"]
];

console.log ("\n---listas de filmes---");
for (let filme of filmes) {
    console.log (`filme: ${filmes [0]} (${filme [1]}) - Gênero: ${filme [2]}`);
}
