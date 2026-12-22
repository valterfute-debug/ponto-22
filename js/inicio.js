const q = (s) => document.querySelector(s),
  nav = q("nav"),
  toggle = q("#toggle"),
  photo = q("#photo");
function openMenu(v) {
  nav.classList.toggle("open", v);
  toggle.setAttribute("aria-expanded", v);
}
toggle.onclick = () => openMenu(!nav.classList.contains("open"));
document.onclick = (e) => {
  if (!toggle.contains(e.target)) openMenu(false);
};
document.onkeydown = (e) => {
  if (e.key === "Escape") openMenu(false);
};
const deck = q(".shots"),
  motion22 = matchMedia("(prefers-reduced-motion:reduce)");
let frame22 = 0,
  down22 = null;
const slides22 = [
  ["Meio a meio", null, "assets/images/meio-a-meio.jpg"],
  ["Marguerita", 3, imgs22[2]],
  ["Calabresa", 2, imgs22[0]],
];
function open22() {
  const id = slides22[frame22][1];
  id === null ? configure(0, 1) : configure(id);
}
function switch22(step) {
  frame22 = (frame22 + step + 3) % 3;
  const [name, id, url] = slides22[frame22];
  photo.src = url;
  photo.alt = name + (id === null ? " da Ponto 22" : " • foto ilustrativa");
  q("#pick").textContent = name + " →";
  q("#price").textContent = id === null ? "" : money(items[id].g);
  if (step && !motion22.matches)
    photo.animate(
      [
        {
          opacity: 0.4,
          transform: "translateX(" + step * 35 + "px) scale(1.08)",
        },
        { opacity: 1, transform: "none" },
      ],
      { duration: 450 },
    );
}
document
  .querySelectorAll(".controls button")
  .forEach((btn, i) => (btn.onclick = () => switch22(i ? 1 : -1)));
window.addEventListener("load", () => {
  q("#pick").onclick = q("#build").onclick = open22;
});
switch22(0);
deck.onpointerdown = (e) => {
  down22 = e.clientX;
  deck.setPointerCapture(e.pointerId);
};
deck.onpointerup = (e) => {
  if (down22 === null) return;
  let d = e.clientX - down22;
  down22 = null;
  if (Math.abs(d) > 40) switch22(d > 0 ? -1 : 1);
  else if (Math.abs(d) < 6) open22();
};
deck.onpointercancel = () => (down22 = null);
deck.onpointermove = (e) => {
  if (e.pointerType === "mouse" && !motion22.matches)
    photo.style.translate =
      ((e.clientX - deck.getBoundingClientRect().left) / deck.clientWidth -
        0.5) *
        -22 +
      "px 0";
};
document.addEventListener("click", (e) => {
  if (
    !e.target.closest('[onclick="save()"]') ||
    motion22.matches ||
    !dialog.open
  )
    return;
  const seal = document.createElement("span");
  seal.id = "stamp22";
  seal.textContent = "ANOTADO ✓";
  dialog.append(seal);
  seal.animate(
    [
      { scale: 2, opacity: 0 },
      { scale: 0.92, opacity: 1, offset: 0.15 },
      { scale: 1, opacity: 1, offset: 0.76 },
      { opacity: 0 },
    ],
    { duration: 1150 },
  ).onfinish = () => seal.remove();
});
