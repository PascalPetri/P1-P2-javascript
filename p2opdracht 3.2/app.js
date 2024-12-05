 
 // De tekst die 100 keer herhaald moet worden
const tekst = "Dit is een test";

// Gebruik een for loop om de tekst 100 keer op het scherm te tonen
let output = document.getElementById("output"); 
for (let i = 0; i < 100; i++) {
 output.innerHTML += (i + 1) + ". " + tekst + "<br>"
}
