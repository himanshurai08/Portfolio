/*=============== SWIPER PROJECTS ===============*/
let swiperProjects = new Swiper(".projects__swiper", {
  loop: true,
  spaceBetween: 30,
  grabCursor: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  breakpoints: {
    320: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});



// Typewriter Effect
const professionEl = document.querySelector(".home__profession");
const professions = ["Data Analyst", "AI Developer", "ML Engineer", "Web Innovator"];
let i = 0;

function typeProfession() {
  professionEl.textContent = professions[i];
  i = (i + 1) % professions.length;
}
setInterval(typeProfession, 2500);

/*=============== COPY EMAIL ===============*/
const copyEmailBtn = document.getElementById("copy-email");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", () => {
    const email = "raihimanshu687@gmail.com";
    navigator.clipboard.writeText(email).then(() => {
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => (copyEmailBtn.textContent = "Copy Email"), 2000);
    });
  });
}

/*=============== ACTIVE NAV LINK ON SCROLL ===============*/
const sections = document.querySelectorAll("section[id]");
function scrollActive() {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 80,
      sectionId = current.getAttribute("id"),
      navLink = document.querySelector(".nav__menu a[href*=" + sectionId + "]");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLink?.classList.add("active-link");
    } else {
      navLink?.classList.remove("active-link");
    }
  });
}
window.addEventListener("scroll", scrollActive);

/*=============== CURRENT YEAR FOOTER ===============*/
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/*=============== SCROLL REVEAL ANIMATIONS ===============*/
// Replace in main.js near ScrollReveal section
const sr = ScrollReveal({
  origin: "bottom",
  distance: "60px",
  duration: 1200,
  delay: 200,
  opacity: 0,
  easing: "ease-in-out",
});

sr.reveal(".home__content", { origin: "top" });
sr.reveal(".home__img", { delay: 300, scale: 0.9 });
sr.reveal(".about__description", { delay: 400, distance: "80px" });
sr.reveal(".project__item", { interval: 200, scale: 0.95 });
sr.reveal(".work__item", { interval: 150 });
sr.reveal(".service__item", { interval: 150 });
sr.reveal(".contact__container", { delay: 200, distance: "50px" });

/*=============== NAVBAR SHOW / HIDE ON SCROLL ===============*/
let lastScrollY = window.scrollY;
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > lastScrollY && window.scrollY > 200) {
    header.style.transform = "translateY(-100%)";
  } else {
    header.style.transform = "translateY(0)";
  }
  lastScrollY = window.scrollY;
});
