const demo =
  '<div class="demo"><b>Modo demonstração</b> · Sem cobrança ou envio à loja.</div>';
let delivery = true,
  draft = {},
  last = null,
  clock;
const esc = (value) =>
  String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const fee = () => (delivery ? 600 : 0);
const previous = (action, title) =>
  '<button class="prev" onclick="' + action + '">← ' + title + "</button>";
function checkout(mode = delivery) {
  delivery = mode;
  const field = (key, title, placeholder, extra = "", cls = "") =>
    `<label class="${cls}">${title}<input name="${key}" maxlength="80" placeholder="${placeholder}" value="${esc(draft[key])}" ${extra}></label>`;
  panel(
    "Entrega ou retirada",
    demo +
      `<div class="pair"><button aria-pressed="${delivery}" onclick="checkout(true)">Entrega</button><button aria-pressed="${!delivery}" onclick="checkout(false)">Retirada</button></div>
 <p>${delivery ? "Itapira, SP · 35–50 min · R$ 6,00" : "Av. Virgolino de Oliveira, 1122 · Itapira, SP<br>Pronto em 20–30 min · Grátis"}</p>
 <small>Prazo e taxa ilustrativos. Use dados fictícios.</small>
 <form id="details" autocomplete="off">${field("customer", "Nome", "Ex. Ana", 'required minlength="2"')}${field("phone", "Celular com DDD", "(19) 90000-0000", 'required type="tel" inputmode="tel"')}${delivery ? field("street", "Rua ou avenida", "Rua Exemplo", "required", "street") + field("num", "Número", "22", "required", "number") + field("area", "Bairro", "Centro", "required") + field("extra", "Complemento (opcional)", "Apto, bloco ou referência") : ""}</form>`,
    `<button class="btn" form="details" type="submit">Revisar • ${money(total() + fee())}</button>` +
      previous("basket()", "Carrinho"),
  );
  const f = q("#details");
  f.oninput = (e) => {
    e.target.setCustomValidity("");
    draft[e.target.name] = e.target.value;
  };
  f.onsubmit = (e) => {
    e.preventDefault();
    for (const input of f.querySelectorAll("input")) {
      let val = input.value.trim(),
        msg = "";
      if (input.required && !val) msg = "Preencha este campo.";
      else if (input.name === "customer" && val.length < 2)
        msg = "Digite seu nome.";
      else if (
        input.name === "phone" &&
        (!/^[0-9 ()+.-]+$/.test(val) ||
          !/^([1-9][0-9])9?[0-9]{8}$/.test(val.replace(/\D/g, "")))
      )
        msg = "Informe o DDD e o número com 10 ou 11 dígitos.";
      if (msg) {
        input.setCustomValidity(msg);
        input.reportValidity();
        return;
      }
      draft[input.name] = val;
    }
    review();
  };
}
function review() {
  const dest = delivery
    ? [draft.street, draft.num, draft.area, draft.extra, "Itapira, SP"]
        .filter(Boolean)
        .map(esc)
        .join(", ")
    : "Av. Virgolino de Oliveira, 1122 · Itapira, SP";
  panel(
    "Revise o pedido",
    demo +
      `<b>${delivery ? "Entrega" : "Retirada"} • Pix simulado</b><p class="address">${esc(draft.customer)} · ${esc(draft.phone)}<br>${dest}</p>
 <div class="bill">${cart.map((x) => '<div class="line"><span>' + x.n + " × " + nameOf(x) + "<small>" + esc(x.note) + "</small></span><strong>" + money(unit(x) * x.n) + "</strong></div>").join("")}
 <div class="line">Subtotal<strong>${money(total())}</strong></div><div class="line">${delivery ? "Entrega" : "Retirada"}<strong>${money(fee())}</strong></div><div class="line">Total<strong>${money(total() + fee())}</strong></div></div>`,
    '<button class="btn" onclick="pix()">Ir para Pix simulado →</button>' +
      previous("checkout()", "Alterar dados"),
  );
}
function pix() {
  panel(
    "Pix simulado",
    demo +
      `<div class="pix"><strong>${money(total() + fee())}</strong><p>QR ilustrativo, sem valor de pagamento.</p><img alt="QR de demonstração sem dados bancários" src="assets/images/pix-demo.svg"><code>DEMO-PONTO22-SEM-VALOR-NAO-PAGAVEL</code><button id="copyPix">Copiar código de teste</button></div>`,
    '<button class="btn" onclick="confirmDemo()">Simular pagamento aprovado</button>' +
      previous("review()", "Revisar pedido"),
  );
  q("#copyPix").onclick = async (e) => {
    let b = e.currentTarget,
      c = q(".pix code");
    try {
      await navigator.clipboard.writeText(c.textContent);
      b.textContent = "Código copiado ✓";
    } catch {
      let range = document.createRange();
      range.selectNodeContents(c);
      let s = getSelection();
      s.removeAllRanges();
      s.addRange(range);
      b.textContent = "Código selecionado para copiar";
    }
  };
}
function confirmDemo() {
  if (!cart.length) return;
  last = {
    id: String(Date.now()).slice(-5),
    start: Date.now(),
    delivery,
    amount: total() + fee(),
    lines: cart.map((x) => x.n + " × " + nameOf(x)),
  };
  cart = [];
  draft = {};
  refresh();
  persist();
  tracking();
}
function persist() {
  try {
    sessionStorage.demo22 = JSON.stringify(last);
  } catch {}
}
function tracking() {
  clearInterval(clock);
  const stages = [
    "Pix aprovado",
    "Pedido recebido",
    "Em preparo",
    ...(last.delivery
      ? ["Saiu para entrega", "Entregue"]
      : ["Pronto para retirada", "Retirado"]),
  ];
  panel(
    "Pedido #" + last.id,
    demo +
      '<b id="stage" aria-live="polite"></b><p><small>Simulação acelerada · Uma etapa a cada 10 segundos.</small></p><div class="progress"><div></div></div><ol class="timeline"></ol><b>' +
      money(last.amount) +
      " · " +
      (last.delivery ? "Entrega" : "Retirada") +
      "</b><p>" +
      last.lines.map(esc).join("<br>") +
      "</p>",
    '<button id="advance" class="btn">Avançar etapa →</button>' +
      previous("dialog.close()", "Voltar ao site"),
  );
  let prev = -1;
  function update() {
    if (!dialog.open || !q("#advance")) {
      clearInterval(clock);
      return;
    }
    let n = Math.min(4, Math.floor((Date.now() - last.start) / 10000));
    if (prev === n) return;
    prev = n;
    q("#stage").textContent = stages[n];
    q(".progress div").style.width = (n + 1) * 20 + "%";
    q(".timeline").innerHTML = stages
      .map(
        (s, j) =>
          '<li class="' +
          (j < n ? "done" : j === n ? "now" : "") +
          '"><i>' +
          (j < n ? "✓" : j + 1) +
          "</i>" +
          s +
          "</li>",
      )
      .join("");
    if (n === 4) {
      clearInterval(clock);
      q("#advance").textContent = "Fazer novo pedido";
      q("#advance").onclick = again;
    }
  }
  q("#advance").onclick = () => {
    last.start -= 10000;
    persist();
    update();
  };
  q("#track").hidden = false;
  clock = setInterval(update, 500);
  update();
}
try {
  last = JSON.parse(sessionStorage.demo22 || "null");
} catch {}
q("#track").hidden = !last;
q("#track").onclick = tracking;
dialog.addEventListener("close", () => clearInterval(clock));
