const btn = document.querySelector(".click_me_btn");
const body = document.querySelector(".main_wrapper");
const colorCodeDisplay = document.querySelector(".color_code");

const INTERVAL_DURATION = 2500;
const DISPLAY_CODE_DURATION = 800;
const STORAGE_KEY = "backgroundColor";

let isClicked = false;
let colorInterval;

const generateRandomColor = () => {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

const setColor = (color) => {
  body.style.backgroundColor = color;
  colorCodeDisplay.textContent = color;
  localStorage.setItem(STORAGE_KEY, color);
};

const savedColor = localStorage.getItem(STORAGE_KEY) || "#000000";
setColor(savedColor);

btn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (!isClicked) {
    isClicked = true;
    colorInterval = setInterval(() => {
      setColor(generateRandomColor());
    }, INTERVAL_DURATION);
    setTimeout(() => {
      btn.textContent = "Stop";
    }, 850);
  } else {
    isClicked = false;
    clearInterval(colorInterval);
    setTimeout(() => {
      btn.textContent = "Start";
    }, 250);
  }
});

body.addEventListener("click", (e) => {
  if (e.target === btn) return;

  const colorCode = colorCodeDisplay.textContent;
  navigator.clipboard
    .writeText(colorCode)
    .then(() => {
      clearInterval(colorInterval);

      colorCodeDisplay.textContent = "Copied!";
      setTimeout(() => {
        colorCodeDisplay.textContent = colorCode;

        if (isClicked) {
          colorInterval = setInterval(() => {
            setColor(generateRandomColor());
          }, INTERVAL_DURATION);
        }
      }, DISPLAY_CODE_DURATION);
    })
    .catch(() => {
      alert("Failed to copy color code");
    });
});
