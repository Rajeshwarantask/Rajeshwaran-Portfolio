const hamburger = document.querySelector("#hamburger");
const mobileNav = document.querySelector("#mobileNav");
function setMenu(open) {
  hamburger.setAttribute("aria-expanded", open);
  mobileNav.classList.toggle("open", open);
}
hamburger.onclick = () => setMenu(!mobileNav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!hamburger.contains(e.target)) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mobileNav.classList.contains("open")) {
    setMenu(false);
    hamburger.focus();
  }
});
// Active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navLinkEls = document.querySelectorAll(".navLink");
window.addEventListener(
  "scroll",
  () => {
    let current = "home";
    sections.forEach((s) => {
      const rect = s.getBoundingClientRect();
      if (rect.top <= 120) current = s.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1)
      current = "contact";
    navLinkEls.forEach((link) => {
      const active = link.hash === "#" + current;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  },
  { passive: true },
);

window.dispatchEvent(new Event("scroll"));
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const roles = ["Software Engineer", "Full-Stack Developer", "Backend Developer", "Software Developer"];
const typedEl = document.getElementById("typedRole");
let roleIndex = 0;
setInterval(() => {
  if (motion.matches || document.hidden || window.scrollY > typedEl.offsetTop + typedEl.offsetHeight)
    return;
  typedEl.textContent = roles[roleIndex++ % roles.length];
  typedEl.animate(
    [
      { opacity: 0, transform: "translateY(4px)" },
      { opacity: 1, transform: "none" },
    ],
    { duration: 400 },
  );
}, 4000);

function toggleTestimonial(el) {
  const card = el.closest(".flipCard");
  const front = card.querySelector(".cardFront");
  const back = card.querySelector(".cardBack");
  front.hidden = !front.hidden;
  back.hidden = !front.hidden;
  const target = card.querySelector(front.hidden ? ".backBtn" : ".testimonial-toggle");
  target.focus({ preventScroll: true });
  card.closest("dialog").scrollTop = 0;
}

// Suggested subject and message insertion
const subjectField = document.getElementById("subject");
const messageField = document.getElementById("message");

function insertSuggestion(field, getSuggestion) {
  field.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && !this.value.trim()) {
      e.preventDefault();
      this.value = getSuggestion();
      this.setSelectionRange(this.value.length, this.value.length);
      this.dispatchEvent(new Event("input", { bubbles: true }));
    }
  });
}

// Suggested subject
insertSuggestion(subjectField, () => "Regarding a Software Developer Opportunity");

// Suggested message
insertSuggestion(messageField, () => {
  const recruiterName = document.getElementById("name").value.trim();

  return `Hi Rajeshwaran,

I came across your portfolio and was impressed by your background and work. I'm reaching out regarding a potential [Job Role] opportunity at [Company Name]. I'd love to connect and discuss this further.

Regards,
${recruiterName || "Recruiter"}`;
});

// Contact form submission
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    alert("Please fill in all required fields.");
    return;
  }

  const recipient = "rajeshwaran9585rajesh@gmail.com";

  const emailBody = `${message}

Regards,
${name}
Email: ${email}`;

  const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

  window.location.href = mailtoLink;
});

const skills = [
  "javascript",
  "typescript",
  "react",
  "nodedotjs",
  "express",
  "html5",
  "css",
  "mongodb",
  "postgresql",
  "git",
  "github",
  "postman",
  "docker",
  "cplusplus",
  "python",
  "githubactions",
  "jira",
];

const track = document.querySelector(".logo-track");

track.innerHTML = skills
  .map(
    (skill) => `
      <img
        src="assets/icons/${skill}.svg"
        alt="${skill}"
        width="32" height="32">
    `,
  )
  .join("");

document.querySelectorAll("[data-open]").forEach((trigger) => {
  const dialog = document.getElementById(trigger.dataset.open);
  trigger.addEventListener("click", () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    )
      dialog.close();
  });
});
const machine = document.querySelector(".machine");
machine.addEventListener("pointermove", (event) => {
  if (motion.matches || event.pointerType !== "mouse") return;
  const rect = machine.getBoundingClientRect();
  machine.style.setProperty("--turn", ((event.clientX - rect.left) / rect.width - 0.5) * 22 + "deg");
  machine.style.setProperty("--tilt", (0.5 - (event.clientY - rect.top) / rect.height) * 16 + "deg");
});
machine.addEventListener("pointerleave", () => {
  machine.style.removeProperty("--turn");
  machine.style.removeProperty("--tilt");
});

// Keep source and live links one click away while the project brief is closed.
document.querySelectorAll(".project").forEach((project) => {
  const quick = document.createElement("div");
  quick.className = "quick";
  project.querySelectorAll(".projectLinks a").forEach((link) => quick.append(link.cloneNode(true)));
  project.append(quick);
});
