// Crea un array composto da 10 automobili. Ogni oggetto automobile avrà 
// le seguenti proprietà: marca, modello e alimentazione (benzina, diesel, 
// gpl, elettrico, metano). Dividi le automobili in 3 array separati: nel 
// primo array solo le auto a benzina, nel secondo solo le auto a diesel, 
// nel terzo il resto delle auto. Infine stampa separatamente i 3 array.

const automobiliArray = [
    {"marca": "Ferrari", "modello": "F40", "alimentazione": "benzina"},
    {"marca": "BMW", "modello": "serie 1", "alimentazione": "diesel"},
    {"marca": "Audi", "modello": "A1", "alimentazione": "gpl"},
    {"marca": "Peugeot", "modello": "208", "alimentazione": "metano"},
    {"marca": "McLaren", "modello": "765lt", "alimentazione": "diesel"},
    {"marca": "Lamborghini", "modello": "Urus", "alimentazione": "diesel"},
    {"marca": "Tesla", "modello": "model S", "alimentazione": "elettrico"},
    {"marca": "Ford", "modello": "Fiesta", "alimentazione": "metano"},
    {"marca": "Rolls Royce", "modello": "Ghost", "alimentazione": "benzina"},
    {"marca": "Mercedes", "modello": "CLA amg", "alimentazione": "benzina"},
]

// auto a benzina
const autoBenzina = automobiliArray.filter((automobile) => {
    return automobile.alimentazione === "benzina";
});

// auto a diesel
const autoDiesel = automobiliArray.filter((automobile) => {
    return automobile.alimentazione === "diesel";
});

// auto restanti
const autoRestanti = automobiliArray.filter((automobile) => {
    return automobile.alimentazione !== "benzina" &&
    automobile.alimentazione !== "diesel";
});

console.log(autoBenzina, autoDiesel, autoRestanti)




// A partire da un array di stringhe, crea un secondo array formattando le 
// stringhe del primo array in minuscolo e con l’iniziale maiuscola.

const nomiPersonaggiArray = ["Paperino", "topolino", "ZIO paperone", "GaStONe", "PIppO", "PaperOgA", "pluto"]

const nomiOrdinatiArray = nomiPersonaggiArray.map((nome) => {
    let nomeMinuscolo = nome.toLowerCase(); // rendo tutti i nomi in minuscolo
    return nomeMinuscolo[0].toUpperCase () + nomeMinuscolo.slice(1); // metto la prima lettera del nome in grande e poi aggiungo nomeMinuscolo senza la prima lettera
});

console.log(nomiOrdinatiArray)




// Crea un array di oggetti che rappresentano delle persone. Ogni persona ha 
// un nome, un cognome e un’età. Crea quindi un nuovo array inserendo, per ogni 
// persona, una frase con il nome e cognome e l’indicazione 
// se può guidare, in base all’età.

const persone = [
    {"nome": "Giovanni", "cognome": "Rossi", "eta": "23"},
    {"nome": "Marco", "cognome": "Bianchi", "eta": "53"},
    {"nome": "Giorgia", "cognome": "Verdi", "eta": "48"},
    {"nome": "Lonardo", "cognome": "DiCaprio", "eta": "34"},
    {"nome": "Aurora", "cognome": "Gentile", "eta": "17"},
    {"nome": "Filippo", "cognome": "Ganna", "eta": "14"}
]

const personeArray = persone.map((persona) => {
    if(persona.eta >= 18) {
        return persona.nome + " " + persona.cognome + " : " + "può guidare"
    } else {
        return persona.nome + " " + persona.cognome + ": " + "non può guidare"
    }
})

console.log(personeArray)