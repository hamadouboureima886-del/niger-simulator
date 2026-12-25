
const playButton = document.getElementById("play-button");
const loading = document.getElementById("loading");
const canvas = document.getElementById("game-canvas");

playButton.addEventListener("click", () => {
  loading.style.display = "none";

  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    draw();
  }

  function draw() {
    ctx.fillStyle = "#d6bd91";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#c58b42";
    ctx.fillRect(0, canvas.height * 0.65, canvas.width, canvas.height * 0.35);

    ctx.fillStyle = "#238b45";
    ctx.fillRect(canvas.width * 0.1, canvas.height * 0.45, 35, 70);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 20px Arial";
    ctx.fillText("Bienvenue au Niger 🇳🇪", 20, 40);
  }

  window.addEventListener("resize", resize);
  resize();
});
