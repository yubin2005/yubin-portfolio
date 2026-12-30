const form = document.getElementById("contactForm");

if (form) {
  const status = document.getElementById("statusMessage");
  const button = form.querySelector("button");
  const label = button.querySelector("span");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled) return;

    button.disabled = true;
    label.textContent = "Sending…";
    status.textContent = "";
    status.classList.remove("error");

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout?.(15000),
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      status.textContent = "Thanks for reaching out! Your message was sent.";
    } catch {
      status.classList.add("error");
      status.textContent = "I couldn’t confirm delivery. Please try again or email me directly.";
    } finally {
      button.disabled = false;
      label.textContent = "Send message";
    }
  });
}

// Keep the active link in sync with the visible section when scrolling on the homepage.
if (document.querySelector(".hero")) {
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = Array.from(links, (link) => document.querySelector(link.hash));
  const header = document.querySelector(".site-header");
  let current = -1;

  function updateNavigation() {
    const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const offset = header.offsetHeight + 60;
    let active = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= offset) active = index;
    });
    if (nearBottom) {
      // On tall screens several anchors can share the same scroll position.
      const target = sections.findIndex((section) => "#" + section.id === location.hash);
      if (target >= 0 && sections[target].getBoundingClientRect().top >= header.offsetHeight) {
        active = target;
      } else if (window.scrollY > 0) {
        active = sections.length - 1;
      }
    }
    if (active === current) return;
    current = active;
    links.forEach((link, index) => {
      if (index === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", updateNavigation, { passive: true });
  window.addEventListener("resize", updateNavigation);
  window.addEventListener("hashchange", updateNavigation);
  updateNavigation();
}
