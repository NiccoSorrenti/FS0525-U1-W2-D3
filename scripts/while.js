// CICLI
// è la ripetizione di un blocco di istruzioni

// CICLO WHILE
// un ciclo chiamato while è una struttura che ripete un blocco di istruzioni fino a raggiungere un determinato risultato. Potrebbe ripeterlo all'infinito

// let counter = 5 // alla fine diventa 10

// while (counter < 10) {
//     console.log("dentro il ciclo, valore di counter: ", counter);

//     counter = counter + 1
    
// }

// console.log("ciclo while terminato", counter);


let anotherCounter = 0

while (anotherCounter < 5) {
    console.log("sono ancora nel ciclo, antoherCounter vale: ", anotherCounter);
    anotherCounter = anotherCounter + Math.random()
}

console.log("ciclo terminato con ", anotherCounter);


Math.random()
//  Math.random() estrare un numero casuale tra un numero veramente prossimo allo zero e un numero veramente prossimo all'uno.
// In JS esistono ancher modi per arrotondare i numeri, tipo Math.floor() e Math.ceil()

console.log(Math.ceil(Math.random() * 6));



 