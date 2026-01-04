// Smooth page loader hide
window.addEventListener("load", () => {
  const loader = document.querySelector(".page-loader");
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 800);
});

// Dynamic Island mobile nav
const dynamicIsland = document.getElementById("dynamic-island");
const diSmall = document.getElementById("di-small");
const diClose = document.getElementById("di-close");
const diLinks = document.querySelectorAll(".di-link");

if (diSmall) {
  diSmall.addEventListener("click", (e) => {
    e.stopPropagation();
    dynamicIsland.classList.add("open");
  });
}

if (diClose) {
  diClose.addEventListener("click", (e) => {
    e.stopPropagation();
    dynamicIsland.classList.remove("open");
  });
}

// Close when clicking outside on mobile
document.addEventListener("click", (e) => {
  if (!dynamicIsland.contains(e.target)) {
    dynamicIsland.classList.remove("open");
  }
});

// Close island when clicking one of the links
diLinks.forEach((link) => {
  link.addEventListener("click", () => {
    dynamicIsland.classList.remove("open");
  });
});

// FAQ accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const btn = item.querySelector(".faq-question");
  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    // close all
    faqItems.forEach((i) => i.classList.remove("open"));
    // toggle current
    if (!isOpen) {
      item.classList.add("open");
    }
  });
});
