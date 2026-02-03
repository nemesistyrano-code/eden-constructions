document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     CAROUSEL
  ========================== */
  const images = document.querySelectorAll('.carousel img');
  let index = 0;

  if (images.length > 0) {
    images[index].classList.add('active');

    setInterval(() => {
      images[index].classList.remove('active');
      index = (index + 1) % images.length;
      images[index].classList.add('active');
    }, 4000);
  }

  /* =========================
     SHOW PLANS
  ========================== */
  const showPlansBtn = document.getElementById("showPlans");
  const hiddenPlans = document.querySelectorAll(".hidden-plan");

  if (showPlansBtn) {
    showPlansBtn.addEventListener("click", () => {
      hiddenPlans.forEach(card => {
        card.style.display = "block";
      });
      showPlansBtn.style.display = "none";
    });
  }

  /* =========================
     REVEAL CARDS
  ========================== */
  const reveals = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, { threshold: 0.2 });

  reveals.forEach(el => revealObserver.observe(el));

  /* =========================
     CODE-DRIVEN STEPS
  ========================== */
  const steps = document.querySelectorAll('.code-driven .step');

  // Reveal al hacer scroll
  const stepsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.3 });

  steps.forEach(step => stepsObserver.observe(step));

  // Glow secuencial infinito
  let current = 0;

  function glowStep() {
    steps.forEach(step => step.classList.remove('active'));
    steps[current].classList.add('active');
    current = (current + 1) % steps.length;
  }

  glowStep();
  setInterval(glowStep, 2000);

  /* =========================
     FLOATING VIDEO AD
  ========================== */
  const videos = [
    "assets/branding.mp4",
    "assets/metodos.mp4",
    "assets/planos.mp4",
    "assets/servicios.mp4"
  ];

  let currentVideo = 0;

  const videoEl = document.getElementById("promoVideo");
  const floatBox = document.getElementById("videoFloat");
  const closeBtn = document.getElementById("closeVideo");

  if (!videoEl || !floatBox) return;

  // Mostrar después de 9s
  setTimeout(() => {
    floatBox.classList.add("show");
    videoEl.src = videos[currentVideo];
    videoEl.play();
  }, 9000);

  // Rotar videos
  setInterval(() => {
    currentVideo = (currentVideo + 1) % videos.length;
    videoEl.src = videos[currentVideo];
    videoEl.play();
  }, 15000);

  // Cerrar anuncio
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      floatBox.classList.remove("show");
      videoEl.pause();
    });
  }

  /* =========================
     PREVIEW MODE (DEV ONLY)
  ========================== */
  const PREVIEW_MODE = true; // ← pon true solo para probar

  if (PREVIEW_MODE) {
    floatBox.classList.add("show");
    videoEl.src = videos[0];
    videoEl.play();
  }

});



/* ================= MOBILE MENU ================= */
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});




const gallery = document.querySelector('.plans-gallery');
const next = document.querySelector('.plans-nav .next');
const prev = document.querySelector('.plans-nav .prev');

if (gallery && next && prev) {
  next.addEventListener('click', () => {
    gallery.scrollBy({ left: 300, behavior: 'smooth' });
  });

  prev.addEventListener('click', () => {
    gallery.scrollBy({ left: -300, behavior: 'smooth' });
  });
}