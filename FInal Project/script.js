/* ============================================================
   1. TAHUN OTOMATIS DI FOOTER (tidak perlu diedit)
============================================================ */
document.getElementById("year").textContent = new Date().getFullYear();

/* ============================================================
   2. MENU MOBILE (tidak perlu diedit)
============================================================ */
const navToggle = document.getElementById("navToggle");
const sideNav = document.getElementById("sideNav");

navToggle.addEventListener("click", () => {
  const isOpen = sideNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

// tutup menu mobile saat salah satu link diklik
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    sideNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ============================================================
   3. HIGHLIGHT MENU AKTIF SAAT SCROLL (tidak perlu diedit)
============================================================ */
const sections = document.querySelectorAll("main .section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.remove("is-active"));
        link.classList.add("is-active");
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);
sections.forEach((section) => navObserver.observe(section));

/* ============================================================
   4. ANIMASI MUNCUL SAAT SCROLL (tidak perlu diedit)
============================================================ */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(
  ".about-grid, .skills-grid, .project-card, .cert-board, .contact-grid"
).forEach((el) => el.classList.add("reveal"));

if (!prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
}

/* ============================================================
   5. EFEK KETIK UNTUK ROLE DI HERO
   ✏️ EDIT: ganti daftar "roles" di bawah ini sesuai dirimu
============================================================ */
const roles = [
  "Frontend Developer",
  "UI/UX Enthusiast",
  "Lifelong Learner",
];

const typedRoleEl = document.getElementById("typedRole");
let roleIndex = 0;
let charIndex = roles[0].length;
let isDeleting = false;

function typeLoop() {
  if (prefersReducedMotion) {
    typedRoleEl.textContent = roles[0];
    return;
  }

  const currentRole = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typedRoleEl.textContent = currentRole.substring(0, charIndex);

  let delay = isDeleting ? 45 : 90;

  if (!isDeleting && charIndex === currentRole.length) {
    delay = 1600; // jeda saat teks lengkap
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 300;
  }

  setTimeout(typeLoop, delay);
}
typeLoop();

/* ============================================================
   6. SALIN EMAIL SAAT DIKLIK
   ✏️ EDIT: alamat email diambil otomatis dari atribut data-email di HTML
============================================================ */
const emailCard = document.getElementById("emailCard");
const emailHint = document.getElementById("emailHint");

emailCard.addEventListener("click", async () => {
  const email = emailCard.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    emailHint.textContent = "Copied ✓";
  } catch (err) {
    emailHint.textContent = "gagal menyalin, salin manual ya";
  }
  setTimeout(() => { emailHint.textContent = "klik untuk salin"; }, 2000);
});

/* ============================================================
   7. LIGHTBOX SERTIFIKAT (perbesar gambar saat diklik)
   ✏️ Tidak perlu diedit — otomatis berlaku untuk semua .cert-card
============================================================ */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".cert-card").forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector(".cert-img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("is-open");
  });
});

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightboxImg.src = "";
}
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});