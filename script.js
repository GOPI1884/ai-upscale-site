const navToggle = document.querySelector(".nav-toggle");
const navPanel = document.querySelector(".nav-panel");
const navLinks = document.querySelectorAll(".nav-links a");
const revealItems = document.querySelectorAll(".reveal");
const statValues = document.querySelectorAll(".stat-value");
const particleLayer = document.getElementById("particles");

if (navToggle && navPanel) {
  navToggle.addEventListener("click", () => {
    const isOpen = navPanel.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navPanel.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const animateValue = (element, target) => {
  const duration = 1600;
  const start = performance.now();

  const step = (timestamp) => {
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(eased * target);

    if (target === 8) {
      element.textContent = `${value}K`;
    } else if (target === 98) {
      element.textContent = `${value}%`;
    } else {
      element.textContent = value;
    }

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const target = Number(entry.target.dataset.target);
      animateValue(entry.target, target);
      statsObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.6 }
);

statValues.forEach((stat) => statsObserver.observe(stat));

const createParticle = () => {
  if (!particleLayer) {
    return;
  }

  const particle = document.createElement("span");
  particle.className = "particle";
  particle.style.left = `${Math.random() * 100}%`;
  particle.style.top = `${Math.random() * 100}%`;
  particle.style.setProperty("--move-x", `${(Math.random() - 0.5) * 180}px`);
  particle.style.setProperty("--move-y", `${-120 - Math.random() * 180}px`);
  particle.style.animationDuration = `${8 + Math.random() * 8}s`;
  particle.style.animationDelay = `${Math.random() * 2}s`;
  particleLayer.appendChild(particle);

  window.setTimeout(() => {
    particle.remove();
  }, 16000);
};

for (let index = 0; index < 24; index += 1) {
  createParticle();
}

window.setInterval(createParticle, 900);
