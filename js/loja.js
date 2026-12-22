const dialog = q("dialog"),
  list = q("#list"),
  money = (v) =>
    (v / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
  norm = (s) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
let cat = "Todas",
  limit = 6,
  cart = [],
  current,
  edit = -1;
try {
  cart = JSON.parse(localStorage.p22 || "[]").filter(
    (x) =>
      items[x.a] &&
      Number.isInteger(x.n) &&
      x.n > 0 &&
      x.n <= 99 &&
      items[x.a][x.size] &&
      (x.half === null || items[x.half]?.g),
  );
} catch {
  cart = [];
}
const unit = (x) => Math.max(items[x.a][x.size], items[x.half]?.g || 0),
  total = () => cart.reduce((s, x) => s + unit(x) * x.n, 0);
function refresh() {
  try {
    localStorage.p22 = JSON.stringify(cart);
  } catch {}
  q("#count").textContent = cart.reduce((s, x) => s + x.n, 0);
  q("#float").hidden = !cart.length;
  q("#float").textContent = "Ver carrinho   •   " + money(total());
}
function catalog() {
  let result = items.filter(
    (x) =>
      (cat === "Todas" || x.cat === cat) &&
      norm(x.name + " " + x.desc).includes(norm(q("#search").value.trim())),
  );
  list.innerHTML =
    result
      .slice(0, limit)
      .map(
        (x) =>
          `<button class="food" data-id="${x.id}">${[2, 3].includes(x.id) ? '<img alt="" src="' + imgs22[x.id === 2 ? 0 : 2] + '">' : ""}<span><strong>${x.name}</strong><small>${x.desc}</small><b>${x.b && x.g ? "A partir de " : x.b ? "Broto · " : x.desc ? "Grande · " : ""}${money(x.b || x.g)}</b></span><i aria-hidden="true">+</i></button>`,
      )
      .join("") ||
    "<p>Nenhum item encontrado. Tente outro nome ou categoria.</p>";
  q("#more").hidden = result.length <= limit;
  q("#filters").innerHTML = ["Todas", "Salgadas", "Doces", "Bebidas"]
    .map((c) => '<button aria-pressed="' + (cat === c) + '">' + c + "</button>")
    .join("");
}
q("#filters").onclick = (e) => {
  if (e.target.tagName === "BUTTON") {
    cat = e.target.textContent;
    limit = 6;
    catalog();
    q("#filters [aria-pressed=true]").focus({ preventScroll: true });
  }
};
q("#search").oninput = () => {
  limit = 6;
  catalog();
};
q("#more").onclick = () => {
  limit += 10;
  catalog();
};
list.onclick = (e) => {
  let b = e.target.closest("button");
  if (b) configure(+b.dataset.id);
};
function panel(title, content, bottom, reset = true) {
  dialog.classList.toggle("studio", content.includes('id="oven"'));
  q("#title").textContent = title;
  q("#inside").innerHTML = content;
  q("#bottom").innerHTML = bottom;
  if (!dialog.open) dialog.showModal();
  if (reset) {
    q("#inside").scrollTop = 0;
    q("#close").focus({ preventScroll: true });
  }
}
q("#close").onclick = () => dialog.close();
function step(n, j) {
  return `<div class="step"><button aria-label="Diminuir quantidade" onclick="change(${j},-1)" ${n <= 1 ? "disabled" : ""}>−</button><b>${n}</b><button aria-label="Aumentar quantidade" onclick="change(${j},1)" ${n >= 99 ? "disabled" : ""}>+</button></div>`;
}
function change(j, d) {
  if (j < 0) {
    current.n += d;
    renderPizzaForm(false);
  } else {
    cart[j].n += d;
    basket(false);
  }
}
function configure(a, half = null, j = -1) {
  edit = j;
  current =
    j < 0
      ? { a, half, n: 1, size: items[a].g ? "g" : "b", note: "" }
      : { ...cart[j] };
  renderPizzaForm(true);
}
function options(k, skip) {
  return items
    .filter((t) => t.desc && t[current.size] && t.id !== skip)
    .map(
      (t) =>
        `<option value="${t.id}" ${t.id === current[k] ? "selected" : ""}>${t.name} · ${money(t[current.size])}</option>`,
    )
    .join("");
}
function choose(size) {
  current.size = size;
  if (size === "b") current.half = null;
  renderPizzaForm(false);
}
function halves(on) {
  current.half = on ? (current.half ?? (current.a === 0 ? 1 : 0)) : null;
  renderPizzaForm(false);
}
function renderPizzaForm(reset) {
  let x = current,
    t = items[x.a],
    mix = x.half !== null,
    g = x.size === "g";
  panel(
    t.desc ? "Monte sua pizza" : t.name,
    (t.desc
      ? `
<section id="oven" aria-label="Pizza ilustrativa em 3D"><div class="ovenBar"><span>PRÉVIA 3D</span><button id="rotate22" aria-label="Girar pizza">↻ Girar</button><button id="angle22">Inclinar</button></div><div class="caption22"><strong>${t.name}${mix ? " + " + items[x.half].name : ""}</strong><span>Arraste para girar · Imagem ilustrativa</span></div></section><div class="settings22"><div class="pair"><button aria-pressed="${g}" onclick="choose('g')" ${!t.g ? "disabled" : ""}>Grande</button><button aria-pressed="${!g}" onclick="choose('b')" ${!t.b ? "disabled" : ""}>Broto</button></div>
<div class="pair"><button aria-pressed="${!mix}" onclick="halves(false)">Inteira</button><button aria-pressed="${mix}" onclick="halves(true)" ${!g ? "disabled" : ""}>2 sabores</button></div>
<small>${!g ? "A broto aceita um sabor." : mix ? "Vale o preço do sabor mais caro. Pode misturar doce e salgada." : "Escolha um sabor ou divida em duas metades."}</small>
${(mix ? ["a", "half"] : ["a"]).map((k, j) => `<label for="${k}">${mix ? (j ? "Segunda metade" : "Primeira metade") : "Sabor"}</label><select id="${k}" onchange="current['${k}']=+this.value;renderPizzaForm(false)">${options(k, k === "a" ? x.half : x.a)}</select><small>${items[x[k]].desc}</small>`).join("")}`
      : "") +
      '<label for="note">Observação (opcional)</label><input id="note" maxlength="140" placeholder="' +
      (t.desc ? "Ex. sem cebola" : "Ex. bem gelada") +
      '">' +
      step(x.n, -1),
    '<button class="btn" onclick="save()">' +
      (edit < 0 ? "Adicionar" : "Salvar") +
      " • " +
      money(unit(x) * x.n) +
      "</button>",
    reset,
  );
  if (t.desc) pizzaView.mount();
  q("#note").value = x.note;
  q("#note").oninput = (e) => (x.note = e.target.value);
}
function save() {
  if (edit < 0) cart.push(current);
  else cart[edit] = current;
  basket();
  q("#count").classList.remove("pop");
  requestAnimationFrame(() => q("#count").classList.add("pop"));
}
function nameOf(x) {
  return (
    (items[x.a].desc ? (x.size === "g" ? "Grande" : "Broto") + " · " : "") +
    items[x.a].name +
    (x.half !== null ? " / " + items[x.half].name : "")
  );
}
function basket(reset = true) {
  refresh();
  panel(
    "Seu carrinho",
    cart
      .map(
        (x, j) =>
          `<div class="entry"><div class="line"><b>${nameOf(x)}</b><strong>${money(unit(x) * x.n)}</strong></div><small class="notes"></small><div class="line">${step(x.n, j)}<button onclick="configure(${x.a},null,${j})">Editar</button><button onclick="cart.splice(${j},1);basket(false)">Remover</button></div></div>`,
      )
      .join("") || "<p>Seu carrinho está vazio.</p>",
    cart.length
      ? `<div class="line"><b>Subtotal</b><strong>${money(total())}</strong></div><small>Demonstração • Nenhum pedido será enviado à loja.</small><div class="pair"><button id="copy">Copiar lista</button><button onclick="again()">Ver mais itens</button></div><button class="btn" onclick="checkout()">Continuar pedido →</button>`
      : '<button class="btn" onclick="again()">Ver cardápio</button>',
    reset,
  );
  document
    .querySelectorAll(".notes")
    .forEach((n, j) => (n.textContent = cart[j].note));
  if (cart.length)
    q("#copy").onclick = async (e) => {
      const btn = e.currentTarget,
        txt =
          cart
            .map(
              (x) =>
                x.n +
                "× " +
                nameOf(x) +
                " " +
                x.note +
                " • " +
                money(unit(x) * x.n),
            )
            .join("\n") +
          "\nSubtotal " +
          money(total());
      try {
        await navigator.clipboard.writeText(txt);
        btn.textContent = "Copiado ✓";
      } catch {
        const box = document.createElement("textarea");
        box.value = txt;
        box.readOnly = true;
        btn.replaceWith(box);
        box.select();
      }
    };
}
function again() {
  dialog.close();
  location.hash = "menu";
  q("#menu").scrollIntoView();
}
q("#basket").onclick = q("#float").onclick = () => basket();
q("#build").onclick = () => configure(0);
q("#combo").onclick = () => configure(0, 1);
new IntersectionObserver(([e]) => {
  if (e.isIntersecting) e.target.classList.add("show");
}).observe(q("figure"));
photo.onload = () => {
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    photo.animate(
      [
        { opacity: 0.55, transform: "scale(1.04)" },
        { opacity: 1, transform: "scale(1)" },
      ],
      450,
    );
};
catalog();
refresh();
