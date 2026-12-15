function addition(a, b) {
    return a + b;
} 


function Pair(n) {
    if (n % 2 == 0) {
        return true;
    } else {
        return false;
    }
} 

console.log(addition(5, 3));
console.log(Pair(4));

const multi = function(a,b) { 
    return a*b; } 

console.log(multi(2,3)); 

const max = function(a,b) {
    if(a>b){
        return a;
    }
    else if (a<b){
        return b;
     }
     else { return a}
     
}
 console.log(max(2,5)); 


 const carre = (n) => {
    return n * n;
};

console.log(carre(5));

const estMajeur = (age) => {
    return age >= 18;
};

console.log(estMajeur(20));
console.log(estMajeur(15));

const calculerPrixTTC = (prixHT) => {
    return prixHT * 1.20;
};

console.log(calculerPrixTTC(100));


const notes = [12, 8, 15, 6, 18, 10, 14];


const calculerMoyenne = function(notes) {
    let somme = 0;

    for (let i = 0; i < notes.length; i++) {
        somme += notes[i];
    }

    return somme / notes.length;
};

console.log(calculerMoyenne(notes));


const estAdmis = (note) => {
    return note >= 10;
};

console.log(estAdmis(15));
console.log(estAdmis(8));


const notesAdmis = notes.filter(note => note >= 10);

console.log(notesAdmis);

const nouvellesNotes = notes.map(note => Math.min(note + 1, 20));

console.log(nouvellesNotes);