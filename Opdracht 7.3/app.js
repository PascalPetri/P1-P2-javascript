let getal = 0;
let getalp = document.getElementById("waarde")

function OptellenGetal()
{
 if (getal>=10) {
     getal = 0;
 }

 else {
    getal++;
 }

 getalp.innerHTML = getal.toString();
}
