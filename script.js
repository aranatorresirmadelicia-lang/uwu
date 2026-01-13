const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

let confettis = [];

function crearConfeti() {
  confettis = [];
  for (let i = 0; i < 120; i++) {
    confettis.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 3,
      d: Math.random() * 5 + 3,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`,
      tilt: Math.random() * 10 - 5
    });
  }
}

function animarConfeti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettis.forEach((c) => {
    ctx.beginPath();
    ctx.fillStyle = c.color;
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();

    c.y += c.d;
    c.x += Math.sin(c.tilt);
  });

  requestAnimationFrame(animarConfeti);
}

function aceptar() {
  const sonido = new Audio("gong.mp3");
  sonido.play();

  const gato = document.getElementById("gato");
  gato.style.display = "block";
  
  crearConfeti();
  animarConfeti();

  document.getElementById("contenido").style.display = "none";
  document.getElementById("mensaje").style.display = "block";

  setTimeout(() => {
  const msg = document.getElementById("mensaje");
  msg.style.display = "block";
  msg.classList.add("mostrar");
}, 600);

}


