const modelViewer = document.getElementById("colombo-model");
const toggleButton = document.querySelector(".toggle-mode");
const towerLight = document.getElementById("tower-light");

let isNightMode;
let currentIndex = 0;
let intervalId = null;
let isDragging = false;
let hasDragged = false;

const backgrounds = {
  day: [
    { image: "cc1.png", url: "home.html" },
    { image: "2C.png", url: "page1.html" },
    { image: "3C.png", url: "page2.html" },
    { image: "4C.png", url: "page3.html" },
    { image: "5C.png", url: "page4.html" },
    { image: "1C.png", url: "page5.html" },
  ],
  night: [
    { image: "6N.png", url: "home.html" },
    { image: "2N.png", url: "page1.html" },
    { image: "3N.png", url: "page2.html" },
    { image: "4N.png", url: "page3.html" },
    { image: "5N.png", url: "page4.html" },
    { image: "1N.png", url: "page5.html" },
  ],
};

function getCurrentBackgrounds() {
  return isNightMode ? backgrounds.night : backgrounds.day;
}

function updateBackground(index, withTransition = false) {
  const bg = getCurrentBackgrounds()[index];
  modelViewer.style.transition = withTransition
    ? "background-image 0.5s ease-in-out"
    : "none";
  modelViewer.style.backgroundImage = `url('${bg.image}')`;
}

function updateTowerLight() {
  towerLight.style.opacity = isNightMode ? "1" : "0";
}

function startLoopingBackgrounds() {
  if (isDragging) return;
  isDragging = true;
  hasDragged = false;

  intervalId = setInterval(() => {
    currentIndex = (currentIndex + 1) % getCurrentBackgrounds().length;
    updateBackground(currentIndex, false);
    hasDragged = true;
  }, 200);
}

function stopLoopingBackgrounds() {
  if (!isDragging) return;
  isDragging = false;
  clearInterval(intervalId);
}

modelViewer.addEventListener("click", () => {
  if (hasDragged) return;
  modelViewer.classList.add("transition-effect");
  setTimeout(() => {
    const url = getCurrentBackgrounds()[currentIndex].url;
    window.location.href = url;
  }, 1200);
});

toggleButton.addEventListener("click", () => {
  isNightMode = !isNightMode;
  toggleButton.querySelector("img").src = isNightMode
    ? "icons/day.png"
    : "icons/night.png";
  updateBackground(currentIndex, true);
  updateTowerLight();
});

modelViewer.addEventListener("mousedown", startLoopingBackgrounds);
modelViewer.addEventListener("touchstart", startLoopingBackgrounds);
modelViewer.addEventListener("mouseup", stopLoopingBackgrounds);
modelViewer.addEventListener("touchend", stopLoopingBackgrounds);
modelViewer.addEventListener("mouseleave", stopLoopingBackgrounds);

window.addEventListener("load", () => {
  document.querySelector(".loader-wrapper").style.display = "none";

  const now = new Date();
  let slHour = now.getUTCHours() + 5;
  let slMinute = now.getUTCMinutes() + 30;

  if (slMinute >= 60) {
    slHour += 1;
    slMinute -= 60;
  }
  if (slHour >= 24) slHour -= 24;

  isNightMode = (slHour >= 18 || slHour < 7);

  toggleButton.querySelector("img").src = isNightMode
    ? "icons/day.png"
    : "icons/night.png";

  updateBackground(currentIndex, true);
  updateTowerLight();
});

const bottomBar = document.querySelector(".bottom-bar");
window.addEventListener("mousemove", (e) => {
  const windowHeight = window.innerHeight;
  const mouseY = e.clientY;
  if (mouseY > windowHeight - 80) {
    bottomBar.classList.add("visible");
  } else {
    bottomBar.classList.remove("visible");
  }
});

