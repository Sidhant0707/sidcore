(() => {
  const find = (query) => document.querySelector(query);
  const all = (query) => [...document.querySelectorAll(query)];
  const scenes = all(".stage section");
  const frames = [0, 48, 72, 96, 120];
  const names = [
    "Introduction",
    "CodeAutopsy",
    "MockMorph",
    "FleetSync",
    "About and contact",
  ];
  const anchors = ["#top", "#work", "#mockmorph", "#fleetsync", "#about"];
  const landings = [0, 0.24, 0.48, 0.72, 1];
  const spans = [
    [0.065, 0.24],
    [0.34, 0.48],
    [0.58, 0.72],
    [0.82, 0.96],
  ];
  const ids = new Map(anchors.map((id, i) => [id, i]));
  ids.set("#contact", 4);
  const descriptions = [
    find(".art").getAttribute("aria-label"),
    ...all(".still").map((image) => image.alt),
  ];
  const reduce = matchMedia(
    "(prefers-reduced-motion: reduce), (max-height: 385px), (max-width: 340px), (max-height: 595px) and (orientation: portrait)",
  );
  const art = find(".art"),
    model = find("#render"),
    trigger = find("#trigger"),
    reroute = find("#reroute");
  const indicators = all(".labels"),
    captions = all(".labels span"),
    menu = all('nav a[href^="#"]');
  const track = find(".track input"),
    counter = find("#number"),
    footer = find("footer"),
    more = find(".scroll");
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ease = (x) => {
    const t = clamp(x);
    return t * t * (3 - 2 * t);
  };
  let motion = false,
    travel = 1,
    position = 0,
    goal = 0,
    current = -1,
    displayed = -1;
  let tick = 0,
    previous = 0,
    replay = 0,
    replayFrame = -1,
    windowIndex = -1;

  // Fetch just the five stills on arrival. On interaction, fill gaps around
  // the active transition, first at low frame density, then at full density.
  const loaded = new Set([0]),
    fetching = new Set();
  const concurrency = matchMedia("(pointer: coarse)").matches ? 2 : 4;
  let engaged = false,
    queue = [];
  function pump() {
    while (motion && queue.length && fetching.size < concurrency) {
      const id = queue.shift();
      if (loaded.has(id) || fetching.has(id)) continue;
      const image = new Image();
      fetching.add(id);
      image.decoding = "async";
      image.fetchPriority = frames.includes(id) ? "auto" : "low";
      image.src = "/frames/" + id + ".webp";
      image
        .decode()
        .then(
          () => {
            loaded.add(id);
            if (motion) showFrame(wanted);
          },
          () => {
            /* Keep the nearest available frame on a failed request. */
          },
        )
        .finally(() => {
          fetching.delete(id);
          pump();
        });
    }
  }
  function prioritize(index) {
    if (index === windowIndex) return;
    windowIndex = index;
    const candidates = [frames[index], ...frames];
    if (engaged) {
      const ranges = [index, index - 1].filter((i) => i >= 0 && i < 4);
      for (const stride of [6, 3, 1]) {
        for (const i of ranges) {
          for (let n = frames[i] + stride; n < frames[i + 1]; n += stride)
            candidates.push(n);
        }
      }
    }
    queue = [...new Set(candidates)].filter(
      (n) => !loaded.has(n) && !fetching.has(n),
    );
    pump();
  }
  function engage() {
    if (!motion || engaged) return;
    engaged = true;
    windowIndex = -1;
    prioritize(Math.max(0, current));
  }
  for (const action of ["wheel", "touchstart", "keydown", "pointerdown"]) {
    window.addEventListener(action, engage, { passive: true });
  }
  let wanted = 0;
  function showFrame(id) {
    wanted = id;
    if (engaged && !loaded.has(id) && !fetching.has(id)) {
      queue = [id, ...queue.filter((n) => n !== id)];
      pump();
    }
    let near = id;
    for (let delta = 0; delta <= 120; delta++) {
      if (loaded.has(id + delta)) {
        near = id + delta;
        break;
      }
      if (loaded.has(id - delta)) {
        near = id - delta;
        break;
      }
    }
    if (near !== displayed) {
      displayed = near;
      model.style.setProperty(
        "--fade",
        Math.min(1, Math.max(0, (near - 48) / 12)) * 10 + 7.6 + "%",
      );
      model.src = "/frames/" + near + ".webp";
    }
  }
  function updateScene(i) {
    if (i === current) return;
    current = i;
    prioritize(i);
    art.setAttribute("aria-label", descriptions[i]);
    for (const [j, scene] of scenes.entries()) scene.inert = i !== j;
    for (const link of menu) {
      const selected =
        link.hash === "#work"
          ? i >= 1 && i <= 3
          : i === 4 &&
            link.hash ===
              (location.hash === "#contact" ? "#contact" : "#about");
      if (selected) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    const last = i === 4;
    counter.textContent = "0" + (i + 1);
    footer.classList.toggle("end", last);
    find(".scroll span").textContent = last
      ? "Back to top"
      : i === 0
        ? "Scroll to explore"
        : "Next scene";
    track.setAttribute("aria-valuetext", names[i]);
    trigger.className = ["opening", "", "drawer", "", ""][i];
    trigger.setAttribute(
      "aria-label",
      [
        "Explore CodeAutopsy",
        "Replay click through the stack",
        "Replay linked records",
        "Delivery route",
        "Signature",
      ][i],
    );
  }
  function render() {
    if (!motion) return;
    let left = 0;
    while (left < spans.length && position >= spans[left][1]) left++;
    const [start, end] = spans[left] || [1, 2];
    const t = clamp((position - start) / (end - start));
    const index = t < 0.5 ? left : left + 1;
    const id = Math.round(
      frames[left] + t * ((frames[left + 1] ?? 120) - frames[left]),
    );
    updateScene(index);
    showFrame(replayFrame < 0 ? id : replayFrame);
    scenes.forEach((scene, j) => {
      const alpha =
        j === index ? 1 - 0.55 * ease((0.18 - Math.abs(t - 0.5)) / 0.18) : 0;
      scene.style.opacity = alpha;
      scene.style.visibility = alpha > 0 ? "visible" : "hidden";
      scene.style.translate =
        "0 " + (j === left ? -14 * (1 - alpha) : 14 * (1 - alpha)) + "px";
    });
    trigger.hidden = index > 2 || id !== frames[index];
    indicators.forEach((layer, j) => {
      const distance = Math.abs(id - frames[j + 1]);
      const visible =
        distance <= 3 && (replayFrame < 0 || index !== 3 || replayFrame >= 89);
      layer.hidden = !visible;
      if (visible) layer.style.opacity = 1 - distance / 4;
    });
    footer.style.setProperty("--fill", Math.min(1, (1 + left + t) / 5));
    track.value = Math.round(1000 * position);
  }
  function draw(now) {
    const delta = Math.min(75, now - previous);
    previous = now;
    position += (goal - position) * (1 - Math.exp(-delta / 48));
    if (Math.abs(goal - position) < 0.00055) position = goal;
    render();
    tick = position === goal ? 0 : requestAnimationFrame(draw);
  }
  function cancelReplay() {
    if (!replay) return;
    cancelAnimationFrame(replay);
    replay = 0;
    replayFrame = -1;
    for (const node of captions) node.classList.remove("active");
    reroute.textContent = "Replay detour";
  }
  function sync(jump = false) {
    if (!motion) return;
    cancelReplay();
    goal = clamp(scrollY / travel);
    if (goal > 0 && !jump) engage();
    if (jump) {
      position = goal;
      render();
    } else if (!tick) {
      previous = performance.now();
      tick = requestAnimationFrame(draw);
    }
  }
  function resize() {
    travel = Math.max(1, find("main").offsetHeight - innerHeight);
    sync(true);
  }
  function navigate(hash, animate = false, keyboard = false) {
    const i = ids.get(hash) ?? 0;
    if (!motion) {
      const dest =
        hash === "#top"
          ? find("header")
          : hash === "#contact"
            ? find("#contact")
            : scenes[i];
      dest.scrollIntoView({ block: "start" });
    } else {
      current = -1;
      window.scrollTo({
        top: landings[i] * travel,
        behavior: animate && !keyboard ? "smooth" : "instant",
      });
      if (!animate || keyboard) sync(true);
    }
    if (keyboard)
      (i === 0 ? find("#logo") : scenes[i].querySelector("a")).focus({
        preventScroll: true,
      });
  }
  function go(hash, animate, keyboard = false) {
    if (location.hash !== hash) history.pushState(null, "", hash);
    navigate(hash, animate, keyboard);
  }
  function layout() {
    const old = motion ? current : -1;
    cancelReplay();
    cancelAnimationFrame(tick);
    tick = 0;
    const connection = navigator.connection;
    motion =
      !reduce.matches &&
      !connection?.saveData &&
      !["slow-2g", "2g"].includes(connection?.effectiveType);
    document.body.classList.toggle("motion", motion);
    document.body.classList.toggle("static", !motion);
    current = -1;
    if (motion) {
      windowIndex = -1;
      resize();
      if (ids.has(location.hash)) navigate(location.hash);
    } else {
      model.src = "/frames/0.webp";
      displayed = 0;
      art.setAttribute("aria-label", descriptions[0]);
      trigger.hidden = true;
      scenes.forEach((scene) => {
        scene.removeAttribute("style");
        scene.inert = false;
      });
      for (const link of menu) link.removeAttribute("aria-current");
      if (old > 0) navigate(anchors[old]);
      else if (ids.has(location.hash)) navigate(location.hash);
    }
  }
  for (const a of all('a[href^="#"]')) {
    a.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      go(a.hash, a.classList.contains("jump"), event.detail === 0);
    });
  }
  track.addEventListener("input", () => {
    window.scrollTo({
      top: (travel * Number(track.value)) / 1000,
      behavior: "instant",
    });
    sync(true);
  });
  more.onclick = () => go(anchors[(current + 1) % 5], true);
  window.addEventListener("scroll", () => sync(), { passive: true });
  window.addEventListener("resize", resize);
  window.addEventListener("hashchange", () => navigate(location.hash));
  reduce.addEventListener("change", layout);
  layout();

  // Each replay uses the original render sequence. Native scroll always takes over.
  function play() {
    if (!motion) return;
    engage();
    if (current === 0) {
      go("#work", true);
      return;
    }
    if (current < 1 || current > 3) return;
    cancelReplay();
    const scene = current;
    const first = [0, 35, 59, 84][scene],
      last = frames[scene];
    const duration = [0, 1320, 1610, 1810][scene];
    const legend = indicators[scene - 1].querySelectorAll("span");
    let zero;
    function animate(time) {
      zero ??= time;
      const t = clamp((time - zero) / duration);
      replayFrame = Math.round(first + t * (last - first));
      legend.forEach((el, k) =>
        el.classList.toggle(
          "active",
          scene === 3 ? t > 0.48 : k === Math.floor(3 * t),
        ),
      );
      if (scene === 3)
        reroute.textContent =
          t < 0.43 ? "On route" : t < 0.7 ? "Road closed" : "Rerouted";
      if (t === 1) cancelReplay();
      else replay = requestAnimationFrame(animate);
      render();
    }
    replay = requestAnimationFrame(animate);
  }
  trigger.onclick = play;
  reroute.onclick = play;
  const copy = find("#copy");
  let reset;
  copy.onclick = async () => {
    const email = find('a[href^="mailto"]').href.slice(7);
    try {
      await navigator.clipboard.writeText(email);
      copy.textContent = "Copied";
      clearTimeout(reset);
      reset = setTimeout(() => (copy.textContent = "Copy email"), 2200);
    } catch {
      copy.textContent = email;
      const selection = getSelection(),
        range = document.createRange();
      range.selectNodeContents(copy);
      selection.removeAllRanges();
      selection.addRange(range);
    }
  };
})();
