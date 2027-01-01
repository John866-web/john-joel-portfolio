"use strict";

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {

  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const year = document.querySelector("#year");
  const topButton = document.querySelector(".to-top");

  if (year) year.textContent = new Date().getFullYear();

  /* Header shadow + back to top */
  const onScroll = () => {
    header?.classList.toggle("scrolled", window.scrollY > 30);
    topButton?.classList.toggle("visible", window.scrollY > 550);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  topButton?.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );

  /* Mobile menu */
  const closeMenu = () => {
    navLinks?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  };

  menuButton?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navLinks?.querySelectorAll("a").forEach(link =>
    link.addEventListener("click", closeMenu)
  );

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeMenu();
  });

  /* Active nav link */
  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach(a =>
        a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
      );
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  sections.forEach(s => sectionObserver.observe(s));

  /* Project filter + live count */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const countEl = document.querySelector(".project-count strong");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let visible = 0;

      filterButtons.forEach(item =>
        item.classList.toggle("active", item === button)
      );

      projectCards.forEach(card => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
        if (matches) {
          visible++;
          card.classList.remove("in-view");
          requestAnimationFrame(() =>
            requestAnimationFrame(() => card.classList.add("in-view"))
          );
        }
      });

      if (countEl) countEl.textContent = String(visible).padStart(2, "0");
    });
  });

  /* Scroll reveal, with safety fallback */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("in-view"));
  }

  /* Edhuvum miss aanaalum 2.5 sec la ellame theriyum */
  setTimeout(() => {
    revealEls.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) el.classList.add("in-view");
    });
  }, 2500);

  /* Skills accordion */
  document.querySelectorAll(".skill-row").forEach(row => {
    row.addEventListener("click", () => {
      const wasOpen = row.classList.contains("open");
      document.querySelectorAll(".skill-row").forEach(r => r.classList.remove("open"));
      if (!wasOpen) row.classList.add("open");
    });
  });

});