// const menuToggle = document.getElementById("menuToggle");
// const navLinks = document.getElementById("navLinks");
// const links = document.querySelectorAll(".nav-link");
// const sections = document.querySelectorAll("section[id]");

// // 1. Mobile menu toggle
// menuToggle.addEventListener("click", () => {
//   const isOpen = navLinks.classList.toggle("open");
//   menuToggle.setAttribute("aria-expanded", isOpen);
// });

// // Link click karte hi mobile menu band ho jaye
// links.forEach((link) => {
//   link.addEventListener("click", () => {
//     navLinks.classList.remove("open");
//     menuToggle.setAttribute("aria-expanded", "false");
//   });
// });

// // 2. Active scroll highlight (IntersectionObserver)
// const observer = new IntersectionObserver(
//   (entries) => {
//     entries.forEach((entry) => {
//       if (!entry.isIntersecting) return;

//       const id = entry.target.getAttribute("id");
//       links.forEach((link) => {
//         link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
//       });
//     });
//   },
//   {
//     rootMargin: "-35% 0px -55% 0px",
//     threshold: 0
//   }
// );

// sections.forEach((section) => observer.observe(section));











const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const links = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

function setActiveLink(id) {
  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
  });
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    const targetId = link.getAttribute("href").slice(1);
    setActiveLink(targetId);
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      setActiveLink(entry.target.id);
    });
  },
  {
    rootMargin: "-30% 0px -55% 0px",
    threshold: 0
  }
);

sections.forEach((section) => observer.observe(section));





const portfolioImages = document.querySelectorAll(".main-div img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

portfolioImages.forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Peeche ka page scroll na ho
  });
});

// Close button click par band karein
lightboxClose.addEventListener("click", closeLightbox);

// Dark background par click karne se band karein
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Keyboard Escape key se band karein
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});
