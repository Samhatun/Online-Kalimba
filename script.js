// Play sound function
function playSound(key) {
  if (key >= 1 && key <= 17) {
    new Audio(`sounds/${key}.wav`).play();
  }
}

// Animation
function animate(keyElement) {
  keyElement.classList.add("active");
  setTimeout(() => {
    keyElement.classList.remove("active");
  }, 120);
}

// CLICK EVENT
document.querySelectorAll(".key").forEach(key => {
  key.addEventListener("click", function () {
    const note = this.dataset.key;
    playSound(note);
    animate(this);
  });
});

// KEYBOARD EVENT
document.addEventListener("keydown", (e) => {
  let key;

  switch (e.key) {
    case "1": key = 1; break;
    case "2": key = 2; break;
    case "3": key = 3; break;
    case "4": key = 4; break;
    case "5": key = 5; break;
    case "6": key = 6; break;
    case "7": key = 7; break;
    case "8": key = 8; break;
    case "9": key = 9; break;
    case "0": key = 10; break;

    case "q": key = 11; break;
    case "w": key = 12; break;
    case "e": key = 13; break;
    case "r": key = 14; break;
    case "t": key = 15; break;
    case "y": key = 16; break;
    case "u": key = 17; break;

    default: key = null;
  }

  if (key) {
    playSound(key);

    const el = document.querySelector(`[data-key="${key}"]`);
    if (el) animate(el);
  }
});