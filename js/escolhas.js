// A seleção fica no aparelho. Os valores são sempre recalculados pelo catálogo.
let saved22 = new Set(),
  sorting22 = "default";
try {
  saved22 = new Set(JSON.parse(localStorage.favoritos22 || "[]"));
} catch {}
function favorite22(id) {
  if (saved22.has(id)) saved22.delete(id);
  else saved22.add(id);
  try {
    localStorage.favoritos22 = JSON.stringify([...saved22]);
  } catch {}
  const btn = q('[data-star="' + id + '"]');
  if (cat === "Favoritos") catalog();
  else if (btn) {
    btn.setAttribute("aria-pressed", saved22.has(id));
    btn.textContent = saved22.has(id) ? "♥" : "♡";
  }
}
const additions = (x, k) => x.extra?.[k] || [];
function extrasValue(x) {
  return ["a", "half"].reduce(
    (sum, k) =>
      sum +
      additions(x, k).reduce(
        (s, n) =>
          s +
          (items[x[k]]?.extras?.[x.size]?.[n]?.price || 0) /
            (x.half === null ? 1 : 2),
        0,
      ),
    0,
  );
}
function extrasForm(x, k) {
  const choices = items[x[k]].extras?.[x.size] || [];
  if (!choices.length) return "";
  return (
    '<details class="options22"><summary>Adicionais' +
    (x.half === null ? "" : " desta metade") +
    " (" +
    additions(x, k).length +
    ")</summary>" +
    choices
      .map(
        (o, n) =>
          '<label><input type="checkbox" data-section="' +
          k +
          '" value="' +
          n +
          '" ' +
          (additions(x, k).includes(n) ? "checked" : "") +
          ">" +
          o.name +
          "<b>+ " +
          money(o.price / (x.half === null ? 1 : 2)) +
          "</b></label>",
      )
      .join("") +
    "</details>"
  );
}
function ingredientForm(x) {
  const selected = x.parts || [];
  return (
    '<div class="builder22"><strong>Escolha de 1 a 5 ingredientes</strong><p id="partsCount" aria-live="polite">' +
    selected.length +
    ' de 5</p><div class="chips22">' +
    ingredients22
      .map(
        (name, i) =>
          '<button type="button" data-part="' + i + '">' + name + "</button>",
      )
      .join("") +
    '</div><button id="undo22">Desfazer</button></div>'
  );
}
function changed22() {
  const x = current;
  const parts = x.parts || [];
  if (items[x.a].custom) {
    q("#partsCount").textContent =
      parts.length + " de 5 · " + money(items[x.a].g);
    q("#bottom .btn").disabled = !parts.length;
    q("#undo22").disabled = !parts.length;
    document.querySelectorAll("[data-part]").forEach((b) => {
      let i = +b.dataset.part,
        n = parts.filter((p) => p === i).length;
      b.textContent = ingredients22[i] + (n ? " ×" + n : "");
      b.setAttribute("aria-pressed", n > 0);
      b.disabled = parts.length >= 5;
    });
  }
  q("#bottom .btn").textContent =
    (edit < 0 ? "Adicionar" : "Salvar") + " • " + money(unit(x) * x.n);
  pizzaView.mount();
}
function bind22() {
  const x = current;
  if (items[x.a].custom) {
    q(".chips22").onclick = (e) => {
      const b = e.target.closest("[data-part]");
      if (!b || x.parts.length >= 5) return;
      x.parts.push(+b.dataset.part);
      changed22();
    };
    q("#undo22").onclick = () => {
      x.parts.pop();
      changed22();
    };
    changed22();
  }
  document.querySelectorAll("[data-section]").forEach(
    (input) =>
      (input.onchange = () => {
        const k = input.dataset.section;
        x.extra ??= {};
        x.extra[k] = [
          ...document.querySelectorAll('[data-section="' + k + '"]:checked'),
        ].map((el) => +el.value);
        const label = input.closest("details").querySelector("summary");
        label.textContent = label.textContent.replace(
          /\(\d+\)/,
          "(" + x.extra[k].length + ")",
        );
        changed22();
      }),
  );
}
function toppingNames(x, k) {
  if (items[x.a].custom) return (x.parts || []).map((n) => ingredients22[n]);
  return additions(x, k).map((n) => items[x[k]].extras[x.size][n].name);
}
function flavorLabel(x, k) {
  return (
    items[x[k]].name +
    toppingNames(x, k)
      .map((t) => " + " + t)
      .join("")
  );
}
