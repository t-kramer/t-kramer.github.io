// Thermal occupants: pixel people in the page margins who respond to a drifting temperature field.
// Each occupant has a personal neutral temperature, puts on a jacket when they feel cool, takes it
// off when they feel warm, and now and then reports their ASHRAE thermal sensation vote.
(() => {
  const page = document.querySelector(".about-page");
  const canvas = document.querySelector(".occupants-canvas");
  const toggle = document.querySelector(".occupants-toggle");
  if (!page || !canvas || !toggle) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const STORAGE_KEY = "thermal-occupants";
  const SCALE = 3; // screen pixels per sprite pixel
  const CELL = 40; // matches the background grid in _custom.scss
  const motion = matchMedia("(prefers-reduced-motion: reduce)");

  // ASHRAE 7-point thermal sensation scale
  const VOTES = { "-3": "cold", "-2": "cool", "-1": "sl. cool", 0: "neutral", 1: "sl. warm", 2: "warm", 3: "hot" };

  const looks = [
    { skin: "#e8b48f", hair: "#5a3824", shirt: "#d9a747", pants: "#3b4a5a", jacket: "#1a3a6e", style: "short" },
    { skin: "#c68b63", hair: "#22252a", shirt: "#e7e2d6", pants: "#4b3f35", jacket: "#8a5a3c", style: "long" },
    { skin: "#f0c9a8", hair: "#c58b3c", shirt: "#6f9fd0", pants: "#2f3a2f", jacket: "#2f5638", style: "cap", cap: "#a8452c" },
    { skin: "#8d5a3f", hair: "#1c1c1c", shirt: "#b55a3c", pants: "#2d3440", jacket: "#5b6b7c", style: "short" },
    { skin: "#d9a07a", hair: "#7a4a2a", shirt: "#7a9a6a", pants: "#3a3a46", jacket: "#7a2e2e", style: "long" },
    { skin: "#b97c58", hair: "#3a2a20", shirt: "#e0c070", pants: "#2c3e50", jacket: "#3b5b7a", style: "cap", cap: "#2f5638" },
  ];

  // Sprites are 8 x 13 maps, facing right. H hair, C cap, S skin, E eye, T shirt, J jacket, P pants, B shoes.
  const HEADS = {
    short: ["..HHHH..", ".HHHHHH.", ".HSSSSH.", ".SSSSES.", "..SSSS.."],
    long: ["..HHHH..", ".HHHHHH.", ".HSSSSH.", "HHSSSES.", "HH.SSS.."],
    cap: ["..CCCC..", ".CCCCCCC", ".HSSSSH.", ".SSSSES.", "..SSSS.."],
  };
  const BODY = {
    plain: [".TTTTTT.", "STTTTTTS", "STTTTTTS", ".TTTTTT."],
    jacket: [".JJTTJJ.", "JJJTTJJJ", "JJJTTJJJ", "SJJJJJJS"],
    armsUp: ["STTTTTTS", ".TTTTTT.", ".TTTTTT.", ".TTTTTT."],
    fanning: [".TTTTTTS", "STTTTTT.", "STTTTTT.", ".TTTTTT."],
  };
  const LEGS = {
    stand: [".PPPPPP.", ".PP..PP.", ".PP..PP.", ".BB..BB."],
    stepA: [".PPPPPP.", ".PP..PP.", "PP....PP", "BB....BB"],
    stepB: [".PPPPPP.", "..PPPP..", "..PPPP..", "..BBBB.."],
  };

  let occupants = [];
  let zones = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;
  let clock = 0;
  let enabled = localStorage.getItem(STORAGE_KEY) !== "off";

  const rand = (min, max) => min + Math.random() * (max - min);
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";

  // Air temperature (degC) at a viewport point; defined in document space, so scrolling moves through it.
  function temperature(x, y) {
    const docY = y + window.scrollY;
    return (
      22.5 +
      3.5 * Math.sin((docY / 700) * 2 * Math.PI + clock * 0.05) +
      2 * Math.sin((x / Math.max(width, 1)) * 2 * Math.PI - clock * 0.03) +
      1 * Math.sin(clock * 0.02)
    );
  }

  function layout() {
    const dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;

    const content = page.getBoundingClientRect();
    const navbar = document.querySelector("#navbar");
    const top = (navbar ? navbar.getBoundingClientRect().bottom : 0) + 70;
    const bottom = height - 20;
    zones = [
      { left: 16, right: content.left - 24, top, bottom },
      { left: content.right + 24, right: width - 16, top, bottom },
    ].filter((zone) => zone.right - zone.left >= 56 && zone.bottom - zone.top >= 160);

    const wanted = [];
    zones.forEach((zone, zoneIndex) => {
      const count = Math.min(3, Math.floor((zone.bottom - zone.top) / 220));
      for (let i = 0; i < count; i += 1) wanted.push(zoneIndex);
    });

    // Keep existing occupants where possible so a resize does not reset everyone.
    occupants = wanted.map((zoneIndex, i) => {
      const zone = zones[zoneIndex];
      const existing = occupants[i] || createOccupant(i);
      existing.zone = zoneIndex;
      existing.x = clamp(existing.x ?? rand(zone.left + 12, zone.right - 12), zone.left + 12, zone.right - 12);
      existing.y = clamp(existing.y ?? rand(zone.top, zone.bottom), zone.top, zone.bottom);
      existing.target = null;
      return existing;
    });
    occupants.forEach((occupant) => {
      if (occupant.jacket === null) occupant.jacket = sensation(occupant) < 0;
    });
  }

  function createOccupant(index) {
    return {
      look: looks[index % looks.length],
      neutral: rand(20.5, 24.5), // personal neutral temperature
      speed: rand(16, 30),
      jacket: null,
      facing: Math.random() < 0.5 ? 1 : -1,
      target: null,
      pauseUntil: rand(0, 2),
      changingUntil: 0,
      stride: 0,
      bubble: null,
      nextChatter: rand(4, 14),
    };
  }

  function sensation(occupant) {
    return (temperature(occupant.x, occupant.y) - occupant.neutral) / 2.2;
  }

  function say(occupant, vote) {
    const rounded = clamp(Math.round(vote), -3, 3);
    const sign = rounded > 0 ? "+" : rounded < 0 ? "−" : "";
    occupant.bubble = { text: `${sign}${Math.abs(rounded)} ${VOTES[rounded]}`, until: clock + 2.6 };
  }

  function chooseTarget(occupant) {
    const zone = zones[occupant.zone];
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const candidate = { x: rand(zone.left + 12, zone.right - 12), y: rand(zone.top, zone.bottom) };
      const crowded = occupants.some(
        (other) => other !== occupant && other.zone === occupant.zone && Math.hypot(other.x - candidate.x, other.y - candidate.y) < 60
      );
      if (!crowded) return candidate;
    }
    return null;
  }

  function update(occupant, dt) {
    const vote = sensation(occupant);

    // Clothing adjustment with hysteresis, so nobody flips back and forth at the threshold.
    if (clock >= occupant.changingUntil && occupant.changing !== undefined) {
      occupant.jacket = occupant.changing;
      occupant.changing = undefined;
    }
    if (occupant.changing === undefined) {
      if (!occupant.jacket && vote <= -0.8) {
        occupant.changing = true;
        occupant.changingUntil = clock + 0.7;
        say(occupant, vote);
      } else if (occupant.jacket && vote >= 0.8) {
        occupant.changing = false;
        occupant.changingUntil = clock + 0.7;
        say(occupant, vote);
      }
    }

    if (clock >= occupant.nextChatter) {
      if (!occupant.bubble && Math.random() < 0.35) say(occupant, vote);
      occupant.nextChatter = clock + rand(8, 20);
    }
    if (occupant.bubble && clock >= occupant.bubble.until) occupant.bubble = null;

    // Wander: walk to a target, pause, pick another. Standing still while changing clothes.
    occupant.walking = false;
    if (occupant.changing !== undefined || clock < occupant.pauseUntil) return;
    if (!occupant.target) occupant.target = chooseTarget(occupant);
    if (!occupant.target) {
      occupant.pauseUntil = clock + rand(1, 3);
      return;
    }
    const dx = occupant.target.x - occupant.x;
    const dy = occupant.target.y - occupant.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 1) {
      occupant.target = null;
      occupant.pauseUntil = clock + rand(1.5, 5);
      return;
    }
    const step = Math.min(distance, occupant.speed * dt);
    occupant.x += (dx / distance) * step;
    occupant.y += (dy / distance) * step;
    if (Math.abs(dx) > 0.5) occupant.facing = dx > 0 ? 1 : -1;
    occupant.stride += step;
    occupant.walking = true;
  }

  function drawWash() {
    const dark = isDark();
    const offsetY = -(window.scrollY % CELL);
    zones.forEach((zone) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(zone.left - 16, 0, zone.right - zone.left + 32, height);
      ctx.clip();
      const firstColumn = Math.floor((zone.left - 16) / CELL);
      const lastColumn = Math.ceil((zone.right + 16) / CELL);
      for (let column = firstColumn; column <= lastColumn; column += 1) {
        for (let y = offsetY; y < height; y += CELL) {
          const x = column * CELL;
          const delta = temperature(x + CELL / 2, y + CELL / 2) - 22.5;
          const alpha = Math.min(Math.abs(delta) / 6, 1) * (dark ? 0.07 : 0.085);
          ctx.fillStyle = delta < 0 ? `rgba(43, 108, 176, ${alpha})` : `rgba(214, 120, 48, ${alpha})`;
          ctx.fillRect(x + 1, y + 1, CELL - 1, CELL - 1);
        }
      }
      ctx.restore();
    });
  }

  function spriteRows(occupant) {
    const vote = sensation(occupant);
    let body = occupant.jacket ? BODY.jacket : BODY.plain;
    if (occupant.changing !== undefined) body = BODY.armsUp;
    else if (!occupant.jacket && vote >= 1.6 && Math.floor(clock * 4) % 2 === 0) body = BODY.fanning;
    let legs = LEGS.stand;
    if (occupant.walking) legs = Math.floor(occupant.stride / 6) % 2 === 0 ? LEGS.stepA : LEGS.stepB;
    return [...HEADS[occupant.look.style], ...body, ...legs];
  }

  function drawOccupant(occupant) {
    const look = occupant.look;
    const colors = { H: look.hair, C: look.cap, S: look.skin, E: "#1c1c1a", T: look.shirt, J: look.jacket, P: look.pants, B: "#2a2a2a" };
    const rows = spriteRows(occupant);
    const spriteWidth = 8 * SCALE;
    const spriteHeight = rows.length * SCALE;
    const vote = sensation(occupant);
    const shiver = occupant.jacket && vote <= -1.6 && Math.floor(clock * 12) % 2 === 0 ? 1 : 0;
    const left = Math.round(occupant.x - spriteWidth / 2) + shiver;
    const top = Math.round(occupant.y - spriteHeight);

    ctx.fillStyle = isDark() ? "rgba(0, 0, 0, 0.25)" : "rgba(41, 43, 37, 0.12)";
    ctx.fillRect(left + SCALE, top + spriteHeight, spriteWidth - 2 * SCALE, SCALE);

    rows.forEach((row, r) => {
      for (let c = 0; c < 8; c += 1) {
        const color = colors[row[c]];
        if (!color) continue;
        const column = occupant.facing === 1 ? c : 7 - c;
        ctx.fillStyle = color;
        ctx.fillRect(left + column * SCALE, top + r * SCALE, SCALE, SCALE);
      }
    });

    // A sweat drop when too warm without a jacket.
    if (!occupant.jacket && vote >= 1.6) {
      const drip = Math.floor(clock * 3) % 3;
      ctx.fillStyle = "#6f9fd0";
      const dropX = occupant.facing === 1 ? left - SCALE : left + spriteWidth;
      ctx.fillRect(dropX, top + (2 + drip) * SCALE, SCALE, SCALE);
    }

    if (occupant.bubble) drawBubble(occupant, left + spriteWidth / 2, top - 6);
  }

  function drawBubble(occupant, anchorX, anchorY) {
    const dark = isDark();
    const zone = zones[occupant.zone];
    ctx.font = "500 10px 'JetBrains Mono', ui-monospace, monospace";
    const textWidth = Math.ceil(ctx.measureText(occupant.bubble.text).width);
    const boxWidth = textWidth + 10;
    const boxHeight = 16;
    const x = Math.round(clamp(anchorX - boxWidth / 2, zone.left - 12, zone.right + 12 - boxWidth));
    const y = Math.round(anchorY - boxHeight - 4);
    const tailX = Math.round(clamp(anchorX, x + 4, x + boxWidth - 8));

    ctx.fillStyle = dark ? "#78867c" : "#9aa69d";
    ctx.fillRect(x - 1, y - 1, boxWidth + 2, boxHeight + 2);
    ctx.fillRect(tailX - 1, y + boxHeight, 6, 3);
    ctx.fillRect(tailX, y + boxHeight + 3, 3, 2);
    ctx.fillStyle = dark ? "#31342b" : "#fffefb";
    ctx.fillRect(x, y, boxWidth, boxHeight);
    ctx.fillRect(tailX, y + boxHeight, 4, 2);
    ctx.fillStyle = dark ? "#f2e6ce" : "#292b25";
    ctx.textBaseline = "middle";
    ctx.fillText(occupant.bubble.text, x + 5, y + boxHeight / 2 + 1);
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    if (!enabled || !zones.length) return;
    drawWash();
    [...occupants].sort((a, b) => a.y - b.y).forEach(drawOccupant);
  }

  function tick() {
    // performance.now() is monotonic; clamping to [0, 0.1] s keeps long gaps (e.g. a background
    // tab) from teleporting anyone.
    const now = performance.now();
    const dt = last ? clamp((now - last) / 1000, 0, 0.1) : 0;
    last = now;
    clock += dt;
    occupants.forEach((occupant) => update(occupant, dt));
    render();
    frame = requestAnimationFrame(tick);
  }

  function animating() {
    return enabled && !motion.matches && !document.hidden && zones.length > 0;
  }

  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    toggle.hidden = zones.length === 0;
    toggle.textContent = enabled ? "occupants: on" : "occupants: off";
    toggle.setAttribute("aria-pressed", String(enabled));
    if (animating()) {
      last = 0; // the first frame sets the time base
      frame = requestAnimationFrame(tick);
    } else {
      render();
    }
  }

  toggle.addEventListener("click", () => {
    enabled = !enabled;
    localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
    sync();
  });

  // Static frames (reduced motion) still follow the temperature field while scrolling.
  window.addEventListener(
    "scroll",
    () => {
      if (!frame) render();
    },
    { passive: true }
  );
  window.addEventListener("resize", () => {
    layout();
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);

  layout();
  sync();
})();
