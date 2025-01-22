const canvas = document.getElementById("tekenCanvas");
const ctx = canvas.getContext("2d");

// Instellingen canvas-grootte
const container = document.querySelector(".canvas-container");
canvas.width = container.offsetWidth;
canvas.height = container.offsetHeight;

// Variabelen voor tekenen
let isDrawing = false;
let lastX = 0;
let lastY = 0;
let color = "#000000";

// Kleur wijzigen
const colorPicker = document.getElementById("colorPicker");
colorPicker.addEventListener("input", (e) => {
  color = e.target.value;
});

// Start tekenen
canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  [lastX, lastY] = [e.offsetX, e.offsetY];
});

// Stop tekenen
canvas.addEventListener("mouseup", () => (isDrawing = false));
canvas.addEventListener("mouseout", () => (isDrawing = false));

// Tekenen
canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;

  // Controleer of de muis binnen het canvas is
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  if (x < 0 || x > canvas.width || y < 0 || y > canvas.height) {
    isDrawing = false;
    return;
  }

  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();
  [lastX, lastY] = [e.offsetX, e.offsetY];
});

// Canvas resetten
const resetButton = document.getElementById("resetCanvas");
resetButton.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
