// Producten lijst 
const winkelmand = ["Playstation", "Xbox", "PC"];

// Toon aantal producten in de winkelmand
document.getElementById("productCount").innerText = "Er zitten " + winkelmand.length + " producten in uw winkelmand.";

// Toon de producten in de winkelmand met een for loop
const productList = document.getElementById("productList");
winkelmand.forEach(product => {
    const listItem = document.createElement("li");
    listItem.innerText = product;
    productList.appendChild(listItem);
}); 