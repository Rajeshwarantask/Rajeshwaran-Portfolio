const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const books = portfolio.projects;
const number = (n) => String(n).padStart(2, "0");
const arrow = '<svg><use href="#arrow"/></svg>';
const escapeText = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
let current = 0;
let previousPage;
const motion = matchMedia("(prefers-reduced-motion: reduce)");

for (const node of all("[data-text]"))
  node.textContent = portfolio[node.dataset.text];
$("#signature").textContent = portfolio.name;
$("#mail").href = "mailto:" + portfolio.email;
$("#mail").textContent = portfolio.email;
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(portfolio.email);
    $("#notice").textContent = "Copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("#mail"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $("#notice").textContent = "Email selected — copy manually";
  }
};
$("#record").innerHTML = portfolio.records
  .map(
    ({ title, entries }) =>
      `<section><h2>${escapeText(title)}</h2><div>${entries.map(([label, place, note]) => `<div><h3>${escapeText(label)}</h3><p>${escapeText(place)}</p>${note ? `<p>${escapeText(note)}</p>` : ""}</div>`).join("")}</div></section>`,
  )
  .join("");

// Three print plates. Each uses a repeated shape with a different transformation.
function plate(pattern) {
  const repeat = (n, draw) =>
    Array.from({ length: n }, (_, i) => draw(i)).join("");
  let paths;
  if (pattern === "fan") {
    paths = repeat(
      38,
      (i) =>
        `<ellipse cx="0" cy="0" rx="143" ry="48" transform="rotate(${i * 4.73}) translate(${30 * Math.sin(i * 0.17)} 0)" fill="none" stroke="currentColor" stroke-width="3.3"/>`,
    );
  } else if (pattern === "layers") {
    paths = repeat(
      15,
      (i) =>
        `<path transform="translate(0 ${i * 12 - 86})" d="M-137 0 0-62 137 0 0 62Z" fill="var(--stock)" stroke="currentColor" stroke-width="4"/>`,
    );
  } else {
    paths = repeat(34, (i) => {
      const height =
        42 + 66 * Math.cos((i - 17) / 11) ** 2 + 28 * Math.sin(i / 3);
      return `<rect x="${8.4 * i - 141}" y="${-height}" width="6.1" height="${height * 2}" rx="3" fill="currentColor"/>`;
    });
  }
  return `<svg class="plate" viewBox="-170 -155 340 310">${paths}</svg>`;
}
function volume(book, i) {
  return `<span aria-hidden="true" class="book" style="--stock:${book.color};--print:${book.ink}">
 <span class="stock">
 <span class="strip"><span>Engineering series</span><span>Vol. ${number(i + 1)}</span></span>
 <span class="covername">${escapeText(book.title)}</span>
 <span class="subject">${escapeText(book.area)}</span>
 ${plate(book.pattern)}
 <span class="imprint"><svg><use href="#stamp"/></svg><span class="barcode"></span></span>
 </span></span>`;
}
$("#choices").innerHTML = books
  .map(
    (book, i) =>
      `<button aria-pressed="false"><span>${number(i + 1)}</span><strong>${escapeText(book.title)}</strong><span>${escapeText(book.area)}</span>${arrow}</button>`,
  )
  .join("");
