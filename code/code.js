const startBtn = document.getElementById("startBtn");
const box = document.getElementById("box");
const result = document.getElementById("result");

let state = "idle";
let timeoutId = null;
let startTime = 0;

startBtn.addEventListener("click", () => {
  if (timeoutId) clearTimeout(timeoutId);

  state = "waiting";
  result.textContent = "Tulos: -";
  box.textContent = "Odota…";
  box.style.background = "#eee";

//////////viive
  const delay = 1000 + Math.random() * 3000;

  timeoutId = setTimeout(() => {
    state = "ready";
    startTime = performance.now();
    box.textContent = "NYT!";
    box.style.background = "#0bd437";
  }, delay);
});

box.addEventListener("click", () => {
  if (state === "waiting") {
/////////fail jos klikkaa etukäteen
    if (timeoutId) clearTimeout(timeoutId);
    state = "idle";
    box.textContent = "Fail!";
    box.style.background = "#c81717";
    return;
  }

  if (state === "ready") {
    const ms = Math.round(performance.now() - startTime);
    state = "idle";
    box.textContent = "Aloita uudelleen";
    box.style.background = "#eee";
    result.textContent = `Tulos: ${ms} ms`;
  }
});