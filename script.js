//Exercício 1 — Armazenar 5 nomes
//Peça para o usuário digitar 5 nomes, armazene-os em um array e depois exiba todos juntos em um alert.
let nomes = []

for(let i = 0;i <= 4;i++){
    let nome = prompt("Digite o Nome " + [i]+ ":" )

    nomes.push(nome)
}
alert(nomes)

//Exercício 2 — Somar 5 números
//Peça 5 números, armazene em um array e mostre a soma total dos valores.
let numeros = []

for(let i = 0;i <= 4;i++){
    let num = prompt("Digite os Números (" + [i]+ "):" )
    numeros.push(num)
}
alert(numeros)

//Exercício 3 — Maior número
//Peça 5 números, armazene em um array e mostre qual é o maior.
numeros = []

for(let i = 0;i <= 4;i++){
    let nume = prompt("Digite os Numeros (" + [i]+ "):" )

    numeros.push(nume)
}
alert(numeros)


//Exercício 4 — Mostrar apenas os números pares
//Peça vários números (por exemplo, 6) e mostre apenas os pares digitados.
numeros = []

for(let i = 0;i <= 4;i++){
    let nume = prompt("Digite o Número (" + [i]+ "):" )
    if(nume % 2 == 0){
        numeros.push(nume)
    }
}
alert(numeros)
//Exercício 5 — Contar números maiores que 10
//Peça 8 números e mostre quantos deles são maiores que 10.
numeros = []

for(let i = 0;i <= 7;i++){
    let nume = prompt("Digite o Número (" + [i]+ "):" )
    if(nume>10){
        
        numeros.push(nume)
    }
}
alert("Existem " + numeros.length + " Números Maiores que 10")

//Exercício 6 — Média das notas
//Peça 4 notas, armazene-as em um array e mostre a média final.
numeros = []

for(let i = 0;i <= 3;i++){
    let nume = prompt("Digite as Notas (" + [i]+ "):" )
        numeros.push(nume)
    let media = (numeros[0] + numeros[1] + numeros[2]+ numeros[3])/4
}
alert("A média final é: " + media)
//Exercício 7 — Buscar nome em uma lista
//Peça 5 nomes, depois pergunte um nome e diga se ele está presente na lista.
nomes = []

for(let i=1; i<=5;i++){
    nome = prompt("Digite o Nome(" + [i]+ "):")

}
let nomess = prompt("Digite um Nome para ver se ele esta no array")
for(let i=1; i<=5;i++){
    
if(nomess == nomes[i]){
    alert("O nome " + nomess + " está no array")
}
}

//Exercício 8 — Inverter a ordem
//Peça 5 números, armazene em um array e mostre-os na ordem inversa.
numeros = []
for (let i = 0; i < 5; i++) {
  let num = Number(prompt(`Digite o ${i + 1}º número:`))
  numeros.push(num)
}
console.log("Números invertidos:", numeros.reverse())

//Exercício 9 — Adicionar nomes com push()
//Peça ao usuário para digitar 5 nomes e adicione cada um ao final do array usando push(). Depois mostre todos os nomes digitados.
nomes = []
for (let i = 0; i < 5; i++) {
  let nome = prompt(`Digite o ${i + 1}º nome:`)
  nomes.push(nome)
}
console.log("Nomes digitados:", nomes)

//Exercício 10 — Inserir números no início com unshift()
//Peça ao usuário para digitar 5 números e adicione cada um no início do array usando unshift().
//Mostre o array final.
numeros = []
for (let i = 0; i < 5; i++) {
  let num = Number(prompt(`Digite o ${i + 1}º número:`))
  numeros.unshift(num)
}
console.log("Array final:", numeros)


//Exercício 11 — Remover o último elemento com pop()
//Crie um array com alguns nomes pré-definidos.
//Mostre todos, depois remova o último nome com pop() e exiba o array atualizado.
nomes = ["Ana", "Bruno", "Carlos", "Diana", "Eduardo"]
console.log("Nomes originais:", nomes)
nomes.pop()
console.log("Após remover o último:", nomes)

//Exercício 12 — Remover o primeiro elemento com shift()
//Enunciado:
//Crie um array com 5 frutas.Mostre a lista e depois remova a primeira fruta com shift().
//Mostre novamente o array atualizado.
let frutas = ["Maçã", "Banana", "Laranja", "Uva", "Manga"]
console.log("Frutas originais:", frutas)
frutas.shift()
console.log("Após remover a primeira fruta:", frutas)

//Exercício 13 — Misturando tudo (push(), unshift(), pop(), shift())
//Enunciado:
//Crie um array vazio.
//1. Peça 3 nomes e adicione no final com push().
nomes = []
for (let i = 0; i < 3; i++) {
  let nome = prompt(`Digite o ${i + 1}º nome:`)
  nomes.push(nome)
}
console.log("Após push():", nomes)

//2. Peça 3 nomes e adicione no início com unshift().
for (let i = 0; i < 3; i++) {
  let nome = prompt(`Digite o ${i + 1}º nome para unshift():`)
  nomes.unshift(nome)
}
console.log("Após unshift():", nomes)

//3. Depois remova o primeiro e o último nome
nomes.shift()
nomes.pop()
console.log("Após remover o primeiro e o último:", nomes)
