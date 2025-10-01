// ==========================
// Hamburger Menu Toggle
// ==========================
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

// Toggle menu on hamburger click
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Close menu when a link is clicked (for mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('show');
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (navLinks.classList.contains('show') &&
      !navLinks.contains(e.target) &&
      !navToggle.contains(e.target)) {
    navLinks.classList.remove('show');
  }
});

// ==========================
// Typing Animation for Subtitle (repeatable)
// ==========================
const subtitle = document.getElementById('subtitle');
const text = "Aspiring Software Developer";
let cursorInterval;

function startTyping() {
  let index = 0;
  subtitle.innerHTML = "<span id='typed'></span><span id='cursor'>|</span>";
  const typed = document.getElementById('typed');
  const cursor = document.getElementById('cursor');

  if (cursorInterval) clearInterval(cursorInterval);

  function typeLetter() {
    if (index < text.length) {
      typed.textContent += text[index];
      index++;
      setTimeout(typeLetter, 100);
    } else {
      cursor.style.visibility = 'visible';
      cursorInterval = setInterval(() => {
        cursor.style.visibility = (cursor.style.visibility === 'visible') ? 'hidden' : 'visible';
      }, 500);
    }
  }
  typeLetter();
}

// Trigger typing when subtitle enters viewport
new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) startTyping();
  });
}, { threshold: 0.5 }).observe(subtitle);

// ==========================
// Generic function to animate any section with cards (excluding projects)
// ==========================
function animateCards(sectionId, cardSelector, stagger = 150) {
  const section = document.getElementById(sectionId);
  const cards = document.querySelectorAll(cardSelector);

  function show() {
    cards.forEach((card, index) => {
      setTimeout(() => card.classList.add("show"), index * stagger);
    });
  }

  function hide() {
    cards.forEach(card => card.classList.remove("show"));
  }

  new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) show();
      else hide();
    });
  }, { threshold: 0.3 }).observe(section);
}

// ==========================
// Initialize animations (exclude project fade-in)
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  animateCards("skills", ".skill-card", 200);
  animateCards("education", ".edu-card", 200);
  animateCards("certifications", "#certifications .card", 150);
});
