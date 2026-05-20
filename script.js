// Mobile menu
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

// Close the mobile menu after clicking a navigation link
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
  });
});

// Image slider
const slides = document.querySelectorAll(".slide");
const prevSlide = document.querySelector("#prevSlide");
const nextSlide = document.querySelector("#nextSlide");
const sliderDots = document.querySelector("#sliderDots");
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove("active"));
  slides[index].classList.add("active");

  sliderDots.querySelectorAll("button").forEach((dot) => {
    dot.classList.remove("active");
  });
  sliderDots.children[index].classList.add("active");
}

function goToNextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function goToPreviousSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

// Create one dot button for each slide
slides.forEach((slide, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

  dot.addEventListener("click", () => {
    currentSlide = index;
    showSlide(currentSlide);
  });

  sliderDots.appendChild(dot);
});

prevSlide.addEventListener("click", goToPreviousSlide);
nextSlide.addEventListener("click", goToNextSlide);

// Automatically change the slider every 5 seconds
setInterval(goToNextSlide, 5000);
showSlide(currentSlide);

// Smooth reveal animation when sections enter the screen
const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

revealItems.forEach((item) => {
  revealObserver.observe(item);
});

// Custom cake order form
const orderForm = document.querySelector("#orderForm");
const formMessage = document.querySelector("#formMessage");

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  formMessage.textContent =
    "Thank you! Sweet Crumbs received your custom cake request.";
  orderForm.reset();
});
