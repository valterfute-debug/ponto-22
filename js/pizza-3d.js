const pizzaView = (() => {
  const tau = Math.PI * 2,
    reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.createElement("canvas"),
    face = document.createElement("canvas"),
    ctx = face.getContext("2d");
  face.width = face.height = 1024;
  let toppings;
  const baked = new Image();
  baked.onload = () => {
    if (gpu && q("#oven") && dialog.open) {
      paint(current.a, current.half);
      tex.needsUpdate = true;
      render();
    }
  };
  if (location.protocol !== "file:") baked.src = "assets/images/massa.webp";
  function bakedBase(a, b) {
    if (!baked.naturalWidth) return false;
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, 512, 0, tau);
    ctx.clip();
    ctx.drawImage(baked, -531, -531, 1062, 1062);
    ctx.restore();
    for (const [id, side] of b === null
      ? [[a, 0]]
      : [
          [a, -1],
          [b, 1],
        ]) {
      if (items[id].cat !== "Doces") continue;
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, 443, 0, tau);
      ctx.clip();
      if (side) {
        ctx.beginPath();
        ctx.rect(side < 0 ? -512 : 0, -512, 512, 1024);
        ctx.clip();
      }
      ctx.fillStyle =
        id === 25 || id === 26 ? "#ffedb7" : id === 28 ? "#c37b42" : "#4a2115";
      ctx.fillRect(-450, -450, 900, 900);
      ctx.globalAlpha = 0.11;
      ctx.drawImage(baked, -531, -531, 1062, 1062);
      ctx.restore();
    }
    if (b !== null) {
      ctx.fillStyle = "#41180b88";
      ctx.fillRect(-2, -441, 4, 882);
    }
    return true;
  }
  let gpu,
    scene,
    cam,
    group,
    tex,
    crust,
    top,
    turn = 0,
    tilt = 0.61,
    zoom = 1,
    active = false,
    last = "",
    timer,
    seed;
  const rnd = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function dot(x, y, r, c, h = r, a = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, r, h, a, 0, tau);
    ctx.fillStyle = c;
    ctx.fill();
  }
  function sauce(id, side) {
    const item = items[id],
      desc = norm(
        [
          item.custom ? "" : current.size === "b" ? item.bDesc : item.desc,
          ...toppingNames(current, side === 1 ? "half" : "a"),
        ].join(" "),
      ).replaceAll("peperoni", "pepperoni"),
      sweet = item.cat === "Doces",
      milk = id === 25 || id === 26 || (id === 31 && side === 1);
    seed = 125 + id + (item.custom ? current.parts.length : 0);
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, 451, 0, tau);
    ctx.clip();
    if (side) {
      ctx.beginPath();
      ctx.rect(side < 0 ? -512 : 0, -512, 512, 1024);
      ctx.clip();
    }
    dot(0, 0, 451, sweet ? "#69351d" : "#a9280d");
    dot(
      0,
      0,
      436,
      sweet
        ? milk
          ? "#fff0be"
          : id === 28
            ? "#c57b38"
            : "#512217"
        : "#ffce65",
    );
    const scatter = (n, r, fn) => {
      for (let j = 0; j < n; j++) {
        let a = rnd() * tau,
          d = Math.sqrt(rnd()) * r;
        ctx.save();
        ctx.translate(Math.cos(a) * d, Math.sin(a) * d);
        ctx.rotate(rnd() * tau);
        fn(j);
        ctx.restore();
      }
    };
    scatter(5700, 432, () =>
      dot(
        0,
        0,
        rnd() * 26 + 3,
        sweet
          ? rnd() < 0.5
            ? "#ffe3c412"
            : "#41110313"
          : ["#fffce46a", "#ffedbc9a", "#ed740c3a", "#b6330d28"][~~(rnd() * 4)],
        rnd() * 9 + 2,
      ),
    );
    if (!sweet)
      scatter(390, 427, () =>
        dot(0, 0, rnd() * 10 + 1, "#ac3b1088", rnd() * 6 + 1),
      );
    ctx.shadowColor = "#431a0c88";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 5;
    if (id === 31) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, -440, 440, 880);
      ctx.clip();
      dot(0, 0, 435, "#ffefcd");
      ctx.restore();
    }
    const has = (w) => desc.includes(w);
    if (has("tomate"))
      scatter(13, 367, () => {
        dot(0, 0, 60, "#b5200c");
        dot(0, 0, 56, "#fc5130");
        for (let j = 0; j < 5; j++) {
          ctx.rotate(tau / 5);
          dot(32, 0, 17, "#c7260d", 22);
          dot(34, 4, 4, "#ffdd87");
        }
      });
    if (has("calabresa") || has("pepperoni"))
      for (let j = 0; j < 19; j++) {
        let a = j * 2.4,
          d = Math.sqrt(j) * 89;
        ctx.save();
        ctx.translate(Math.cos(a) * d, Math.sin(a) * d);
        dot(0, 0, 59, "#782212");
        dot(0, 0, 55, has("pepperoni") ? "#cc3113" : "#b94022");
        ctx.shadowBlur = ctx.shadowOffsetY = 0;
        scatter(90, 50, () =>
          dot(
            0,
            0,
            rnd() * 5 + 1,
            rnd() < 0.55 ? "#67150877" : "#ffa46d91",
            rnd() * 4 + 1,
          ),
        );
        ctx.restore();
      }
    for (const [word, color, n, w, h] of [
      ["frango", "#efaf54", 270, 19, 5],
      ["bacon", "#9c3019", 65, 22, 12],
      ["presunto", "#ec9180", 60, 29, 18],
      ["lombo", "#cc7150", 31, 40, 33],
      ["costela", "#793214", 185, 25, 7],
      ["picanha", "#73280c", 58, 35, 18],
      ["carne", "#a44c15", 85, 32, 20],
      ["coalho", "#fff2af", 50, 22, 15],
      ["milho", "#ffcb03", 140, 10, 8],
      ["ervilha", "#659420", 80, 9, 9],
      ["palmito", "#fff5c8", 33, 22, 20],
      ["provolone", "#fff7c3", 95, 23, 7],
      ["mucarela", "#fff6d7", 120, 21, 4],
      ["crispy", "#ab5511", 70, 18, 4],
      ["alho", "#b06512", 240, 8, 4],
      ["parmesao", "#fff8d5", 175, 17, 4],
      ["pimenta", "#b70d00", 48, 15, 5],
      ["batata", "#ffcf54", 220, 29, 4],
      ["nozes", "#854017", 60, 19, 15],
      ["uvas", "#98bd26", 29, 28, 27],
      ["banana", "#ffe07d", 36, 42, 41],
    ]) {
      if (has(word))
        scatter(n, 407, () => {
          dot(0, 0, w, color, h);
          dot(1, -h * 0.45, w * 0.73, "#fff4ba55", h * 0.22);
          if (word === "banana") dot(0, 0, 10, "#be8c42");
        });
    }
    if (has("ovo"))
      scatter(9, 380, () => {
        dot(0, 0, 49, "#fff7dd");
        dot(0, 0, 26, "#ffb718");
      });
    if (has("cebola"))
      scatter(24, 388, () => {
        ctx.beginPath();
        ctx.ellipse(0, 0, 62, 45, 0, 0, 5.5);
        ctx.lineWidth = 7;
        ctx.strokeStyle = "#ffe9d3d9";
        ctx.stroke();
      });
    if (has("azeitona"))
      scatter(17, 393, () => {
        dot(0, 0, 22, "#343218");
        dot(-5, -6, 7, "#959454");
        dot(1, 0, 6, "#26190d");
      });
    if (has("manjericao") || has("rucula"))
      scatter(has("rucula") ? 90 : 17, 375, () => {
        dot(0, 0, 43, "#30661b", 17);
        dot(0, -6, 39, "#539826", 9);
        dot(0, 0, 36, "#a4bc45", 1);
      });
    if (has("catupiry") || id === 28 || id === 33) {
      ctx.lineCap = "round";
      for (let j = -370; j < 400; j += 85) {
        const end = Math.sqrt(420 ** 2 - j * j);
        ctx.beginPath();
        ctx.moveTo(j, -end);
        ctx.bezierCurveTo(j + 65, -end / 2, j - 65, end / 2, j, end);
        ctx.strokeStyle = id === 33 ? "#7b3a22" : "#fff6d7";
        ctx.lineWidth = id === 33 ? 16 : 26;
        ctx.stroke();
      }
    }
    if (id === 32)
      scatter(25, 387, () => {
        dot(0, 0, 32, "#d50e0e", 44);
        dot(0, 0, 19, "#ff6354", 33);
        scatter(14, 28, () => dot(0, 0, 2, "#ffeba8", 4));
      });
    if (id === 30)
      scatter(125, 421, () =>
        dot(
          0,
          0,
          14,
          ["#ec2a28", "#1ba0ed", "#29b74b", "#ffae02", "#ff4b92"][
            ~~(rnd() * 5)
          ],
          13,
        ),
      );
    ctx.shadowBlur = ctx.shadowOffsetY = 0;
    if (item.custom && !has("oregano")) {
      ctx.restore();
      return;
    }
    if (!sweet || id === 27 || id === 25)
      scatter(id === 27 ? 3000 : 610, 426, () =>
        dot(
          0,
          0,
          id === 27 ? 10 : 5,
          sweet ? "#241109a6" : "#4151179c",
          id === 27 ? 4 : 2,
        ),
      );
    ctx.restore();
  }
  function paint(a, b) {
    seed = 22;
    ctx.setTransform(1, 0, 0, 1, 512, 512);
    ctx.clearRect(-512, -512, 1024, 1024);
    if (gpu && bakedBase(a, b)) return;
    const grad = ctx.createRadialGradient(0, 0, 434, 0, 0, 512);
    ["#873311", "#e38129", "#ffbe60", "#e79239", "#8f3712"].forEach((c, i) =>
      grad.addColorStop(i / 4, c),
    );
    dot(0, 0, 512, grad);
    for (let i = 0; i < 5800; i++) {
      let a = rnd() * tau,
        r = 451 + rnd() * 57;
      dot(
        Math.cos(a) * r,
        Math.sin(a) * r,
        1 + Math.pow(rnd(), 6) * 12,
        rnd() < 0.6 ? "#74300c42" : "#ffda8252",
      );
    }
    if (gpu) {
      dot(0, 0, 443, "#ffc576");
      return;
    }
    sauce(a, b === null ? 0 : -1);
    if (b !== null) {
      sauce(b, 1);
      ctx.fillStyle = "#41180b9c";
      ctx.fillRect(-2, -449, 4, 898);
    }
  }
  function setup() {
    const T = THREE;
    gpu = new T.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    gpu.setSize(840, 690, false);
    scene = new T.Scene();
    cam = new T.OrthographicCamera(-1.17, 1.17, 0.96, -0.96, 0.01, 20);
    cam.position.z = 5;
    group = new T.Group();
    scene.add(group);
    tex = new T.CanvasTexture(face);
    tex.colorSpace = T.SRGBColorSpace;
    const geo = new T.RingGeometry(0.001, 1, 168, 90),
      p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        r = Math.hypot(x, y),
        a = Math.atan2(y, x),
        rim = Math.exp(-(((r - 0.945) / 0.051) ** 2));
      const f =
        1 +
        Math.pow(r, 6) * (0.005 * Math.sin(7 * a) + 0.004 * Math.sin(17 * a));
      p.setXYZ(
        i,
        x * f,
        y * f,
        0.045 +
          (0.088 + 0.018 * Math.sin(a * 19) + 0.013 * Math.cos(a * 31)) * rim +
          0.006 * Math.sin(x * 46) * Math.cos(y * 34),
      );
    }
    geo.computeVertexNormals();
    top = new T.Mesh(
      geo,
      new T.MeshStandardMaterial({
        map: tex,
        roughness: 0.83,
        side: T.DoubleSide,
      }),
    );
    group.add(top);
    const base = new T.Mesh(
      new T.CylinderGeometry(0.983, 0.94, 0.097, 144),
      new T.MeshStandardMaterial({ color: 0xbb652c, map: tex }),
    );
    base.rotation.x = Math.PI / 2;
    base.position.z = -0.018;
    group.add(base);
    const light = new T.DirectionalLight(0xfff5df, 1.91);
    light.position.set(-3, 5, 6);
    toppings = createToppings(group, render, reduced);
    scene.add(light, new T.AmbientLight(0xffffff, 1.52));
  }
  function render() {
    if (gpu) {
      group.rotation.set(-tilt, 0, turn, "XYZ");
      group.scale.setScalar(zoom * Math.min(1, 0.91 / Math.cos(tilt)));
      gpu.render(scene, cam);
    } else {
      face.style.transform =
        "perspective(900px) rotateX(" +
        tilt +
        "rad) rotateZ(" +
        -turn +
        "rad) scale(" +
        zoom +
        ")";
    }
  }
  let flight;
  function mount() {
    cancelAnimationFrame(flight);
    const box = q("#oven");
    if (!box) return;
    const key = JSON.stringify([
      current.a,
      current.half,
      current.size,
      current.parts,
      current.extra,
    ]);
    if (!active) {
      active = true;
      try {
        setup();
      } catch {
        gpu = null;
      }
    }
    if (last !== key) {
      paint(current.a, current.half);
      last = key;
    }
    if (!gpu) box.querySelector(".ovenBar span").textContent = "PRÉVIA 2D";
    if (tex && gpu) {
      tex.needsUpdate = true;
      const p = top.geometry.attributes.position,
        uv = top.geometry.attributes.uv,
        pixels = ctx.getImageData(0, 0, 1024, 1024).data;
      for (let i = 0; i < p.count; i++) {
        let x = uv.getX(i),
          y = uv.getY(i);
        if (Math.hypot(x - 0.5, y - 0.5) > 0.42) continue;
        let k = 4 * (Math.floor(x * 1024) + 1024 * Math.floor((1 - y) * 1024));
        p.setZ(
          i,
          0.05 +
            0.005 * Math.sin(63 * x) * Math.cos(51 * y) +
            (0.008 * pixels[k + 1]) / 255,
        );
      }
      p.needsUpdate = true;
      top.geometry.computeVertexNormals();
    }
    zoom = (current.size === "g" ? 1 : 0.76) * (tilt > 0.45 ? 1.09 : 0.94);
    const el = gpu ? canvas : face;
    el.className = gpu ? "model" : "model flat";
    if (el.parentElement !== box) box.prepend(el);
    if (gpu) toppings.compose();
    render();
    let start = null;
    el.onpointerdown = (e) => {
      cancelAnimationFrame(flight);
      el.setPointerCapture(e.pointerId);
      start = [e.clientX, e.clientY, turn, tilt];
    };
    el.onpointermove = (e) => {
      if (!start) return;
      turn = start[2] - (e.clientX - start[0]) * 0.012;
      tilt = Math.max(
        0.16,
        Math.min(1.22, start[3] + (e.clientY - start[1]) * 0.008),
      );
      render();
    };
    el.onlostpointercapture = () => (start = null);
    function glide(endTurn, endTilt) {
      cancelAnimationFrame(flight);
      const origin = performance.now(),
        beginTurn = turn,
        beginTilt = tilt;
      function draw(now) {
        if (!box.isConnected || !dialog.open) return;
        const t = reduced.matches
          ? 1
          : Math.min(1, Math.max(0, (now - origin) / 460));
        const easing = 1 - (1 - t) ** 3;
        turn = beginTurn + (endTurn - beginTurn) * easing;
        tilt = beginTilt + (endTilt - beginTilt) * easing;
        render();
        if (t < 1) flight = requestAnimationFrame(draw);
      }
      flight = requestAnimationFrame(draw);
    }
    q("#rotate22").onclick = () => glide(turn + Math.PI / 4, tilt);
    q("#angle22").onclick = () =>
      glide(
        turn - Math.atan2(Math.sin(turn), Math.cos(turn)),
        tilt > 0.3 ? 0.16 : 0.72,
      );
    if (!gpu && !reduced.matches)
      el.animate([{ opacity: 0.7 }, { opacity: 1 }], { duration: 220 });
  }
  function reset() {
    toppings?.reset();
    turn = 0;
    tilt = 0.61;
    last = "";
  }
  dialog.addEventListener("close", reset);
  return { mount, reset };
})();
