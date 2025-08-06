let currentSlide = 0;
const totalSlides = document.querySelectorAll(".slide").length;
const wrapper = document.getElementById("slides-wrapper");
const mainContainer = document.getElementById("main-container");
const phoneFixed = document.getElementById("phone-fixed");
let isScrolling = false;

const slideTitles = ["Welcome", "Features", "Get Started"];
const navButtons = document.getElementById("nav-buttons");
const phoneScreenImage = document.getElementById("phone-screen-image");

function updatePhoneImage(index) {
  phoneScreenImage.src = phoneImages[index];
}

const phoneImages = [
  "images/frame1.png",
  "images/frame2.png",
  "images/frame3.png"
];

function createNavButtons() {
  slideTitles.forEach((title, idx) => {
    const btn = document.createElement("button");
    btn.textContent = title;
    btn.className = "btn";
    btn.onclick = () => goToSlide(idx);
    navButtons.appendChild(btn);
  });
}

function updateNavButtonsActive(index) {
  [...navButtons.children].forEach((btn, idx) => {
    btn.classList.toggle("active", idx === index);
  });
}

function goToSlide(index) {
  if (index >= 0 && index < totalSlides) {
    currentSlide = index;
    wrapper.style.transform = `translateY(-${index * 100}vh)`;
    updateNavButtonsActive(index);

    // Dark mode for last slide
    if (index === totalSlides - 1) {
      mainContainer.style.backgroundColor = "#000";
      mainContainer.style.color = "#fff";
    } else {
      mainContainer.style.backgroundColor = "#fff";
      mainContainer.style.color = "#000";
    }

    // Update phone image
document.getElementById("phone-screen-image").src = phoneImages[index];
  }
}

function debounceScroll(direction) {
  if (isScrolling) return;
  isScrolling = true;
  if (direction === "down") goToSlide(currentSlide + 1);
  else goToSlide(currentSlide - 1);
  setTimeout(() => {
    isScrolling = false;
  }, 800);
}

window.addEventListener("wheel", e => {
  if (e.deltaY > 0) debounceScroll("down");
  else debounceScroll("up");
});

window.addEventListener("keydown", e => {
  if (e.key === "ArrowDown") debounceScroll("down");
  if (e.key === "ArrowUp") debounceScroll("up");
});

createNavButtons();
updateNavButtonsActive(currentSlide);
