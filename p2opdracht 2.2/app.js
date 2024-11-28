
const div = document.getElementById('movingDiv');
let position = 0; 
let direction = 1; 
let screenWidth = window.innerWidth; 


function moveDiv() {
  position += 5 * direction; 
  div.style.left = position + 'px'; 

 
  if (position >= screenWidth - 50) {
    direction = -1; 
  } 
 
  else if (position <= 0) {
    direction = 1; 
  }

  
  setTimeout(moveDiv, 100);
}


window.addEventListener('resize', () => {
  screenWidth = window.innerWidth; 
});


moveDiv();
