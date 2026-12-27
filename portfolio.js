// Navbar scroll state
const navbar = document.getElementById("navbar");
window.addEventListener(
  "scroll",
  () => {
    navbar.classList.toggle("scrolled", window.scrollY > 10);
  },
  { passive: true },
);

// Mobile nav toggle
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");

// Active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navLinkEls = document.querySelectorAll(".navLink");
window.addEventListener(
  "scroll",
  () => {
    let current = "";
    sections.forEach((s) => {
      const rect = s.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) current = s.id;
    });
    navLinkEls.forEach((l) =>
      l.classList.toggle("active", l.getAttribute("href") === "#" + current),
    );
  },
  { passive: true },
);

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

const suggestions = [
  [
    "Software developer opportunity",
    "Hi Rajeshwaran,\n\nI’d like to discuss a software engineering role on our team. Are you available for a call this week?",
  ],
  [
    "Project inquiry",
    "Hi Rajeshwaran,\n\nI’d like to talk about a project and learn more about your availability.",
  ],
];
insertSuggestion(subjectField, () => suggestions[0][0]);
insertSuggestion(messageField, () => suggestions[0][1]);
document.querySelectorAll(".templates button").forEach(
  (button, i) =>
    (button.onclick = () => {
      if (
        [subjectField, messageField].some(
          (field, k) =>
            field.value.trim() &&
            !suggestions.some((pair) => pair[k] === field.value),
        ) &&
        !confirm("Replace your subject and message with this template?")
      )
        return;
      [subjectField.value, messageField.value] = suggestions[i];
      messageField.focus();
    }),
);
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
// Replay the same 30 sample orders, adding one successful retry to each 503.
// The chart shows end-to-end latency per order, including the retry.
const baseline = [
  98, 110, 78, 92, 140, 117, 108, 385, 164, 121, 154, 115, 96, 125, 248, 410,
  184, 144, 167, 110, 125, 102, 320, 355, 186, 110, 140, 99, 114, 140,
];
const retryLatency = new Map([
  [7, 95],
  [15, 120],
  [23, 86],
]);
let retries = false;
function displayRun() {
  const times = baseline.map((ms, i) =>
    retries ? ms + (retryLatency.get(i) ?? 0) : ms,
  );
  const failures = [];
  const path = times
    .map((ms, i) => {
      const x = (420 * i) / (times.length - 1);
      const y = 90 - ms * 0.16;
      if (retryLatency.has(i)) failures.push([x, y]);
      return (i === 0 ? "M" : "L") + x + " " + y;
    })
    .join(" ");
  document.querySelector("#series").setAttribute("d", path);
  document.querySelector("#area").setAttribute("d", path + " L420 90 H0 Z");
  document.querySelector("#points").replaceChildren(
    ...failures.map(([x, y]) => {
      const point = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "circle",
      );
      point.setAttribute("cx", x);
      point.setAttribute("cy", y);
      point.setAttribute("r", 4);
      return point;
    }),
  );
  document.querySelector("#requests").textContent =
    times.length + (retries ? failures.length : 0);
  document.querySelector("#errors").textContent = retries ? 0 : failures.length;
  document.querySelector("#run span").textContent = retries
    ? "Disable retries"
    : "Run with retries";
  document.querySelector("#latency").textContent =
    Math.round(times.reduce((a, b) => a + b, 0) / times.length) + " ms";
  document.querySelector("#run-id").textContent = retries
    ? "Retries on"
    : "Retries off";
}
displayRun();
document.querySelector("#run").addEventListener("click", () => {
  retries = !retries;
  displayRun();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document
      .querySelector(".chart")
      .animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }], {
        duration: 420,
        easing: "ease-out",
      });
  }
});

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const extra = document.querySelector("#extra");
function showPayment() {
  const due = 30000 - extra.valueAsNumber;
  const percent = (50000 - due) / 500;
  document.querySelector("#balance").value = currency.format(due);
  document.querySelector("#paid").textContent = currency.format(
    extra.valueAsNumber,
  );
  extra.setAttribute("aria-valuetext", currency.format(extra.valueAsNumber));
  document.querySelector(".ring").style.setProperty("--paid", percent + "%");
  document.querySelector("#percent").textContent = percent + "% paid";
}
extra.addEventListener("input", showPayment);
showPayment();

const rooms = [
  { name: "A101", projector: true, occupied: [2, 4, 5, 8] },
  { name: "A102", projector: false, occupied: [1, 3, 6] },
  { name: "B201", projector: true, occupied: [3, 4, 6, 7] },
];
const projector = document.querySelector("#projector");
const periods = document.querySelector("#periods");
let selected = 1;
function findRooms() {
  const free = rooms.filter(
    (room) =>
      !room.occupied.includes(selected) &&
      (!projector.checked || room.projector),
  );
  document.querySelector("#rooms").value = free.length
    ? "Available: " + free.map((room) => room.name).join(", ")
    : "No match. Try another period.";
  for (const button of periods.children)
    button.setAttribute(
      "aria-pressed",
      Number(button.textContent) === selected,
    );
}
for (let period = 1; period <= 8; period++) {
  const button = document.createElement("button");
  button.textContent = period;
  button.setAttribute("aria-label", "Period " + period);
  button.addEventListener("click", () => {
    selected = period;
    findRooms();
  });
  periods.append(button);
}
projector.addEventListener("change", findRooms);
findRooms();

function menu(open) {
  hamburger.setAttribute("aria-expanded", open);
  hamburger.classList.toggle("open", open);
  mobileNav.classList.toggle("open", open);
  mobileNav.inert = !open;
}
hamburger.onclick = () => menu(mobileNav.inert);
document.addEventListener("click", (event) => {
  if (!hamburger.contains(event.target)) menu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mobileNav.inert) {
    menu(false);
    hamburger.focus();
  }
});
matchMedia("(max-width:900px)").onchange = () => menu(false);
const theme = document.querySelector("#theme");
function night(on) {
  document.documentElement.classList.toggle("dark", on);
  theme.setAttribute("aria-pressed", on);
}
try {
  night(localStorage.getItem("night") === "true");
} catch {}
theme.onclick = () => {
  night(!document.documentElement.classList.contains("dark"));
  try {
    localStorage.setItem("night", theme.getAttribute("aria-pressed"));
  } catch {}
};
const slides = [...document.querySelectorAll(".slide")];
let current = 0;
document.querySelectorAll(".selector button").forEach(
  (button, i) =>
    (button.onclick = () => {
      current = (current + (i ? 1 : -1) + slides.length) % slides.length;
      slides.forEach((slide, index) => (slide.hidden = index !== current));
      document.querySelector("#count").textContent =
        current + 1 + " / " + slides.length;
    }),
);
if (
  !matchMedia("(prefers-reduced-motion:reduce)").matches &&
  "IntersectionObserver" in window
) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("pending");
          observer.unobserve(entry.target);
        }
      }),
    { rootMargin: "80px" },
  );
  document.querySelectorAll(".reveal").forEach((el) => {
    el.classList.add("pending");
    observer.observe(el);
  });
}
window.dispatchEvent(new Event("scroll"));
