// Mobile menu toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }
  });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const headerHeight = document.querySelector(".header").offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Cookie popup functionality
const cookiePopup = document.getElementById("cookiePopup");
const acceptCookies = document.getElementById("acceptCookies");
const rejectCookies = document.getElementById("rejectCookies");

// Check if user has already made a choice
function checkCookieChoice() {
  try {
    return localStorage.getItem("cookieChoice");
  } catch (e) {
    return null;
  }
}

function setCookieChoice(choice) {
  try {
    localStorage.setItem("cookieChoice", choice);
  } catch (e) {
    console.log("LocalStorage not available");
  }
}

const cookieChoice = checkCookieChoice();

if (!cookieChoice && cookiePopup) {
  // Show cookie popup after a short delay
  setTimeout(() => {
    cookiePopup.classList.add("show");
  }, 1500);
}

// Accept cookies
if (acceptCookies) {
  acceptCookies.addEventListener("click", () => {
    setCookieChoice("accepted");
    cookiePopup.classList.remove("show");
  });
}

// Reject cookies
if (rejectCookies) {
  rejectCookies.addEventListener("click", () => {
    setCookieChoice("rejected");
    cookiePopup.classList.remove("show");
  });
}

// Close cookie popup when clicking outside
if (cookiePopup) {
  cookiePopup.addEventListener("click", (e) => {
    if (e.target === cookiePopup) {
      setCookieChoice("rejected");
      cookiePopup.classList.remove("show");
    }
  });
}

// Form submission (without alerts)
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form data
    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const phone = contactForm.querySelector('input[type="tel"]').value.trim();

    // Simple validation
    if (!name || !email) {
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return;
    }

    // Simulate form submission
    const submitBtn = contactForm.querySelector(".submit-btn");
    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Wyślij...";
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.textContent = "Wysłano ✓";
      submitBtn.style.background = "linear-gradient(45deg, #10b981, #059669)";
      contactForm.reset();

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = "linear-gradient(45deg, #a855f7, #8b5cf6)";
      }, 3000);
    }, 2000);
  });
}

// Add scroll effect to navbar
// let lastScrollTop = 0;
// const header = document.querySelector(".header");
//
// if (header) {
//   window.addEventListener("scroll", () => {
//     const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
//
//     if (scrollTop > 100) {
//       header.style.background = "rgba(196, 181, 253, 0.95)";
//       header.style.backdropFilter = "blur(15px)";
//       header.style.boxShadow = "0 2px 30px rgba(168, 85, 247, 0.2)";
//     } else {
//       header.style.background =
//         "linear-gradient(135deg, #c4b5fd 0%, #ddd6fe 100%)";
//       header.style.backdropFilter = "none";
//       header.style.boxShadow = "0 2px 20px rgba(168, 85, 247, 0.1)";
//     }
//
//     lastScrollTop = scrollTop;
//   });
// }

// Animate elements on scroll
if ("IntersectionObserver" in window) {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe all feature cards, review cards, and gallery items
  document
    .querySelectorAll(".feature-card, .review-card, .gallery-item")
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      observer.observe(el);
    });
}

// Add loading state for images
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("load", () => {
    img.style.opacity = "1";
  });

  img.addEventListener("error", () => {
    img.style.opacity = "0.5";
    console.log("Image failed to load:", img.src);
  });

  // Set initial state
  if (!img.complete) {
    img.style.opacity = "0";
  }
});

// Preload critical images
const criticalImages = [
  "./assets/lanota-hero.jpg",
  "./assets/lanota-gameplay.jpg",
  "./assets/google-play.png",
  "./assets/logo.png",
];

criticalImages.forEach((src) => {
  const img = new Image();
  img.src = src;
});

// Add parallax effect to hero and about sections
// window.addEventListener("scroll", () => {
//   const scrolled = window.pageYOffset;
//   const rate = scrolled * -0.3;
//
//   const heroImage = document.querySelector(".hero-image img");
//   const aboutImage = document.querySelector(".about-image img");
//
//   if (heroImage && window.innerWidth > 768) {
//     heroImage.style.transform = `translateY(${rate}px)`;
//   }
//
//   if (aboutImage && window.innerWidth > 768) {
//     aboutImage.style.transform = `translateY(${rate * 0.5}px)`;
//   }
// });

// Add hover effects for interactive elements
document.querySelectorAll(".google-play-btn").forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "translateY(-5px) scale(1.02)";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translateY(0) scale(1)";
  });
});

// Enhanced card interactions
document.querySelectorAll(".feature-card, .review-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});

// Add click tracking for analytics (placeholder)
document.addEventListener("click", (e) => {
  // Track clicks on important elements
  if (e.target.closest(".google-play-btn")) {
    console.log("Google Play button clicked");
    // Add analytics tracking here
  }

  if (e.target.closest(".nav-menu a")) {
    console.log("Navigation link clicked:", e.target.textContent);
    // Add analytics tracking here
  }

  if (e.target.closest(".submit-btn")) {
    console.log("Contact form submitted");
    // Add analytics tracking here
  }
});

// Add resize handler for responsive adjustments
let resizeTimeout;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
      if (hamburger) hamburger.classList.remove("active");
      if (navMenu) navMenu.classList.remove("active");
    }

    // Reset parallax effects on mobile
    if (window.innerWidth <= 768) {
      const heroImage = document.querySelector(".hero-image img");
      const aboutImage = document.querySelector(".about-image img");

      if (heroImage) heroImage.style.transform = "translateY(0)";
      if (aboutImage) aboutImage.style.transform = "translateY(0)";
    }
  }, 250);
});

// // Add focus management for accessibility
// document.querySelectorAll("a, button, input").forEach((el) => {
//   el.addEventListener("focus", () => {
//     el.style.outline = "3px solid #a855f7";
//     el.style.outlineOffset = "2px";
//   });
//
//   el.addEventListener("blur", () => {
//     el.style.outline = "none";
//   });
// });

// Add keyboard navigation
document.addEventListener("keydown", (e) => {
  // Close mobile menu with Escape key
  if (e.key === "Escape") {
    if (hamburger && hamburger.classList.contains("active")) {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }

    // Close cookie popup with Escape key
    if (cookiePopup && cookiePopup.classList.contains("show")) {
      setCookieChoice("rejected");
      cookiePopup.classList.remove("show");
    }
  }
});

// Initialize page when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Set initial states
  document.body.style.opacity = "1";

  // Add smooth reveal animation for main sections
  const sections = document.querySelectorAll("section");
  sections.forEach((section, index) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";

    setTimeout(() => {
      section.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }, index * 100);
  });

  console.log("Nixorial website loaded successfully");
});
