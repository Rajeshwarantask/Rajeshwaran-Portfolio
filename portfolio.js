const projects = document.querySelector("#projects");
const links = [...projects.querySelectorAll("nav a")];
const articles = [...projects.querySelectorAll("article")];

// Keep each case study addressable from the timeline, browser history and shared URLs.
function selectProject(hash) {
  const current =
    articles.find((article) => "#" + article.id === hash) || articles[0];
  articles.forEach((article) => (article.hidden = article !== current));
  links.forEach((link) => {
    if (link.hash === "#" + current.id)
      link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}
function syncLocation() {
  if (articles.some((article) => "#" + article.id === location.hash)) {
    selectProject(location.hash);
    projects.scrollIntoView({ behavior: "instant" });
  } else if (
    !location.hash ||
    location.hash === "#projects" ||
    location.hash === "#top"
  ) {
    selectProject("#faultline");
  }
}

selectProject(location.hash);
window.addEventListener("hashchange", syncLocation);
// The browser applies its fragment scroll after load. Keep the switcher visible.
window.addEventListener("load", () => requestAnimationFrame(syncLocation), {
  once: true,
});
links.forEach((link) =>
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    if (link.hash !== location.hash) history.pushState(null, "", link.hash);
    selectProject(link.hash);
    if (projects.getBoundingClientRect().top > 80) projects.scrollIntoView();
  }),
);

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

const copy = document.querySelector("#copy");
const email = document.querySelector(".email");
const original = [...copy.childNodes];
let reset;
copy.addEventListener("click", async () => {
  clearTimeout(reset);
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    copy.textContent = "Email copied";
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(email);
    copy.textContent = "Select and copy";
  }
  reset = setTimeout(() => copy.replaceChildren(...original), 2500);
});
