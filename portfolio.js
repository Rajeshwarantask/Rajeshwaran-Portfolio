const forms = [
  ["Trefoil", "A ribbed cobalt tube tied into a trefoil knot"],
  ["Infinity", "A cobalt loop folded into a figure eight"],
  ["Wave", "A rippling ring with four cobalt peaks"],
];
const sculpture = document.querySelector("#form");
const caption = document.querySelector("figcaption span");
let current = 0;
document.querySelectorAll("figcaption button").forEach((button, index) => {
  button.addEventListener("click", () => {
    current = (current + (index ? 1 : -1) + forms.length) % forms.length;
    sculpture.src = "assets/form" + current + ".webp";
    sculpture.alt = forms[current][1];
    caption.textContent = "Fig. 0" + (current + 1) + " — " + forms[current][0];
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sculpture.animate(
        [
          { opacity: 0.35, transform: "translateY(8px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 350, easing: "ease-out" },
      );
    }
  });
});

const replay = document.querySelector("#replay");
const trace = document.querySelector("#trace");
const attempts = document.querySelectorAll("#attempts li");
replay.addEventListener("click", async () => {
  replay.disabled = true;
  attempts.forEach((row) => row.classList.add("pending"));
  trace.value = "Sending request…";
  for (const row of attempts) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    row.classList.remove("pending");
    trace.value = row.textContent;
  }
  replay.disabled = false;
});

const payment = document.querySelector("#payment");
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
function updateBalance() {
  const paid = payment.valueAsNumber;
  document.querySelector("#balance").value =
    currency.format(10000) +
    " − " +
    currency.format(paid) +
    " = " +
    currency.format(10000 - paid) +
    " remaining";
}
payment.addEventListener("input", updateBalance);
updateBalance();

const period = document.querySelector("#period");
const timetable = [
  "Networks",
  null,
  "Algorithms",
  null,
  null,
  "Databases",
  "Calculus",
  null,
];
function checkRoom() {
  const course = timetable[period.selectedIndex];
  document.querySelector("#room").value = course
    ? course + " in progress. Try room 205."
    : "Room 204 is available.";
}
period.addEventListener("change", checkRoom);
checkRoom();
