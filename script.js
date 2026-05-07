// Smooth scroll for the floating version nav
document.querySelectorAll(".vn-item").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Active state on the floating nav based on which hero is in view
const sections = ["v1", "v2", "v3", "v4", "v5"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const navItems = new Map(
  Array.from(document.querySelectorAll(".vn-item")).map((el) => [
    el.getAttribute("href").slice(1),
    el,
  ])
);

const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const item = navItems.get(entry.target.id);
      if (!item) return;
      if (entry.isIntersecting) {
        navItems.forEach((el) => {
          el.style.background = "";
          el.style.color = "";
        });
        item.style.background = "var(--navy-900, #04223a)";
        item.style.color = "#fff";
      }
    });
  },
  { threshold: 0.45 }
);

sections.forEach((s) => obs.observe(s));
