/**
 * Animal Vital Rescue Charity Organisation - Interactive Behaviors
 * Handles sticky header, mobile menu, search modal, hero slideshow,
 * animated counters, image carousels, gallery filter & lightbox,
 * scroll-to-top, and Netlify Forms submission.
 */
(function () {
  "use strict";

  const SEARCH_INDEX = [
    {
      title: "Home",
      url: "index.html",
      description: "Animals Vital Rescue Charity Organisation — shelter, care, and love for farm animals."
    },
    {
      title: "About Us",
      url: "about-us.html",
      description: "The story behind our movement, Mahatma Gandhi quote, and our key priorities."
    },
    {
      title: "Campaign",
      url: "campaign.html",
      description: "Free cage system advocacy, Foresight Farms meeting, photo gallery, and impact stats."
    },
    {
      title: "Contact Us",
      url: "contact-us.html",
      description: "Office in Ibadan South-West, Nigeria, phone +2347034915636, and contact form."
    },
    {
      title: "Blog",
      url: "blog.html",
      description: "Read posts and educate yourself on the right way to treat farm animals."
    },
    {
      title: "Why Animal Welfare Is Also a Public Health Issue",
      url: "why-animal-welfare-is-also-a-public-health-issue.html",
      description: "October 26, 2026 — How humane, lower-density farming reduces disease spread and antibiotic overuse."
    },
    {
      title: "5 Ways to Volunteer for Farm Animal Welfare Without Working on a Farm",
      url: "5-ways-to-volunteer-for-farm-animal-welfare-without-working-on-a-farm.html",
      description: "October 12, 2026 — Five practical ways to volunteer through outreach, digital advocacy, research, storytelling, and events."
    },
    {
      title: "Teaching Empathy Early: Why Youth Education Is Key to Farm Animal Welfare",
      url: "teaching-empathy-early-why-youth-education-is-key-to-farm-animal-welfare.html",
      description: "September 18, 2026 — How school workshops and youth volunteer programs build lasting empathy for farm animals."
    },
    {
      title: "Why Cage-Free Farming Makes Sense for Both Animals and Nigerian Farmers",
      url: "why-cage-free-farming-makes-sense-for-both-animals-and-nigerian-farmers.html",
      description: "September 4, 2026 — How cage-free systems improve hen welfare, lower veterinary costs, and build market value."
    },
    {
      title: "No Excuse for Abuse: Fighting for Cage-Free Chickens in Africa",
      url: "no-excuse-for-abuse-fighting-for-cage-free-chickens-in-africa.html",
      description: "February 16, 2024 — Advocating for Nigeria's chicken farms to adopt cage-free systems."
    }
  ];

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderAndScrollTop();
    initMobileDrawer();
    initSearchModal();
    initHeroSlideshow();
    initCounters();
    initCarousels();
    initGalleryAndLightbox();
    initContactForm();
  });

  function initHeaderAndScrollTop() {
    const header = document.getElementById("siteHeader");
    const scrollTopBtn = document.getElementById("scrollTopBtn");

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle("is-scrolled", y > 40);
      }
      if (scrollTopBtn) {
        scrollTopBtn.classList.toggle("is-visible", y > 300);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function initMobileDrawer() {
    const toggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (!toggle || !drawer) return;

    toggle.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initSearchModal() {
    const trigger = document.getElementById("searchTrigger");
    const modal = document.getElementById("searchModal");
    const closeBtn = document.getElementById("searchClose");
    const input = document.getElementById("searchInput");
    const results = document.getElementById("searchResults");
    if (!trigger || !modal || !input || !results) return;

    function renderResults(query) {
      const q = query.trim().toLowerCase();
      const matches = q
        ? SEARCH_INDEX.filter(
            (item) =>
              item.title.toLowerCase().includes(q) ||
              item.description.toLowerCase().includes(q)
          )
        : SEARCH_INDEX;

      if (matches.length === 0) {
        results.innerHTML = '<p style="color:#646464;margin:8px 0;">No matching pages or posts found.</p>';
        return;
      }

      results.innerHTML = matches
        .map(
          (item) =>
            `<a class="search-result-item" href="${item.url}">` +
            `<strong>${escapeHtml(item.title)}</strong>` +
            `<span>${escapeHtml(item.description)}</span>` +
            `</a>`
        )
        .join("");
    }

    function openModal() {
      modal.classList.add("is-open");
      renderResults("");
      setTimeout(() => input.focus(), 50);
    }

    function closeModal() {
      modal.classList.remove("is-open");
    }

    trigger.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    input.addEventListener("input", () => renderResults(input.value));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  function initHeroSlideshow() {
    const container = document.querySelector("[data-hero-slideshow]");
    if (!container) return;
    const slides = Array.from(container.querySelectorAll(".hero-slide"));
    if (slides.length < 2) return;

    let current = 0;
    setInterval(() => {
      slides[current].classList.remove("is-active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("is-active");
    }, 5000);
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-counter-target]");
    if (counters.length === 0) return;

    function animateCounter(el) {
      if (el.dataset.animated === "true") return;
      el.dataset.animated = "true";

      const target = parseInt(el.dataset.counterTarget, 10) || 0;
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = String(target);
        }
      }

      requestAnimationFrame(tick);
    }

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  function initCarousels() {
    document.querySelectorAll("[data-carousel]").forEach((carousel) => {
      const track = carousel.querySelector(".carousel-track");
      const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
      const prevBtn = carousel.querySelector("[data-carousel-prev]");
      const nextBtn = carousel.querySelector("[data-carousel-next]");
      const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
      if (!track || slides.length < 2) return;

      let index = 0;
      let timer = null;

      function goTo(nextIndex) {
        index = (nextIndex + slides.length) % slides.length;
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
      }

      function startAuto() {
        stopAuto();
        timer = setInterval(() => goTo(index + 1), 5000);
      }

      function stopAuto() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      }

      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          goTo(index - 1);
          startAuto();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          goTo(index + 1);
          startAuto();
        });
      }

      dots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
          goTo(i);
          startAuto();
        });
      });

      carousel.addEventListener("mouseenter", stopAuto);
      carousel.addEventListener("mouseleave", startAuto);
      startAuto();
    });
  }

  function initGalleryAndLightbox() {
    const filterBtns = Array.from(document.querySelectorAll(".gallery-filter-btn"));
    const items = Array.from(document.querySelectorAll(".gallery-item"));
    const lightbox = document.getElementById("lightboxModal");
    const lightboxImg = document.getElementById("lightboxImage");
    const lightboxCap = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));

        items.forEach((item) => {
          const cat = item.dataset.category || "";
          const show = filter === "all" || cat === filter;
          item.classList.toggle("is-hidden", !show);
        });
      });
    });

    if (!lightbox || !lightboxImg) return;

    items.forEach((item) => {
      item.addEventListener("click", () => {
        const src = item.dataset.full || "";
        const caption = item.dataset.caption || "";
        lightboxImg.src = src;
        lightboxImg.alt = caption || "Gallery photo";
        if (lightboxCap) lightboxCap.textContent = caption;
        lightbox.classList.add("is-open");
      });
    });

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightboxImg.removeAttribute("src");
    }

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("contactFormStatus");
    if (!form || !status) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form-status";
      status.textContent = "";

      if (window.location.protocol === "file:") {
        status.className = "form-status is-error";
        status.textContent =
          "Form submission activates automatically once deployed to Netlify (previewed locally via file://).";
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const formData = new FormData(form);
        const body = new URLSearchParams(formData).toString();
        const endpoint = window.location.pathname || "/";
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body
        });

        if (res.ok) {
          form.reset();
          status.className = "form-status is-success";
          status.textContent = "Thank you! Your message has been sent successfully.";
        } else {
          throw new Error("HTTP " + res.status);
        }
      } catch (err) {
        status.className = "form-status is-error";
        status.textContent =
          "Could not send message right now (" +
          (err && err.message ? err.message : "network error") +
          "). Please email admin@animalvitalrecuecharityorganisation.netlify.app directly.";
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
})();