$("#covers").innerHTML = books.map(volume).join("");
const choices = all("#choices button");
const covers = all("#covers .book");
function select(index, animate = true) {
  current = (index + books.length) % books.length;
  const book = books[current];
  const title = book.title;
  choices.forEach((button, i) => {
    button.setAttribute("aria-pressed", i === current);
    covers[i].dataset.depth = (i - current + books.length) % books.length;
  });
  $("#read").href = "#work/" + book.id;
  $("#open").setAttribute("aria-label", "Open " + title);
  $("#counter").innerHTML =
    `<span class="sr">${escapeText(title)} </span>${number(current + 1)} <span>/ ${number(books.length)}</span>`;
  if (animate && !motion.matches) {
    covers[current].animate(
      [
        { translate: "9% -3%", rotate: "6deg", opacity: 0.5 },
        { translate: "0", rotate: "0deg", opacity: 1 },
      ],
      { duration: 440, easing: "cubic-bezier(.19,1,.22,1)" },
    );
  }
}
choices.forEach(
  (button, i) =>
    (button.onclick = () => (i === current ? $("#read").click() : select(i))),
);
$("#open").onclick = () => $("#read").click();
$("#next").onclick = () => select(current + 1);
$("#prev").onclick = () => select(current - 1);
document.addEventListener("keydown", (event) => {
  if ($("#work").hidden || event.altKey || event.ctrlKey || event.metaKey)
    return;
  if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    select(current + (event.key === "ArrowRight" ? 1 : -1));
    if (choices.includes(document.activeElement)) choices[current].focus();
  }
});
let start;
$("#open").onpointerdown = (e) => {
  start = e.clientX;
  e.currentTarget.setPointerCapture(e.pointerId);
};
$("#open").onpointercancel = () => {
  start = undefined;
};
$("#open").onpointerup = (e) => {
  if (start === undefined || Math.abs(e.clientX - start) < 45) return;
  select(current + (e.clientX < start ? 1 : -1));
  start = undefined;
  const suppressClick = (event) => event.stopImmediatePropagation();
  const coverButton = $("#open");
  coverButton.addEventListener("click", suppressClick, {
    once: true,
    capture: true,
  });
  setTimeout(
    () => coverButton.removeEventListener("click", suppressClick, true),
    400,
  );
};
function showCase(index) {
  select(index, false);
  const book = books[index];
  $(".mini").innerHTML = volume(book, index);
  const details = [
    ["The problem", book.problem],
    ["Design decision", book.decision],
    ["The tradeoff", book.tradeoff],
  ];
  $("#case").innerHTML =
    `<div class="kicker">Project ${number(index + 1)} / ${escapeText(book.area)}</div><h1>${escapeText(book.title)}</h1><p>${escapeText(book.summary)}</p><div class="stackline">${escapeText(book.stack)}</div>${details.map(([label, text]) => `<h2>${label}</h2><p>${escapeText(text)}</p>`).join("")}`;
  const next = books[(index + 1) % books.length];
  $("#following").href = "#work/" + next.id;
  $("#following").innerHTML =
    "Next project · " + escapeText(next.title) + arrow;
}
function route() {
  const path = location.hash.slice(1);
  const index = books.findIndex((book) => path === "work/" + book.id);
  const page =
    index >= 0
      ? "project"
      : ["profile", "contact"].includes(path)
        ? path
        : "work";
  if (index >= 0) showCase(index);
  all("main>section").forEach(
    (section) => (section.hidden = section.id !== page),
  );
  for (const link of all("nav a")) {
    if (link.hash === "#" + (page === "project" ? "work" : page))
      link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  const title =
    index >= 0 ? books[index].title : page[0].toUpperCase() + page.slice(1);
  document.title = title + " — " + portfolio.name + " · Sample portfolio";
  $("#folio").textContent =
    "Index / " +
    number(
      ["work", "profile", "contact"].indexOf(
        page === "project" ? "work" : page,
      ) + 1,
    );
  if (previousPage) {
    window.scrollTo(0, 0);
    $(page === "work" && previousPage === "project" ? "#open" : "main").focus({
      preventScroll: true,
    });
  }
  if (!motion.matches)
    $("#" + page).animate(
      [
        { opacity: 0, translate: "0 9px" },
        { opacity: 1, translate: "0" },
      ],
      { duration: 320, easing: "ease-out" },
    );
  previousPage = page;
}
select(0, false);
window.addEventListener("hashchange", route);
route();

// Size print titles by their measured width, including after a route or font change.
function fitPrint() {
  for (const label of all("#signature,.covername,.story h1")) {
    if (!label.offsetWidth) continue;
    label.style.removeProperty("font-size");
    const size = parseFloat(getComputedStyle(label).fontSize);
    const limit =
      label.id === "signature"
        ? label.parentElement.clientWidth
        : label.clientWidth;
    if (label.scrollWidth > limit) {
      label.style.fontSize = ((size * limit) / label.scrollWidth) * 0.98 + "px";
    }
  }
}
document.fonts.ready.then(fitPrint);
window.addEventListener("resize", fitPrint);
window.addEventListener("hashchange", fitPrint);
