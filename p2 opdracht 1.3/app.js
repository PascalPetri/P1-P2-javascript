function logProductValue() {
var productWaarde = document.getElementById('productInvoer').value; 
console.log("Ingevoerd product: " + productWaarde);
document.getElementById('productInvoer').value = ""; }