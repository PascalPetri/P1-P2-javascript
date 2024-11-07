let product = 100;
let Budget = prompt("Hoeveel geld heeft u?", 0);

let Resultaat = document.getElementById("resultaat");  

if (Budget >= product) {
    Resultaat.innerHTML = "U heeft genoeg geld!";
    Resultaat.style.color = "green";
} else {
    Resultaat.innerHTML = "Helaas, te weinig geld";
    Resultaat.style.color = "red";
}