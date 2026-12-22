const bar22 = (() => {
  const T = () => window.THREE;
  function profile(t) {
    const n = t.name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    const gin = n.startsWith("gin"),
      juice = n.startsWith("suco"),
      beer = t.cat === "Cervejas" && !n.includes("ice"),
      can = /lata|red bull/.test(n);
    const [color, liquid, label] = [
      [/morango ninho/, 0xeb4477, 0xffa4b7, "NINHO"],
      [/morango/, 0xdd193b, 0xf32448, "MORANGO"],
      [/acerola/, 0xee481a, 0xff6127, "ACEROLA"],
      [/hortela/, 0x378b50, 0xb7dc55, "HORTELÃ"],
      [/abacaxi/, 0xe9a912, 0xffdc44, "ABACAXI"],
      [/maracuja/, 0xf09111, 0xffba15, "MARACUJÁ"],
      [/laranja/, 0xf06400, 0xff9000, "LARANJA"],
      [/zero/, 0x161616, 0x471609, "ZERO"],
      [/coca/, 0xcf1020, 0x451308, "COLA"],
      [/uva/, 0x68289e, 0x812b94, "UVA"],
      [/guarana/, 0x118343, 0xcb6416, "GUARANÁ"],
      [/sprite|limao/, 0x239451, 0xddfaba, "LIMÃO"],
      [/red bull/, 0x2449a0, 0xf0bd42, "ENERGY"],
      [/corona/, 0x1c3653, 0xffb322, "EXTRA"],
      [/spaten/, 0x10513e, 0xf49b16, "SPATEN"],
      [/brahma/, 0xd91816, 0xf69300, "BRAHMA"],
      [/budwiser/, 0xa21119, 0xe89412, "BUD"],
      [/tonica/, 0xf2b918, 0xd2f5ff, "TÔNICA"],
    ]
      .find(([r]) => r.test(n))
      ?.slice(1) || [0x1879c2, 0x96d6ef, "ÁGUA"];
    return { gin, juice, beer, can, color, liquid, label, n };
  }
  const hex = (x) => "#" + x.toString(16).padStart(6, "0");
  function icon(t, cls = "miniDrink") {
    if (t.pizza || t.custom) return "";
    const { gin, juice, can, color, liquid } = profile(t);
    return `<svg class="${cls}" aria-hidden="true" viewBox="0 0 40 64"><path fill="${hex(gin ? 0x057348 : juice ? liquid : color)}" d="${can ? "M9 10H31L34 15V55L31 59H9L6 55V15Z" : juice ? "M4 12H36L32 59H8Z" : "M14 4H26V18Q34 22 34 29V56Q34 60 29 60H11Q6 60 6 56V29Q6 22 14 18Z"}"/><path stroke="#fff" opacity=".45" stroke-width="3" d="M11 27V53"/><path stroke="#262222" stroke-width="3" d="${can ? "M9 10H31" : juice ? "M4 12H36" : "M13 4H27"}"/><circle fill="#fff4d9" cx="20" cy="37" r="10"/><circle fill="${hex(color)}" cx="20" cy="37" r="6"/><path stroke="white" d="M16 37H24M20 33V41"/></svg>`;
  }
  function panel(t) {
    return '<div id="bar22">' + icon(t, "still") + "</div>";
  }
  let renderer,
    stop = () => {};
  function mount(t) {
    stop();
    const host = document.querySelector("#bar22"),
      THREE = T();
    if (!THREE) return;
    try {
      renderer ??= new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    const { gin, juice, beer, can, color, liquid, label, n } = profile(t);
    host.innerHTML =
      '<footer><span>3D · Arraste para girar</span><button type="button">▶ Servir</button></footer>';
    const canvas = renderer.domElement;
    host.prepend(canvas);
    const scene = new THREE.Scene(),
      cam = new THREE.OrthographicCamera(-4, 4, 2.6, -2.6, 0.1, 80);
    cam.position.set(0, 3, 18);
    cam.lookAt(0, 0, 0);
    const group = (parent = scene) => {
      let o = new THREE.Group();
      parent.add(o);
      return o;
    };
    const root = group(),
      bottle = group(root),
      cup = group(root),
      ice = group(cup);
    cup.position.set(1, -1.85, 0);
    const mat = (color, opacity = 1, extra = {}) =>
      new THREE.MeshPhongMaterial({
        color,
        shininess: 78,
        specular: 0x888888,
        opacity,
        transparent: opacity < 1,
        depthWrite: opacity === 1,
        ...extra,
      });
    function mesh(parent, geo, m, x = 0, y = 0, z = 0) {
      const o = new THREE.Mesh(geo, m);
      o.position.set(x, y, z);
      parent.add(o);
      return o;
    }
    const cyl = (p, r, h, y, m, base = r) =>
      mesh(p, new THREE.CylinderGeometry(r, base, h, 64), m, 0, y);
    const ring = (p, r, y, m, d = 0.023) => {
      const a = mesh(p, new THREE.TorusGeometry(r, d, 10, 64), m, 0, y);
      a.rotation.x = Math.PI / 2;
      return a;
    };
    const pearl = mat(0xffffff, 0.68),
      metal = mat(0xcccfd3),
      glass = mat(0xc7eeff, 0.1, { side: THREE.DoubleSide });
    const length = n.includes("red bull") ? 3.34 : can ? 2.6 : 3.72,
      r = can ? 0.69 : 0.65;
    const body = gin
      ? 0x00643b
      : juice
        ? liquid
        : can
          ? color
          : beer
            ? n.includes("corona")
              ? 0xb97818
              : 0x673511
            : liquid;
    const points = can
      ? [
          [0, 0],
          [0.58, 0],
          [r, 0.15],
          [r, length - 0.14],
          [0.58, length],
          [0, length],
        ]
      : [
          [0, 0],
          [0.2, 0],
          [0.18, 0.65],
          [0.24, 0.85],
          [0.56, 1.04],
          [r, 1.23],
          [r, 3.57],
          [0.57, length],
          [0, length],
        ];
    mesh(
      bottle,
      new THREE.LatheGeometry(
        points.map(([x, y]) => new THREE.Vector2(x, -y)),
        64,
      ),
      mat(body),
    );
    ring(bottle, can ? 0.59 : 0.21, 0, can ? metal : pearl, 0.045);
    if (can) {
      cyl(bottle, 0.58, 0.04, 0, metal);
      mesh(
        bottle,
        new THREE.CylinderGeometry(0.128, 0.128, 0.02, 24),
        mat(0x19191c),
        0.38,
        0.032,
        0,
      );
      ring(bottle, 0.13, 0.046, metal).position.x = -0.09;
      ring(bottle, 0.59, -length, metal, 0.043);
    } else cyl(bottle, 0.201, 0.26, -0.46, mat(gin ? 0xc51e27 : color));
    const tex = document.createElement("canvas");
    tex.width = 1024;
    tex.height = 512;
    const ctx = tex.getContext("2d");

    const brand = [
      [/^gin/, "assets/images/bebidas/tanqueray.png"],
      [/coca/, "assets/images/bebidas/coca-cola.png"],
      [/fanta/, "assets/images/bebidas/fanta.png"],
      [/antarc?tica/, "assets/images/bebidas/guarana-antarctica.png"],
      [/sprite/, "assets/images/bebidas/sprite.png"],
      [/red bull/, "assets/images/bebidas/red-bull.png"],
      [/corona/, "assets/images/bebidas/corona.png"],
      [/spaten/, "assets/images/bebidas/spaten.png"],
      [/brahma/, "assets/images/bebidas/brahma.png"],
      [/budwiser/, "assets/images/bebidas/budweiser.png"],
    ].find(([rx]) => rx.test(n))?.[1];
    const pale = /spaten|corona|budwiser|antarc?tica|red bull/.test(n);
    const bg = gin
      ? "#004631"
      : juice || pale
        ? "#fffaf0"
        : n.includes("ice")
          ? "#159262"
          : hex(color);
    const title = gin
      ? "Tanqueray"
      : n.includes("ice")
        ? "51 ICE"
        : juice
          ? "SUCO"
          : n.split(" ")[0].toUpperCase();
    const height = can ? length - 0.31 : gin ? 1.65 : 1.42;
    function paint(image) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1024, 512);
      if (n.includes("red bull")) {
        ctx.fillStyle = "#18368d";
        for (let x = 0; x < 1024; x += 512) {
          ctx.fillRect(x, 0, 256, 256);
          ctx.fillRect(x + 256, 256, 256, 256);
        }
        ctx.fillStyle = "#e2e6ec";
        ctx.fillRect(0, 108, 1024, 270);
      }
      ctx.fillStyle = gin || beer ? "#d3a647" : "#ffffff88";
      for (const y of [9, 21, 488, 500]) ctx.fillRect(0, y, 1024, 4);
      for (const x of [256, 768]) {
        ctx.fillStyle = pale || juice ? "#122431" : "white";
        ctx.textAlign = "center";
        ctx.font = "bold 28px Arial";
        ctx.fillText(
          gin
            ? "LONDON DRY GIN"
            : juice
              ? "PONTO 22"
              : beer
                ? "CERVEJA"
                : n.includes("zero")
                  ? "ZERO AÇÚCAR"
                  : "",
          x,
          82,
          310,
        );
        if (image) {
          let w = Math.min(
              348,
              (((286 * height) / 2.04) * image.width) / image.height,
            ),
            h = (((w * image.height) / image.width) * 2.04) / height;
          ctx.drawImage(image, x - w / 2, 237 - h / 2, w, h);
        } else {
          ctx.font = "italic bold 88px Georgia";
          ctx.fillText(title, x, 274, 340);
        }
        ctx.font = "bold 36px Arial";
        ctx.fillText(
          gin
            ? "DISTILLED"
            : juice || n.includes("fanta")
              ? label
              : n.includes("2l")
                ? "2 L"
                : n.includes("275")
                  ? "275 ml"
                  : n.includes("350")
                    ? "350 ml"
                    : n.includes("ice")
                      ? "LIMÃO"
                      : n.includes("zero")
                        ? "SEM AÇÚCAR"
                        : "",
          x,
          445,
          325,
        );
      }
      const shine = ctx.createLinearGradient(0, 0, 1024, 0);
      for (let i = 0; i < 2; i++)
        for (const [v, c] of [
          [0, "#0003"],
          [0.18, "#fff0"],
          [0.225, "#fff5"],
          [0.255, "#fff0"],
          [0.58, "#0000"],
          [0.76, "#0004"],
          [0.83, "#fff4"],
          [1, "#0003"],
        ])
          shine.addColorStop((i + v) / 2, c);
      ctx.fillStyle = shine;
      ctx.fillRect(0, 0, 1024, 512);
      for (let i = 1; i < 275; i++) {
        const x = (i * 167.397) % 1024,
          y = (i * i * 51.71) % 512,
          r = 1 + (2 * (i % 6)) / 5;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = "#0002";
        ctx.fill();
        ctx.fillStyle = "#fff8";
        ctx.fillRect(x - r, y - r, r, r);
      }
    }
    paint();
    let disposed = false;
    if (brand) {
      const logo = new Image();
      logo.onload = () => {
        if (disposed) return;
        paint(logo);
        map.needsUpdate = true;
        renderer.render(scene, cam);
      };
      logo.src = brand;
    }
    const map = new THREE.CanvasTexture(tex);
    map.offset.x = 0.25;
    map.wrapS = THREE.RepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;
    mesh(
      bottle,
      new THREE.CylinderGeometry(r + 0.006, r + 0.006, height, 64, 1, true),
      mat(0xffffff, 1, { map }),
      0,
      can ? -length / 2 : -2.36,
    );
    const base = gin ? 0.49 : 0.64,
      top = gin ? 0.88 : 0.76,
      h = gin ? 1.87 : 2.45,
      offset = gin ? 0.65 : 0.1;
    if (gin) {
      cyl(cup, 0.53, 0.075, 0.04, glass);
      ring(cup, 0.51, 0.05, pearl);
      cyl(cup, 0.063, 0.65, 0.35, pearl);
    }
    cyl(cup, top, h, offset + h / 2, glass, base);
    ring(cup, top, offset + h, pearl);
    ring(cup, base, offset, pearl, 0.045);
    const fill = group(cup);
    fill.position.y = offset + 0.025;
    const fluid = cyl(
      fill,
      top - 0.062,
      h - 0.3,
      (h - 0.3) / 2,
      mat(liquid, 0.9),
      base - 0.045,
    );
    const surface = cyl(
      fill,
      top - 0.055,
      beer ? 0.18 : 0.035,
      h - 0.3,
      mat(beer ? 0xffefd4 : liquid),
    );
    const pos = fluid.geometry.attributes.position,
      original = pos.array.slice();
    // Recalcula a superfície para acompanhar o diâmetro interno da taça.
    function taper(level) {
      const ratio =
        (base - 0.045 + (top - base - 0.017) * level) / (top - 0.062);
      surface.scale.x = surface.scale.z = ratio;
      for (let i = 0; i < pos.count; i++)
        if (original[3 * i + 1] > 0)
          pos.setXYZ(
            i,
            original[3 * i] * ratio,
            original[3 * i + 1],
            original[3 * i + 2] * ratio,
          );
      pos.needsUpdate = true;
    }
    for (const a of [-0.82, 0.94]) {
      const sheen = mesh(
        cup,
        new THREE.CylinderGeometry(
          top + 0.006,
          base + 0.006,
          h - 0.06,
          6,
          1,
          true,
          a,
          0.07,
        ),
        mat(0xffffff, 0.38),
        0,
        offset + h / 2,
      );
      sheen.renderOrder = 4;
    }
    function shadow(x) {
      const patch = mesh(
        root,
        new THREE.CircleGeometry(0.85, 48),
        mat(0x120a07, 0.48),
        x,
        -1.88,
        0,
      );
      patch.rotation.x = -Math.PI / 2;
      return patch;
    }
    const shade = shadow(-1.31);
    shadow(1);

    // Jato balístico. A velocidade aumenta com a queda e a seção afina.
    const jetMat = mat(gin ? 0xb8e8ff : liquid, 0.88);
    const stream = Array.from({ length: 22 }, () => cyl(root, 1, 1, 0, jetMat));
    const drops = Array.from({ length: 12 }, () =>
      mesh(root, new THREE.SphereGeometry(0.032, 8, 6), jetMat),
    );
    const ripple = ring(cup, 0.3, 0, pearl, 0.012);
    const up = new THREE.Vector3(0, 1, 0);
    function pour(t, bottom, level) {
      const u = t - 0.58,
        flow = smooth(u / 0.12) * (1 - smooth((u - 1.35) / 0.18));
      const origin = bottle.localToWorld(
        new THREE.Vector3(can ? 0.38 : 0, 0, 0),
      );
      root.worldToLocal(origin);
      const g = 26,
        vy = 0.64,
        vx = 1.28;
      const flight =
        (Math.sqrt(vy * vy + 2 * g * Math.max(0, origin.y - bottom)) - vy) / g;
      function point(a) {
        return new THREE.Vector3(
          origin.x + vx * a,
          origin.y - vy * a - (g * a * a) / 2,
          0.008 * Math.sin(19 * t + 26 * a),
        );
      }
      const hit = point(flight);
      const active = u > flight && u < 1.63;
      let a = point(0);
      stream.forEach((part, i) => {
        part.visible = flow > 0;
        if (!part.visible) return;
        const time = (Math.min(flight, u) * (i + 1)) / stream.length,
          b = point(time),
          delta = b.clone().sub(a);
        const width = (0.093 * flow) / Math.sqrt(1 + g * time * 0.36);
        part.position.lerpVectors(a, b, 0.5);
        part.scale.set(width, delta.length() + 0.008, width);
        part.quaternion.setFromUnitVectors(up, delta.normalize());
        a = b;
      });
      const wave = (t * 4) % 1;
      ripple.visible = active && level > 0.04 && wave < 0.94;
      ripple.position.set(hit.x - 1, bottom + 1.89, 0);
      ripple.scale.setScalar(0.15 + wave);
      drops.forEach((d, i) => {
        const f = (t * 4 + i * 0.37) % 1,
          r = 0.25 * f;
        d.visible = active && level > 0.06 && f < 0.91;
        d.position.set(
          hit.x + r * Math.cos(i * 5),
          bottom + 0.04 + f * (1 - f) * (0.5 + 0.4 * (i % 3)),
          r * Math.sin(i * 5),
        );
        d.scale.setScalar(1 - f * 0.65);
      });
    }
    if (!beer)
      for (let j = 0; j < 5; j++) {
        const cube = mesh(
          ice,
          new THREE.BoxGeometry(0.44, 0.44, 0.44),
          mat(0xe2f8ff, 0.45),
          0.39 * Math.cos(j * 2),
          -0.11 * (j % 3),
          0.39 * Math.sin(j * 2),
        );
        cube.rotation.set(j + 0.4, j * 0.8, 0.5);
      }
    if (gin || juice) {
      const fruit = group(ice);
      fruit.position.set(0.49, 0.09, 0.28);
      fruit.rotation.set(1.3, 0.25, 0.3);
      if (n.includes("morango")) {
        cyl(fruit, 0.29, 0.65, 0, mat(0xe71631), 0.06);
        for (let i = 0; i < 6; i++) {
          let leaf = mesh(
            fruit,
            new THREE.SphereGeometry(0.09, 10, 8),
            mat(0x349849),
            0.12 * Math.cos(i),
            0.34,
            0.12 * Math.sin(i),
          );
          leaf.scale.x = 2;
          leaf.rotation.y = -i;
        }
        fruit.rotation.x = 0.24;
      } else {
        cyl(
          fruit,
          0.42,
          0.106,
          0,
          mat(n.includes("maracuja") ? 0x741938 : 0xff9100),
        );
        cyl(fruit, 0.36, 0.12, 0, mat(0xffdf58));
        for (let j = 0; j < 10; j++) {
          const a = j * 0.628;
          if (n.includes("maracuja"))
            mesh(
              fruit,
              new THREE.SphereGeometry(0.039, 8, 6),
              mat(0x401909),
              0.24 * Math.cos(a),
              0.069,
              0.24 * Math.sin(a),
            );
          else
            mesh(
              fruit,
              new THREE.BoxGeometry(0.019, 0.13, 0.71),
              mat(0xfff4c6),
            ).rotation.y = a;
        }
      }
    }
    const bubbles = Array.from({ length: 22 }, (_, i) =>
      mesh(
        cup,
        new THREE.SphereGeometry(0.015 + 0.009 * (i % 3), 8, 6),
        pearl,
        0.48 * Math.sin(i * 5),
        0,
        0.47 * Math.cos(i * 5),
      ),
    );
    scene.add(new THREE.HemisphereLight(0xfff8ec, 0xc5b9da, 1.5));
    for (const [x, y, z] of [
      [-4, 6, 4],
      [4, 4, -3],
    ]) {
      let l = new THREE.DirectionalLight(0xffffff, 1.85);
      l.position.set(x, y, z);
      scene.add(l);
    }
    const clamp = (x) => Math.max(0, Math.min(1, x)),
      smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
    let start = performance.now(),
      frame,
      angle = 0,
      drag = null;
    function draw(now) {
      const t = Math.max(0, (now - start) / 500),
        tilt = smooth(t / 0.58) - smooth((t - 2.23) / 0.76),
        level = smooth((t - 0.92) / 1.28);
      root.rotation.y = angle;
      bottle.position.set(
        -1.31 + 1.99 * tilt,
        length - 1.85 + (1.3 - length + 1.85) * tilt,
        0,
      );
      bottle.rotation.z = -1.72 * tilt;
      taper(level);
      shade.material.opacity = 0.48 * (1 - tilt);
      fill.scale.y = 0.001 + level;
      fill.visible = level > 0.005;
      ice.position.y =
        offset +
        0.34 +
        level * (h - 0.64) +
        0.038 * Math.sin(t * 11) * (1 - smooth((t - 2.4) / 0.8));
      ice.rotation.y = 0.56 * level;
      const bottom = offset - 1.85 + (h - 0.3) * level;
      pour(t, bottom, level);
      surface.rotation.z =
        0.045 *
        Math.sin(24 * t) *
        smooth((t - 0.92) / 0.35) *
        (1 - smooth((t - 2.1) / 1));
      bubbles.forEach((b, i) => {
        b.visible = level > 0.09;
        b.position.y =
          offset + ((i * 0.373 + t * 0.52) % 1) * level * (h - 0.35);
      });
      renderer.render(scene, cam);
      host.querySelector("button").textContent =
        t < 3.3 ? "Pular" : "▶ Servir";
      if (t < 3.3) frame = requestAnimationFrame(draw);
    }
    function serve() {
      cancelAnimationFrame(frame);
      start = performance.now() - (performance.now() - start < 1650 ? 4000 : 0);
      angle = 0;
      draw(performance.now());
    }
    host.querySelector("button").onclick = serve;
    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      drag = e.clientX;
    };
    canvas.onpointermove = (e) => {
      if (drag === null) return;
      angle += (e.clientX - drag) * 0.016;
      drag = e.clientX;
      cancelAnimationFrame(frame);
      draw(performance.now());
    };
    canvas.onpointercancel = canvas.onpointerup = () => (drag = null);
    const observer = new ResizeObserver(() => {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      cam.right = Math.max(3.45, (2.5 * w) / h);
      cam.left = -cam.right;
      cam.top = (cam.right * h) / w;
      cam.bottom = -cam.top;
      cam.updateProjectionMatrix();
      renderer.render(scene, cam);
    });
    observer.observe(canvas);
    start -= 4000;
    draw(performance.now());
    const watch = new MutationObserver(() => {
      if (!host.isConnected || !dialog.open) cleanup();
    });
    watch.observe(dialog, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });
    function cleanup() {
      watch.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      disposed = true;
      map.dispose();
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      canvas.onpointerdown =
        canvas.onpointermove =
        canvas.onpointercancel =
        canvas.onpointerup =
          null;
      stop = () => {};
    }
    stop = cleanup;
  }
  return { mount, icon, panel };
})();
