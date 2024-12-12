function genereerTafel(getal) {
const container = document.getElementById('tafelContainer');
if (!container) {
console.error("Element met id 'tafelContainer' helaas niet gevonden.");
return;
}
container.innerHTML = '';
for (let i = 1; i <= 10; i++) {
const resultaat = i * getal;
container.innerHTML += `${i} x ${getal} = ${resultaat}<br>`;
 }
}
