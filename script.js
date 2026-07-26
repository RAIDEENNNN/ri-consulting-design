const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav a");
const form = document.querySelector(".contact-form");
const counters = document.querySelectorAll("[data-count]");
const revealItems = document.querySelectorAll(".reveal");
const credentialCards = document.querySelectorAll(".credential-card");
const credentialTitle = document.querySelector("[data-credential-title]");
const credentialDetail = document.querySelector("[data-credential-detail]");
const comparisonToggle = document.querySelector("[data-toggle-comparison]");
const comparison = document.querySelector(".comparison");
const comparisonSlider = document.querySelector("[data-comparison-slider]");

const formatCounter = (element, value) => {
  const suffix = element.tagName === "SPAN" ? "+" : "";
  element.textContent = `${Math.round(value).toLocaleString()}${suffix}`;
};

const animateCounter = (element) => {
  if (element.dataset.counted === "true") return;
  element.dataset.counted = "true";

  const target = Number(element.dataset.count);
  const duration = 1400;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    formatCounter(element, target * eased);

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      formatCounter(element, target);
    }
  };

  requestAnimationFrame(tick);
};

toggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 6, 5) * 60}ms`;
});

window.addEventListener("scroll", () => {
  header?.classList.toggle("scrolled", window.scrollY > 24);
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("in-view");
        if (entry.target.matches("[data-count]")) {
          animateCounter(entry.target);
        }
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.25 }
  );

  counters.forEach((counter) => observer.observe(counter));
  revealItems.forEach((item) => observer.observe(item));
} else {
  counters.forEach(animateCounter);
  revealItems.forEach((item) => item.classList.add("in-view"));
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  const original = button.textContent;
  const note = form.querySelector("[data-form-note]");
  const formData = new FormData(form);
  const name = formData.get("name") || "";
  const email = formData.get("email") || "";
  const company = formData.get("company") || "";
  const interest = formData.get("interest") || "";
  const preferredTime = formData.get("preferredTime") || "";
  const message = formData.get("message") || "";
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company}`,
    `Interest: ${interest}`,
    `Preferred time: ${preferredTime || "Not specified"}`,
    "",
    "Message:",
    message || "Please contact me about this enquiry."
  ].join("\n");
  const subject = `Website enquiry from ${company || name || "prospective client"}`;
  const mailto = `mailto:info@riconsulting.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  button.textContent = "Opening Email";
  button.disabled = true;
  if (note) note.textContent = "Your email app should open with the enquiry prepared. Review it, then send.";
  window.location.href = mailto;

  window.setTimeout(() => {
    button.textContent = original;
    button.disabled = false;
    if (note) note.textContent = "Submitting opens a prepared email to R&I Consulting so the enquiry can be sent from your own mailbox.";
  }, 1800);
});

credentialCards.forEach((card) => {
  card.addEventListener("click", () => {
    credentialCards.forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
    if (credentialTitle) credentialTitle.textContent = card.dataset.title || "";
    if (credentialDetail) credentialDetail.textContent = card.dataset.detail || "";
  });
});

comparisonToggle?.addEventListener("click", () => {
  const isNew = comparison?.classList.toggle("new");
  if (comparison && isNew) comparison.style.setProperty("--split", "0%");
  if (comparison && !isNew) comparison.style.setProperty("--split", `${comparisonSlider?.value || 48}%`);
  comparisonToggle.textContent = isNew ? "Show Current Website" : "Show Redesign";
});

comparisonSlider?.addEventListener("input", (event) => {
  comparison?.classList.remove("new");
  comparison?.style.setProperty("--split", `${event.target.value}%`);
  if (comparisonToggle) comparisonToggle.textContent = "Show Redesign";
});
