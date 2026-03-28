document.addEventListener("DOMContentLoaded", () => {
  const fadeElements = document.querySelectorAll(".fade-section, .fade-on-load");

  // Show header elements immediately on load.
  document.querySelectorAll(".fade-on-load").forEach((el) => {
    requestAnimationFrame(() => el.classList.add("is-visible"));
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  fadeElements.forEach((el) => {
    if (el.classList.contains("fade-section")) {
      observer.observe(el);
    }
  });
});
