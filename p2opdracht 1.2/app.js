let winkelmandje = ["Bananen", "Whiskey", "Chips", "Bonen", "Aardappelen"];

const aantal = winkelmandje.length;

document.getElementById('opdracht1').innerHTML = "Aantal producten in het winkelmandje is: " + aantal;

document.getElementById('opdracht2').innerHTML = winkelmandje.join('<br>');

document.getElementById('opdracht3').innerHTML = 'Het 4e product is:' + winkelmandje[3];

winkelmandje[1] = "Bier";
document.getElementById('opdracht4').innerHTML = 'Whisky is vervang voor Bier: ' + winkelmandje.join(',')

function addProduct(){
 const nieuwProduct = prompt ("Voer hier nieuwe product in:");
 winkelmandje.push(nieuwProduct);
 document.getElementById('opdracht5').innerHTML = winkelmandje.join(',');
}

if (winkelmandje.length > 1) {
    document.getElementById('opdracht6').innerHTML = "<p> U heeft genoeg producten om te tonen.</p>";
} else {
    document.getElementById('opdracht6').innerHTML = "<p> U heeft niet genoeg producten om te tonen.</p>";
}

if(winkelmandje[4] === "Drop"){
document.getElementById('opdracht7').innerHTML = "<p> U heeft Drop </p>";
} else{
document.getElementById('opdracht7').innerHTML = "<p> U heeft geen Drop </p>";
}

document.getElementById('opdracht8').innerHTML = "<p>Producten met spatie</p>" + winkelmandje.join(', ')

document.getElementById('opdracht9').innerHTML = "Oude winkelmand: " + winkelmandje.join(', ')

winkelmandje.splice(0, 2);

document.getElementById('nieuwewinkelmand').innerHTML = "Nieuwe winkelmand: " + winkelmandje.join(', ')

const winkmand = ["Bananen", "Whiskey", "Chips", "Bonen", "Aardappelen"];
winkelmandje.sort();
document.getElementById('opdracht10').innerHTML = 'Gesorteerde array :' + winkelmandje.join(', ');