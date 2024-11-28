
const div = document.getElementById('movingDiv');
let position = 0; 


function moveDiv() {
position += 5; 
div.style.left = position + 'px'; 
  
if (position < window.innerWidth - 50) {
setTimeout(moveDiv, 100); 
 }
}

moveDiv();