const find = (selector) => document.querySelector(selector);
const all = (selector) => document.querySelectorAll(selector);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const menu = find("#menu");
function showMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  find("nav").classList.toggle("visible", open);
}
menu.onclick = () => showMenu(menu.getAttribute("aria-expanded") === "false");
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) showMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    showMenu(false);
    menu.focus();
  }
});
function markLocation() {
  const active = [...all("main section")]
    .filter((section) => section.getBoundingClientRect().top <= 125)
    .pop();
  const id = scrollY + innerHeight >= document.documentElement.scrollHeight - 2 ? "contact" : active?.id;
  for (const a of all("nav a")) {
    if (a.hash === "#" + id) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", markLocation, { passive: true });
markLocation();

const jobs = ["Software Developer", "Software Engineer", "Full-Stack Developer", "Backend Developer"];
let position = 0;
const role = find(".occupation em");
setInterval(() => {
  if (reduced.matches || document.hidden || role.getBoundingClientRect().bottom < 0) return;
  role.textContent = jobs[++position % jobs.length];
  role.animate(
    [
      { opacity: 0, translate: "0 5px" },
      { opacity: 1, translate: "none" },
    ],
    { duration: 420 },
  );
}, 5200);

// Draw two families of cubic curves, repainting only on movement or resize.
const field = find("canvas");
const pen = field.getContext("2d");
let offset = 0,
  goal = 0,
  frame;
function paint() {
  const w = field.clientWidth,
    h = field.clientHeight;
  pen.clearRect(0, 0, w, h);
  for (const side of [-1, 1]) {
    pen.save();
    if (side === 1) {
      pen.translate(w, 0);
      pen.scale(-1, 1);
    }
    const reach = Math.min(w * 0.38, 620);
    const fade = pen.createLinearGradient(0, 0, reach, 0);
    fade.addColorStop(0, "#225ad6aa");
    fade.addColorStop(0.64, "#407af19c");
    fade.addColorStop(1, "#82a7f400");
    pen.strokeStyle = fade;
    pen.lineWidth = 0.85;
    for (let n = 0; n < 88; n++) {
      const t = n / 87;
      const start = (side < 0 ? 0.13 : 0.03) + 0.55 * t;
      const bend = offset * side * 0.1;
      pen.beginPath();
      pen.moveTo(-8, h * start);
      pen.bezierCurveTo(
        reach * (0.48 + 0.16 * t),
        h * (start + 0.03 + bend),
        reach * (0.18 + 0.1 * t),
        h * (1.07 - t * 0.77),
        reach * 1.14,
        h * (0.96 + 0.2 * t + bend),
      );
      pen.stroke();
    }
    pen.restore();
  }
}
new ResizeObserver(() => {
  const scale = Math.min(devicePixelRatio, 2);
  field.width = field.clientWidth * scale;
  field.height = field.clientHeight * scale;
  pen.scale(scale, scale);
  paint();
}).observe(field);
function ease() {
  offset += (goal - offset) * 0.09;
  paint();
  frame = Math.abs(goal - offset) > 0.005 ? requestAnimationFrame(ease) : 0;
}
function move(value) {
  goal = value;
  if (!frame) frame = requestAnimationFrame(ease);
}
find("#home").onpointermove = (e) => {
  if (!reduced.matches && e.pointerType === "mouse") move((e.clientX / innerWidth) * 2 - 1);
};
find("#home").onpointerleave = () => move(0);

// Project covers share a palette but use different line constructions.
all(".plate svg").forEach((svg, index) => {
  for (let row = 0; row < 46; row++) {
    const y = row * 4;
    const line = document.createElementNS(svg.namespaceURI, "path");
    const paths = [
      "M30 " +
        (y + 90) +
        " Q130 " +
        (y + 80) +
        " 172 " +
        (y - 25) +
        " T280 " +
        (y - 12) +
        " T410 " +
        (y - 100),
      "M" + (60 + y) + " 160 A135 135 0 0 1 " + (330 + y) + " 160",
      "M" + (36 + y) + " 165 v-86 l132 -76 132 76 v86",
    ];
    line.setAttribute("d", paths[index]);
    svg.append(line);
  }
});
const work = find("#work");
all(".switch button").forEach((button, index) => {
  button.onclick = () => {
    for (const other of all(".switch button")) other.setAttribute("aria-pressed", String(other === button));
    work.classList.toggle("rows", index === 1);
    if (!reduced.matches)
      work.animate(
        [
          { opacity: 0.5, translate: "0 7px" },
          { opacity: 1, translate: "none" },
        ],
        { duration: 260 },
      );
  };
});
for (const trigger of all(".select")) {
  trigger.onclick = () => {
    const content = document.getElementById(trigger.getAttribute("aria-controls"));
    content.hidden = !content.hidden;
    trigger.setAttribute("aria-expanded", String(!content.hidden));
    if (!content.hidden && trigger.getBoundingClientRect().top > innerHeight * 0.4) trigger.scrollIntoView();
  };
}
const loan = find("#detail1");
function testimonials(show) {
  find(".quotes").hidden = !show;
  find(".review").hidden = show;
  loan.querySelector(".bodycopy").hidden = show;
  find(show ? ".return" : ".review").focus();
}
find(".review").onclick = () => testimonials(true);
find(".return").onclick = () => testimonials(false);
const dialog = find("dialog");
find("#compose").onclick = () => dialog.showModal();
find("#dismiss").onclick = () => dialog.close();
const form = find("form");
form.onkeydown = (e) => {
  const input = e.target;
  if (
    !input.matches("input,textarea") ||
    e.key !== "Enter" ||
    !(e.ctrlKey || e.metaKey) ||
    input.value.trim()
  )
    return;
  if (!["message", "subject"].includes(input.name)) return;
  e.preventDefault();
  input.value =
    input.name === "subject"
      ? input.placeholder
      : `Hi Rajeshwaran,

I came across your portfolio and was impressed by your background and work. I'm reaching out regarding a potential [Job Role] opportunity at [Company Name]. I'd love to connect and discuss this further.

Regards,
${form.elements.namedItem("name").value.trim() || "Recruiter"}`;
};
form.onsubmit = (e) => {
  e.preventDefault();
  const { name, email, subject, message } = Object.fromEntries(new FormData(form));
  const body = message.trim() + "\n\nRegards,\n" + name.trim() + "\nEmail: " + email.trim();
  location.href =
    find('address a[href^="mailto:"]').href +
    "?subject=" +
    encodeURIComponent(subject.trim()) +
    "&body=" +
    encodeURIComponent(body);
};
