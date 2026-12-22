// Medidas relativas ao raio da pizza. Cada grupo mantém sua própria semente.
function createToppings(group, render, reduced) {
  const T = THREE,
    tau = Math.PI * 2,
    cache = new Map(),
    batches = new Map(),
    proxy = new T.Object3D();
  let state = [],
    frame,
    previous = new Map(),
    uid = 0;
  const specs = {
    calabresa: ["#cc5428", 18, 0.112, 0.104, 0.012, "slice"],
    pepperoni: ["#d83b18", 22, 0.097, 0.095, 0.011, "slice"],
    tomate: ["#ee4323", 10, 0.115, 0.105, 0.011, "slice"],
    seco: ["#a32d13", 20, 0.072, 0.045, 0.02],
    azeitona: ["#57522a", 16, 0.045, 0.043, 0.029, "ring"],
    cebola: ["#ffebee", 19, 0.119, 0.082, 0.008, "arc"],
    ovo: ["#ffffde", 9, 0.097, 0.09, 0.014, "slice"],
    palmito: ["#ffe8b2", 26, 0.053, 0.046, 0.016, "slice"],
    banana: ["#ffe18a", 27, 0.08, 0.078, 0.014, "slice"],
    morango: ["#ff2426", 22, 0.059, 0.088, 0.022, "slice"],
    manjericao: ["#468c25", 15, 0.09, 0.045, 0.014, "leaf"],
    rucula: ["#579725", 47, 0.108, 0.034, 0.014, "leaf"],
    bacon: ["#a63817", 56, 0.049, 0.024, 0.018],
    presunto: ["#e68978", 44, 0.064, 0.044, 0.01],
    coalho: ["#ffdea1", 41, 0.052, 0.036, 0.021],
    mucarela: ["#fff3cc", 77, 0.049, 0.016, 0.009],
    parmesao: ["#ffedb5", 82, 0.042, 0.009, 0.007],
    provolone: ["#ffcd6a", 43, 0.059, 0.035, 0.013],
    carne: ["#7d3616", 52, 0.05, 0.03, 0.021],
    costela: ["#79331a", 73, 0.058, 0.016, 0.017],
    picanha: ["#76351e", 35, 0.066, 0.038, 0.024],
    lombo: ["#d87949", 29, 0.076, 0.059, 0.013],
    frango: ["#df903f", 123, 0.051, 0.013, 0.012],
    alho: ["#c97b24", 117, 0.023, 0.012, 0.009],
    crispy: ["#ad5c17", 87, 0.047, 0.012, 0.01],
    batata: ["#ffbf3e", 97, 0.082, 0.009, 0.009],
    catupiry: ["#fff8da", 38, 0.059, 0.051, 0.028, "cream"],
    milho: ["#ffd025", 87, 0.024, 0.018, 0.014, "pea"],
    ervilha: ["#74a823", 77, 0.021, 0.021, 0.019, "pea"],
    pimenta: ["#da1b06", 27, 0.033, 0.025, 0.019, "pea"],
    oregano: ["#525528", 132, 0.014, 0.005, 0.003],
    canela: ["#894016", 140, 0.012, 0.006, 0.003],
    uva: ["#9cb933", 29, 0.055, 0.054, 0.044, "pea"],
    nozes: ["#ac6738", 47, 0.047, 0.032, 0.02],
    brigadeiro: ["#472114", 180, 0.025, 0.009, 0.008],
    confete: ["#ffffff", 94, 0.033, 0.031, 0.013, "pea"],
    chocolate: ["#552214", 58, 0.044, 0.027, 0.012],
    branco: ["#fff0cb", 57, 0.042, 0.022, 0.012],
    nutella: ["#763219", 33, 0.061, 0.057, 0.028, "cream"],
  };
  function randomFor(key) {
    let s = 177;
    for (const c of key) s = Math.imul(s ^ c.charCodeAt(0), 16777619);
    return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
  }
  function surface(name) {
    const random = randomFor(name),
      c = document.createElement("canvas");
    c.width = c.height = 192;
    const a = c.getContext("2d");
    function ellipse(x, y, w, h, col) {
      a.fillStyle = col;
      a.beginPath();
      a.ellipse(x, y, w, h, 0, 0, tau);
      a.fill();
    }
    const g = a.createRadialGradient(83, 74, 12, 96, 96, 96);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.83, "#edd7c4");
    g.addColorStop(1, "#983e25");
    a.fillStyle = g;
    a.fillRect(0, 0, 192, 192);
    if (name === "ovo") {
      ellipse(98, 92, 57, 53, "#ff9e00");
      ellipse(92, 87, 48, 42, "#ffbf11");
    }
    if (name === "tomate" || name === "banana" || name === "palmito") {
      a.save();
      a.translate(96, 96);
      for (let i = 0; i < 5; i++) {
        a.rotate(tau / 5);
        ellipse(50, 0, 29, 25, "#90371962");
        for (let j = 0; j < 6; j++)
          ellipse(38 + random() * 22, random() * 34 - 17, 5, 2, "#fff4ad");
      }
      a.restore();
    }
    if (name === "morango") {
      ellipse(94, 88, 54, 71, "#ffddd4");
      ellipse(95, 90, 39, 52, "#ff9077");
    }
    if (name === "manjericao" || name === "rucula") {
      a.lineWidth = 2;
      a.strokeStyle = "#e8ff9d";
      a.beginPath();
      a.moveTo(0, 96);
      a.lineTo(192, 96);
      for (let i = 15; i < 160; i += 22) {
        a.moveTo(i, 96);
        a.lineTo(i + 40, 25);
        a.moveTo(i, 96);
        a.lineTo(i + 40, 167);
      }
      a.stroke();
    }
    if (name === "bacon") {
      a.fillStyle = "#ffe3a7";
      a.fillRect(0, 67, 192, 37);
    }
    const meat = ["calabresa", "pepperoni", "lombo"].includes(name);
    for (let i = 0; i < 1250; i++) {
      let r = random() ** 4 * (meat ? 8 : 2) + 0.3;
      ellipse(
        random() * 192,
        random() * 192,
        r,
        r * 0.76,
        random() > 0.5
          ? meat
            ? "#ffeb9a88"
            : "#ffffff45"
          : meat
            ? "#4a14089c"
            : "#54271140",
      );
    }
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    return map;
  }
  function model(name) {
    if (cache.has(name)) return cache.get(name);
    const kind = specs[name][5];
    let geometry;
    if (kind === "ring" || kind === "arc")
      geometry = new T.TorusGeometry(
        0.84,
        kind === "arc" ? 0.078 : 0.29,
        8,
        32,
        kind === "arc" ? 5.1 : tau,
      );
    else if (kind === "slice") {
      geometry = new T.CylinderGeometry(1, 0.98, 2, 32, 1, false);
      geometry.rotateX(Math.PI / 2);
      const p = geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          y = p.getY(i);
        p.setZ(
          i,
          p.getZ(i) + 0.28 * Math.sin(x * 4 + y * 2) + 0.35 * (x * x + y * y),
        );
      }
      geometry.computeVertexNormals();
    } else if (kind === "leaf" || kind === "pea" || kind === "cream") {
      geometry = new T.SphereGeometry(1, 16, 10);
      if (kind === "leaf" || kind === "cream") {
        const p = geometry.attributes.position;
        for (let i = 0; i < p.count; i++) {
          let x = p.getX(i),
            y = p.getY(i),
            z = p.getZ(i);
          if (kind === "leaf")
            p.setXYZ(
              i,
              x,
              y * (1 - 0.42 * Math.abs(x)),
              z * 0.24 + x * x + Math.abs(y) * 0.45,
            );
          else {
            const f = 1 + 0.13 * Math.cos(8 * Math.atan2(x, y) + z * 2);
            p.setXYZ(i, x * f, y * f, z + 0.45 * Math.max(0, z) ** 6);
          }
        }
        geometry.computeVertexNormals();
      }
    } else geometry = new T.DodecahedronGeometry(1, 0);
    const mat = new T.MeshStandardMaterial({
      map: surface(name),
      roughness: kind === "slice" ? 0.45 : 0.64,
    });
    const result = { geometry, mat };
    cache.set(name, result);
    return result;
  }
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = shadowCanvas.height = 64;
  const brush = shadowCanvas.getContext("2d"),
    gradient = brush.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "#431500bb");
  gradient.addColorStop(0.62, "#49170287");
  gradient.addColorStop(1, "#40120000");
  brush.fillStyle = gradient;
  brush.fillRect(0, 0, 64, 64);
  const shade = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({
      transparent: true,
      map: new T.CanvasTexture(shadowCanvas),
      depthWrite: false,
    }),
    1600,
  );
  shade.frustumCulled = false;
  group.add(shade);
  function compose() {
    let start = performance.now();
    const next = new Map(),
      mixed = current.half !== null;
    for (const k of mixed ? ["a", "half"] : ["a"]) {
      const item = items[current[k]],
        side = mixed ? (k === "a" ? -1 : 1) : 0;
      const words = norm(
        item.custom ? "" : current.size === "b" ? item.bDesc : item.desc,
      )
        .replace("tomate seco", "seco")
        .replace("cebola crisp", "crispy")
        .replace("chocolate branco", "branco")
        .replace("mussarela", "mucarela");
      const recipe = Object.keys(specs).filter(
        (n) => words.includes(n) && n !== "mucarela",
      );
      if (!item.custom && !recipe.length) recipe.push("mucarela");
      const names = recipe.concat(
        toppingNames(current, k)
          .map((n) =>
            norm(n)
              .replace("peperoni", "pepperoni")
              .replace("tomate seco", "seco")
              .replace("cebola crispy", "crispy"),
          )
          .map((n) => Object.keys(specs).find((t) => n.includes(t)))
          .filter(Boolean),
      );
      const occurrences = {};
      names.forEach((name, index) => {
        const key = [
          side,
          item.id,
          name,
          (occurrences[name] = (occurrences[name] || 0) + 1),
        ].join("/");
        const [color, count, w, h, z, kind] = specs[name],
          random = randomFor(key);
        const amount = Math.ceil(count / (mixed ? 2 : 1)),
          bound = Math.max(w, h) * 1.1;
        const extra = index >= recipe.length;
        for (let j = 0; j < amount; j++) {
          const id = key + "/" + j,
            old = previous.get(id);
          if (old) {
            next.set(id, old);
            continue;
          }
          const angle = j * 2.39996 + random() * 0.32 + index * 1.73;
          let r = Math.sqrt((j + 0.43) / amount) * (0.87 - bound),
            x = r * Math.cos(angle),
            y = r * Math.sin(angle);
          if (mixed) {
            const phi =
              ((j * 1.9416 + random() * 0.24 + index * 1.23) % Math.PI) -
              Math.PI / 2;
            x = side * (bound + 0.008 + r * Math.cos(phi));
            y = r * Math.sin(phi);
            const scale = Math.min(1, (0.861 - bound) / Math.hypot(x, y));
            x = side * Math.max(bound + 0.005, Math.abs(x * scale));
            y *= scale;
          }
          const size = 0.8 + 0.22 * random(),
            base = kind === "slice" ? 0.067 : kind === "arc" ? 0.102 : 0.082;
          const height =
            base + z * 0.85 + (extra ? 0.034 : 0) + random() * 0.01;
          const tint =
            name === "confete"
              ? ["#ef1515", "#13ad57", "#ffe601", "#1593ff", "#ff7733"][j % 5]
              : color;
          next.set(id, {
            name,
            x,
            y,
            height,
            w: w * size,
            h: h * size,
            z: kind === "arc" ? z * 5 : kind === "ring" ? z * 2.3 : z,
            tint: new T.Color(tint).multiplyScalar(0.79 + random() * 0.38),
            angle: random() * tau,
            delay: random() * 260 + (extra ? 0 : index * 33),
            spin: random() * 3 - 1.5,
            sway: (random() - 0.5) * 0.16,
            born: reduced.matches ? -Infinity : start,
            duration: 395 + random() * 140,
          });
        }
      });
    }
    previous = next;
    state = [...next.values()];
    for (const mesh of batches.values()) {
      group.remove(mesh);
      mesh.dispose();
    }
    batches.clear();
    const sizes = {};
    for (const p of state) sizes[p.name] = (sizes[p.name] || 0) + 1;
    for (const [name, n] of Object.entries(sizes)) {
      const { geometry, mat } = model(name),
        mesh = new T.InstancedMesh(geometry, mat, n);
      mesh.frustumCulled = false;
      group.add(mesh);
      batches.set(name, mesh);
    }
    cancelAnimationFrame(frame);
    const token = ++uid;
    function tick(now) {
      if (token !== uid || !dialog.open || !document.querySelector("#oven"))
        return;
      let moving = false;
      shade.count = 0;
      for (const mesh of batches.values()) mesh.count = 0;
      for (const p of state) {
        let t = reduced.matches ? 2 : (now - p.born - p.delay) / p.duration;
        if (t < 1.34) moving = true;
        if (t < 0) continue;
        const u = Math.min(1, t),
          b = Math.min(1, Math.max(0, (t - 1) / 0.34));
        const lift = 2.65 * (1 - u * u) + 0.062 * 4 * b * (1 - b);
        const mesh = batches.get(p.name),
          idx = mesh.count++;
        proxy.position.set(p.x, p.y + (1 - u) * p.sway, p.height + lift);
        proxy.rotation.set(
          p.spin * (1 - u) * 1.5,
          0.06 * Math.sin(p.angle) + (1 - u) * 2,
          p.angle + p.spin * (1 - u),
        );
        proxy.scale.set(p.w, p.h, p.z * (1 - 0.16 * Math.sin(b * Math.PI)));
        proxy.updateMatrix();
        mesh.setMatrixAt(idx, proxy.matrix);
        mesh.setColorAt(idx, p.tint);
        const contact = Math.max(0, 1 - lift * 1.6);
        if (contact) {
          proxy.position.set(p.x + 0.009, p.y - 0.011, 0.071);
          proxy.rotation.set(0, 0, p.angle);
          proxy.scale.set(p.w * 3 * contact, p.h * 3.1 * contact, 1);
          proxy.updateMatrix();
          shade.setMatrixAt(shade.count++, proxy.matrix);
        }
      }
      for (const mesh of batches.values()) {
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      }
      shade.instanceMatrix.needsUpdate = true;
      render();
      if (moving) frame = requestAnimationFrame(tick);
    }
    const ready = performance.now();
    for (const p of state) if (p.born === start) p.born = ready;
    tick(ready);
  }
  return {
    compose,
    reset() {
      previous.clear();
      cancelAnimationFrame(frame);
      uid++;
    },
  };
}
