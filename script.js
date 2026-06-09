/* =========================
   TYPING ANIMATION
========================= */

const roles = [
  "Full Stack Web Developer",
  "Frontend Developer",
  "AI Enthusiast",
  "Problem Solver"
];

const typingText = document.getElementById("typing-text");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typingText.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    typingText.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();


/* =========================
   MOBILE MENU
========================= */

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


/* =========================
   CLOSE MENU ON LINK CLICK
========================= */

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});


/* =========================
   SMOOTH SCROLLING
========================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {

    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }

  });
});


/* =========================
   SCROLL PROGRESS BAR
========================= */

const progressBar = document.querySelector(".progress-bar");

window.addEventListener("scroll", () => {

  const scrollTop = window.scrollY;

  const docHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress = (scrollTop / docHeight) * 100;

  progressBar.style.width = progress + "%";
});


/* =========================
   ACTIVE NAVBAR LINKS
========================= */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }

  });

  navItems.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }

  });

});


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(
  ".section, .project-card, .skill-card, .stat-card, .certificate-card, .achievement-card"
);

function revealOnScroll() {

  revealElements.forEach(element => {

    const windowHeight = window.innerHeight;

    const revealTop = element.getBoundingClientRect().top;

    const revealPoint = 120;

    if (revealTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }

  });

}

revealElements.forEach(item => {
  item.classList.add("reveal");
});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* =========================
   BACK TO TOP BUTTON
========================= */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if (window.scrollY > 500) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


/* =========================
   DYNAMIC YEAR
========================= */

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}


/* =========================
   CONTACT FORM VALIDATION
========================= */

const form = document.getElementById("contactForm");

if (form) {

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let isValid = true;

    inputs.forEach(input => {

      if (input.value.trim() === "") {
        isValid = false;
      }

    });

    const emailField = form.querySelector(
      'input[type="email"]'
    );

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailField.value)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!isValid) {
      alert("Please fill in all required fields.");
      return;
    }

    alert(
      "Thank you for contacting me! I will get back to you soon."
    );

    form.reset();

  });

}


/* =========================
   LOADING ANIMATION
========================= */

window.addEventListener("load", () => {

  document.body.style.opacity = "1";

});


/* =========================
   OPTIONAL CONSOLE MESSAGE
========================= */

console.log(
  "Portfolio Loaded Successfully 🚀"
);