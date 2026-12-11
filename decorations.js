// 🎄 Christmas decorations for Dave's calendar: little cats climbing and hiding around the doors,
// plus presents and twinkling stars. Pure decoration – everything here ignores taps.
(function () {
  const CATS = {
    ginger: { fur: "#f2a65a", dark: "#b8692a", eye: "#3b4a1c", stripes: true },
    black: { fur: "#2e2c33", dark: "#141318", eye: "#e8d44d" },
    white: { fur: "#fbf8f1", dark: "#b8b0a3", eye: "#3f7fb0" },
    grey: { fur: "#a4adb6", dark: "#626b75", eye: "#d9a53a", stripes: true },
    siamese: { fur: "#f1e4cb", dark: "#6a4a36", eye: "#3f86c9", points: true },
    tabby: { fur: "#b08458", dark: "#6b4a2d", eye: "#5d7a24", stripes: true },
    calico: { fur: "#fbf6ee", dark: "#b3a596", eye: "#7a5a1e", patches: true },
  };

  let clipCount = 0;

  const PRESENTS = [
    ["#c8312f", "#f3c94f"],
    ["#2f7a4f", "#f6efe0"],
    ["#f3c94f", "#c8312f"],
    ["#3d6fb6", "#f6efe0"],
    ["#8e4fb8", "#f3c94f"],
    ["#f6efe0", "#c8312f"],
  ];

  function earsAndFace(c, cx, cy, r) {
    // Ears, eyes, nose and whiskers for a front-facing head centred on (cx, cy).
    const earFill = c.points ? c.dark : c.fur;
    const s = r / 10;
    const ear = (dir) => {
      const x = cx + dir * 6.5 * s;
      return `<path d="M${x - dir * 3.2 * s} ${cy - 4 * s} L${x + dir * 1.2 * s} ${cy - 13 * s} L${x + dir * 4.2 * s} ${cy - 2.5 * s} Z" fill="${earFill}" stroke="${c.dark}" stroke-width="${0.9 * s}" stroke-linejoin="round"/>
        <path d="M${x - dir * 1.2 * s} ${cy - 4.5 * s} L${x + dir * 1 * s} ${cy - 10 * s} L${x + dir * 2.6 * s} ${cy - 3.5 * s} Z" fill="#f2a3ad"/>`;
    };
    const eye = (dir) =>
      `<ellipse cx="${cx + dir * 3.8 * s}" cy="${cy - 0.3 * s}" rx="${1.9 * s}" ry="${2.3 * s}" fill="${c.eye}"/>
       <ellipse cx="${cx + dir * 3.8 * s}" cy="${cy - 0.1 * s}" rx="${0.7 * s}" ry="${1.8 * s}" fill="#111"/>
       <circle cx="${cx + dir * 3.8 * s + 0.6 * s}" cy="${cy - 1.2 * s}" r="${0.6 * s}" fill="#fff"/>`;
    const whiskers = (dir) =>
      `<path d="M${cx + dir * 5 * s} ${cy + 3 * s} l${dir * 6 * s} ${-1 * s} M${cx + dir * 5 * s} ${cy + 4.2 * s} l${dir * 6 * s} ${1 * s}" stroke="${c.dark}" stroke-width="${0.5 * s}" stroke-linecap="round" opacity="0.7"/>`;
    return { ears: ear(-1) + ear(1), face: eye(-1) + eye(1) + whiskers(-1) + whiskers(1) +
      `<path d="M${cx - 1.2 * s} ${cy + 2.4 * s} h${2.4 * s} l${-1.2 * s} ${1.4 * s} Z" fill="#e9808e"/>
       <path d="M${cx} ${cy + 3.8 * s} q${-1.3 * s} ${1.4 * s} ${-2.6 * s} ${0.4 * s} M${cx} ${cy + 3.8 * s} q${1.3 * s} ${1.4 * s} ${2.6 * s} ${0.4 * s}" stroke="${c.dark}" stroke-width="${0.6 * s}" fill="none" stroke-linecap="round"/>` };
  }

  function headMarkings(c, cx, cy, r) {
    const s = r / 10;
    let out = "";
    if (c.stripes) {
      out += `<path d="M${cx} ${cy - 9 * s} v${3.5 * s} M${cx - 2.6 * s} ${cy - 8.6 * s} v${3 * s} M${cx + 2.6 * s} ${cy - 8.6 * s} v${3 * s}" stroke="${c.dark}" stroke-width="${1.1 * s}" stroke-linecap="round" opacity="0.75"/>`;
    }
    if (c.patches) {
      out += `<path d="M${cx - 10 * s} ${cy - 2 * s} q${3 * s} ${-8 * s} ${8 * s} ${-7.5 * s} q${-1 * s} ${4 * s} ${-3 * s} ${6 * s} z" fill="#e08a3c"/>
        <path d="M${cx + 10 * s} ${cy - 3 * s} q${-2 * s} ${-6 * s} ${-6 * s} ${-6.4 * s} q${0 * s} ${3 * s} ${2 * s} ${5 * s} z" fill="#3a3330"/>`;
    }
    if (c.points) {
      out += `<ellipse cx="${cx}" cy="${cy + 2.5 * s}" rx="${4.6 * s}" ry="${4 * s}" fill="${c.dark}" opacity="0.55"/>`;
    }
    return out;
  }

  function head(c, cx, cy, r) {
    const f = earsAndFace(c, cx, cy, r);
    return f.ears +
      `<ellipse cx="${cx}" cy="${cy}" rx="${r * 1.12}" ry="${r}" fill="${c.fur}" stroke="${c.dark}" stroke-width="${0.09 * r}"/>` +
      headMarkings(c, cx, cy, r) + f.face;
  }

  function paw(c, x, y, rx, ry) {
    const fill = c.points ? c.dark : c.fur;
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${c.dark}" stroke-width="0.9"/>
      <path d="M${x - rx * 0.35} ${y + ry * 0.2} v${ry * 0.6} M${x + rx * 0.35} ${y + ry * 0.2} v${ry * 0.6}" stroke="${c.dark}" stroke-width="0.7" stroke-linecap="round"/>`;
  }

  function tailPath(c, d, width) {
    const tip = c.points ? c.dark : c.dark;
    return `<path d="${d}" stroke="${c.dark}" stroke-width="${width + 1.8}" fill="none" stroke-linecap="round"/>
      <path d="${d}" stroke="${c.fur}" stroke-width="${width}" fill="none" stroke-linecap="round"/>
      ${c.stripes || c.points ? `<path d="${d}" stroke="${tip}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-dasharray="3 4" opacity="0.55"/>` : ""}`;
  }

  // Poses. Each returns [viewBox, svg body].
  const POSES = {
    // Head and paws peeking over the top edge of a door.
    peek: (c) => ["0 0 40 31", head(c, 20, 16, 10) + paw(c, 10, 27, 5, 3.4) + paw(c, 30, 27, 5, 3.4)],
    // Sitting on top of a door, tail dangling over the front.
    sit: (c) => ["0 0 32 50",
      tailPath(c, "M24 34 C31 37 30 44 25 48", 3.2) +
      `<path d="M6 37 C5 25 10 19 16 19 C22 19 27 25 26 37 Z" fill="${c.fur}" stroke="${c.dark}" stroke-width="0.9"/>` +
      (c.patches ? `<path d="M7 33 C8 27 11 24 14 25 C13 30 11 33 7 33 Z" fill="#e08a3c"/>` : "") +
      `<ellipse cx="16" cy="29" rx="5" ry="6" fill="#fff" opacity="${c.fur === "#2e2c33" ? 0 : 0.35}"/>` +
      paw(c, 12, 36.5, 3.2, 2.2) + paw(c, 20, 36.5, 3.2, 2.2) + head(c, 16, 13, 8)],
    // Hanging by the front paws / climbing up, seen from the front.
    hang: (c) => ["0 0 26 56",
      tailPath(c, "M15 40 C22 44 22 50 17 54", 3) +
      `<path d="M7 7 L9 22 M19 7 L17 22" stroke="${c.dark}" stroke-width="5.4" stroke-linecap="round"/>
       <path d="M7 7 L9 22 M19 7 L17 22" stroke="${c.points ? c.dark : c.fur}" stroke-width="3.6" stroke-linecap="round"/>
       <ellipse cx="13" cy="31" rx="7.4" ry="11" fill="${c.fur}" stroke="${c.dark}" stroke-width="0.9"/>` +
      (c.stripes ? `<path d="M7 28 h4 M7 32 h4 M15 28 h4 M15 32 h4" stroke="${c.dark}" stroke-width="1" stroke-linecap="round" opacity="0.6"/>` : "") +
      (c.patches ? `<path d="M8 26 C9 23 12 23 13 26 C12 30 9 31 8 26 Z" fill="#3a3330"/><path d="M14 33 C16 31 19 32 19 35 C17 38 14 37 14 33 Z" fill="#e08a3c"/>` : "") +
      paw(c, 9, 42, 3, 2.4) + paw(c, 17, 42, 3, 2.4) + head(c, 13, 20, 7.5) +
      paw(c, 7, 4, 3.6, 2.8) + paw(c, 19, 4, 3.6, 2.8)],
    // Half a face peeking out from behind the side of a door.
    hide: (c, id = "hide-clip-" + (clipCount += 1)) => ["0 0 26 30",
      `<defs><clipPath id="${id}"><rect x="0" y="0" width="21" height="30"/></clipPath></defs>
       <g clip-path="url(#${id})">${head(c, 21, 17, 10)}</g>` + paw(c, 21, 25, 4, 3)],
    // Just a tail sticking out from under a door.
    tail: (c) => ["0 0 18 32", tailPath(c, "M4 0 C3 10 14 12 13 20 C12 26 6 26 7 22", 4.2)],
    // Curled up asleep.
    sleep: (c) => ["0 0 48 28",
      `<ellipse cx="26" cy="17" rx="19" ry="9.5" fill="${c.fur}" stroke="${c.dark}" stroke-width="0.9"/>` +
      (c.stripes ? `<path d="M22 9 v5 M27 8.5 v5 M32 9 v5 M37 10 v4" stroke="${c.dark}" stroke-width="1.2" stroke-linecap="round" opacity="0.6"/>` : "") +
      (c.patches ? `<path d="M28 8 C33 7 38 9 40 13 C35 15 30 13 28 8 Z" fill="#e08a3c"/>` : "") +
      tailPath(c, "M44 19 C42 26 20 27 13 24", 3.2) +
      sleepyHead(c)],
  };

  function sleepyHead(c) {
    const cx = 12, cy = 16, r = 8;
    const f = earsAndFace(c, cx, cy, r);
    return f.ears +
      `<ellipse cx="${cx}" cy="${cy}" rx="${r * 1.12}" ry="${r}" fill="${c.fur}" stroke="${c.dark}" stroke-width="0.8"/>` +
      headMarkings(c, cx, cy, r) +
      `<path d="M7.5 15.5 q2 1.6 4 0 M12.5 15.5 q2 1.6 4 0" stroke="${c.fur === "#2e2c33" ? "#e8d44d" : "#2a2a2a"}" stroke-width="0.9" fill="none" stroke-linecap="round"/>
       <path d="M10.8 18.2 h2.4 l-1.2 1.3 Z" fill="#e9808e"/>`;
  }

  function present([box, ribbon]) {
    return ["0 0 24 24",
      `<rect x="2.5" y="10" width="19" height="13" rx="1.5" fill="${box}" stroke="rgb(0 0 0 / 25%)" stroke-width="0.8"/>
       <rect x="1.5" y="7" width="21" height="4.5" rx="1.2" fill="${box}" stroke="rgb(0 0 0 / 25%)" stroke-width="0.8"/>
       <rect x="10.5" y="7" width="3" height="16" fill="${ribbon}"/>
       <path d="M12 7 C8 1 3 3 6 6.5 C7.5 8 10 7.5 12 7 C14 7.5 16.5 8 18 6.5 C21 3 16 1 12 7 Z" fill="${ribbon}" stroke="rgb(0 0 0 / 20%)" stroke-width="0.6"/>`];
  }

  const STAR = ["0 0 24 24",
    `<path d="M12 1.5 L14.9 8.6 L22.5 9.2 L16.7 14.1 L18.5 21.6 L12 17.6 L5.5 21.6 L7.3 14.1 L1.5 9.2 L9.1 8.6 Z" fill="#f6cf52" stroke="#c99a2e" stroke-width="1" stroke-linejoin="round"/>`];

  function svg([viewBox, body], className, mirror) {
    const wrap = document.createElement("span");
    wrap.className = "deco " + className + (mirror ? " is-mirrored" : "");
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML = `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
    return wrap;
  }

  const cat = (pose, colour, spot, mirror) => svg(POSES[pose](CATS[colour]), "deco-cat deco-" + pose + " at-" + spot, mirror);
  const gift = (n, spot) => svg(present(PRESENTS[n % PRESENTS.length]), "deco-present at-" + spot);
  const star = (spot, delay) => {
    const node = svg(STAR, "deco-star at-" + spot);
    node.style.animationDelay = delay + "s";
    return node;
  };

  // What decorates each door.
  const PLAN = {
    1: () => [cat("peek", "ginger", "top"), star("corner-tl", 0)],
    2: () => [gift(0, "bottom-right")],
    3: () => [cat("hang", "black", "top-right"), star("corner-tl", 1.1)],
    4: () => [cat("sit", "grey", "top-left"), gift(1, "bottom-left")],
    5: () => [star("corner-tr", 0.4), cat("tail", "tabby", "bottom")],
    6: () => [cat("hide", "white", "left"), gift(2, "bottom-right")],
    7: () => [cat("peek", "siamese", "top"), star("corner-tl", 1.7)],
    8: () => [cat("hang", "calico", "right"), gift(3, "bottom-left")],
    9: () => [cat("sit", "ginger", "top-right"), star("corner-tl", 0.8)],
    10: () => [gift(4, "bottom-right"), cat("tail", "black", "bottom")],
    11: () => [cat("peek", "grey", "top"), star("corner-tr", 2.2)],
    12: () => [cat("hide", "tabby", "right", true), gift(5, "bottom-left")],
    13: () => [cat("hang", "white", "top-left", true), star("corner-tr", 1.3)],
    14: () => [cat("sit", "calico", "top-right"), gift(0, "bottom-left")],
    15: () => [star("corner-tl", 0.2), cat("tail", "ginger", "bottom")],
    16: () => [cat("peek", "black", "top"), gift(1, "bottom-right")],
    17: () => [cat("hang", "tabby", "left", true), star("corner-tr", 1.9)],
    18: () => [cat("sit", "siamese", "top-left"), gift(2, "bottom-right")],
    19: () => [cat("hide", "grey", "left"), star("corner-tr", 0.6)],
    20: () => [cat("peek", "calico", "top"), gift(3, "bottom-left")],
    21: () => [star("corner-tl", 1.5), cat("tail", "white", "bottom")],
    22: () => [cat("hang", "ginger", "top-right"), gift(4, "bottom-left")],
    23: () => [cat("peek", "tabby", "top"), star("corner-tr", 0.9)],
    24: () => [cat("sit", "black", "top"), gift(5, "bottom-left"), gift(0, "bottom-right"), star("corner-tr", 1.2)],
  };

  // A little silver Toyota Estima with a Christmas tree strapped to the roof.
  const VAN = ["0 0 130 62",
    `<defs>
       <linearGradient id="van-body" x1="0" y1="0" x2="0" y2="1">
         <stop offset="0" stop-color="#f4f6f8"/><stop offset="0.55" stop-color="#c3c9d0"/><stop offset="1" stop-color="#8f969f"/>
       </linearGradient>
       <linearGradient id="van-glass" x1="0" y1="0" x2="1" y2="1">
         <stop offset="0" stop-color="#55657a"/><stop offset="0.5" stop-color="#2f3a48"/><stop offset="1" stop-color="#46576b"/>
       </linearGradient>
     </defs>
     <ellipse cx="66" cy="58" rx="58" ry="3" fill="rgb(0 0 0 / 15%)"/>
     <path d="M41 9 L80 6.4 L41 2.2 Z" fill="#3f7a42"/>
     <path d="M41 9 L48 6.9 L55 8.6 L62 7.1 L69 7.9 L80 6.4 L69 5.2 L62 4.2 L55 4.6 L48 3.1 L41 2.2 Z" fill="#4f8a4a" stroke="#2f5f34" stroke-width="0.6"/>
     <rect x="36" y="4.6" width="6" height="2.4" rx="0.8" fill="#7a5233"/>
     <path d="M52 2.5 V10 M68 4 V9.5" stroke="#c8312f" stroke-width="1.3"/>
     <path d="M10 46 L8 30 C8 18 14 12 28 10 L70 8.5 C92 8.5 108 16 118 30 C124 36 126 40 125 45 C125 48 122 50 118 50 L14 50 C11 50 10 48 10 46 Z"
       fill="url(#van-body)" stroke="#6b727b" stroke-width="1"/>
     <path d="M14 29 C14 21 19 16.5 30 15.5 L68 13.5 C86 13.5 99 19.5 108 29 L110 31.5 L14 32 Z" fill="url(#van-glass)"/>
     <path d="M22 18 L30 16.5 L26 30 L19 30 Z M74 15 L84 15.5 L78 30 L70 30 Z" fill="rgb(255 255 255 / 18%)"/>
     <path d="M36 15 V32 M60 14 V32 M86 16 V32" stroke="#d5dadf" stroke-width="2.6"/>
     <path d="M12 38.5 H123" stroke="#9aa1aa" stroke-width="0.8"/>
     <path d="M60 32.5 V48 M86 32.5 V48" stroke="#8a919a" stroke-width="0.8"/>
     <path d="M66 38 h5" stroke="#6b727b" stroke-width="1.2" stroke-linecap="round"/>
     <path d="M103 29 l5 -1 l1 3 l-5 1 z" fill="#b5bcc4" stroke="#6b727b" stroke-width="0.6"/>
     <ellipse cx="119.5" cy="37.5" rx="4" ry="2.1" fill="#fff6c8" stroke="#a8aeb5" stroke-width="0.5"/>
     <rect x="8.6" y="31" width="3" height="7.5" rx="1" fill="#d6403a"/>
     <path d="M11 47 Q11 50 15 50 H118 Q123 50 124.5 46" stroke="#7d848d" stroke-width="2.2" fill="none"/>
     <path d="M18 50 A12 12 0 0 1 42 50 M88 50 A12 12 0 0 1 112 50" fill="#4b5058"/>
     <g fill="#2a2c30"><circle cx="30" cy="50" r="9"/><circle cx="100" cy="50" r="9"/></g>
     <g fill="#cfd4da" stroke="#8f969f" stroke-width="0.8"><circle cx="30" cy="50" r="5"/><circle cx="100" cy="50" r="5"/></g>
     <g fill="#8f969f"><circle cx="30" cy="50" r="1.6"/><circle cx="100" cy="50" r="1.6"/></g>`];

  // A palm frond: a curved stem with leaflets on both sides.
  function frond(x0, y0, cx, cy, x1, y1, leaf, colour) {
    const at = (t) => [
      (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1,
      (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1,
    ];
    let leaves = "";
    for (let t = 0.1; t < 0.99; t += 0.04) {
      const [px, py] = at(t);
      const [qx, qy] = at(t + 0.01);
      const len = Math.hypot(qx - px, qy - py) || 1;
      const dx = (qx - px) / len;
      const dy = (qy - py) / len;
      const size = leaf * Math.sin(Math.PI * Math.min(t + 0.08, 1)) ** 0.7;
      for (const side of [1, -1]) {
        const ex = px + (-dy * side + dx * 0.55) * size;
        const ey = py + (dx * side + dy * 0.55) * size + size * 0.35;
        const mx = px + (-dy * side) * size * 0.55;
        const my = py + (dx * side) * size * 0.55 - size * 0.08;
        leaves += `<path d="M${px.toFixed(1)} ${py.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}"/>`;
      }
    }
    return `<g stroke="${colour}" stroke-width="3.2" stroke-linecap="round" fill="none">${leaves}</g>
      <path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" stroke="#5d6b2e" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  }

  const PALMS =
    frond(205, -5, 120, 0, 18, 62, 26, "#3f7a42") +
    frond(205, -5, 140, 40, 60, 150, 26, "#4f8a4a") +
    frond(205, -5, 175, 70, 150, 190, 24, "#5f9a52") +
    frond(205, -5, 130, -25, 40, 8, 22, "#5f9a52");

  // Rolling Aotearoa ranges with a Taranaki-style cone.
  const MOUNTAINS =
    `<path d="M0 160 V92 L28 80 L52 88 L84 54 L108 72 L138 46 L164 66 L188 58 L218 28 L248 60 L278 48 L308 70 L338 44 L368 66 L400 56 V160 Z" fill="#cfe0e6"/>
     <path d="M232 160 L294 58 Q302 47 310 58 L372 160 Z" fill="#b5ccd6"/>
     <path d="M0 160 V108 L40 92 L76 104 L118 80 L160 100 L200 86 L236 104 L276 92 L320 108 L360 94 L400 104 V160 Z" fill="#a9c6b8"/>
     <path d="M0 160 V124 Q60 106 120 122 T240 120 T400 118 V160 Z" fill="#bcd6a4"/>
     <path d="M0 160 V140 Q80 126 170 140 T400 136 V160 Z" fill="#a3c78c"/>`;

  function scene() {
    const layer = document.createElement("div");
    layer.className = "deco-scene";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML =
      `<svg class="scene-mountains" viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice">${MOUNTAINS}</svg>` +
      `<svg class="scene-palms is-right" viewBox="0 0 200 200">${PALMS}</svg>` +
      `<svg class="scene-palms is-left" viewBox="0 0 200 200">${PALMS}</svg>`;
    return layer;
  }

  // A snug row of presents, sleeping cats and the van under the doors.
  function floor() {
    const row = document.createElement("div");
    row.className = "deco-floor";
    row.setAttribute("aria-hidden", "true");
    row.append(
      gift(1, "floor"), gift(0, "floor big"), svg(POSES.sleep(CATS.ginger), "deco-cat deco-sleep"),
      svg(VAN, "deco-van"),
      gift(2, "floor big"), svg(POSES.sleep(CATS.grey), "deco-cat deco-sleep", true), gift(4, "floor"),
    );
    return row;
  }

  // ---------- Main page: a Kiwi summer Christmas ----------
  // Festive outfits. Each is drawn around (x, y) = the middle of where it sits.
  const outfit = {
    santaHat: (x, y, size, tilt = 0) =>
      `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${size / 20})">
        <path d="M-9 0 C-7 -10 -2 -18 6 -20 C10 -21 13.5 -17 14 -11 C11 -14 8 -13.5 6.5 -10.5 C5 -7 6.5 -3 8.5 0 Z" fill="#d6342c" stroke="#a52520" stroke-width="0.8"/>
        <rect x="-11" y="-3" width="21.5" height="5.5" rx="2.7" fill="#fff" stroke="#d9d4cc" stroke-width="0.6"/>
        <circle cx="14" cy="-11" r="3.2" fill="#fff" stroke="#d9d4cc" stroke-width="0.6"/>
      </g>`,
    elfHat: (x, y, size, tilt = 0) =>
      `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${size / 20})">
        <path d="M-9 0 C-6 -9 -1 -17 6 -23 C9 -25 12 -23 11 -20 C8 -21 6 -17 6 -12 C6 -7 8 -3 9 0 Z" fill="#2f8f4e" stroke="#1f6a38" stroke-width="0.8"/>
        <path d="M-10 0 L-7 -3 L-4 0 L-1 -3 L2 0 L5 -3 L8 0 L10 -2 L10 2 L-10 2 Z" fill="#d6342c"/>
        <circle cx="11" cy="-20" r="2.6" fill="#f3c94f" stroke="#b8892a" stroke-width="0.6"/>
      </g>`,
    antlers: (x, y, size) =>
      `<g transform="translate(${x} ${y}) scale(${size / 20})" stroke="#8a5a32" stroke-width="2.4" stroke-linecap="round" fill="none">
        <path d="M-4 0 C-6 -7 -9 -11 -13 -17 M-8 -8 L-15 -9 M-11 -13 L-11 -20"/>
        <path d="M4 0 C6 -7 9 -11 13 -17 M8 -8 L15 -9 M11 -13 L11 -20"/>
      </g>`,
    sunglasses: (x, y, size) =>
      `<g transform="translate(${x} ${y}) scale(${size / 20})">
        <path d="M-1.5 -0.5 Q0 -1.8 1.5 -0.5" stroke="#1d1d22" stroke-width="1.2" fill="none"/>
        <rect x="-10" y="-3" width="8.5" height="6" rx="2.6" fill="#1d1d22"/>
        <rect x="1.5" y="-3" width="8.5" height="6" rx="2.6" fill="#1d1d22"/>
        <path d="M-8.5 -1.5 l2.5 0 M3 -1.5 l2.5 0" stroke="#fff" stroke-width="0.9" stroke-linecap="round" opacity="0.7"/>
      </g>`,
    tinsel: (d) =>
      `<path d="${d}" stroke="#f3c94f" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-dasharray="1.2 1.4"/>
       <path d="${d}" stroke="#ffe9a0" stroke-width="1.4" fill="none" stroke-linecap="round"/>`,
  };

  function woolly(points, fill, stroke) {
    return points.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="0.9"/>`).join("") +
      points.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 1}" fill="${fill}"/>`).join("");
  }

  const ANIMALS = {
    // Friesian cow with a Santa hat and a jingle bell
    cow: ["0 0 100 84",
      `<path d="M14 33 C6 40 9 50 6 58" stroke="#3a3532" stroke-width="2" fill="none" stroke-linecap="round"/>
       <ellipse cx="6" cy="60" rx="2.6" ry="4" fill="#3a3532"/>
       ${[20, 31, 60, 70].map((x) => `<rect x="${x}" y="50" width="7.5" height="24" rx="3" fill="#fff" stroke="#6b6560" stroke-width="1"/><rect x="${x}" y="70" width="7.5" height="5" rx="1.5" fill="#3a3532"/>`).join("")}
       <rect x="12" y="25" width="66" height="33" rx="15" fill="#fff" stroke="#6b6560" stroke-width="1.2"/>
       <path d="M24 26 C30 24 38 28 36 36 C34 44 24 42 20 37 C17 32 19 27 24 26 Z M50 40 C56 36 66 40 64 48 C62 55 52 56 48 51 C45 47 46 42 50 40 Z M60 26 C64 26 68 28 67 32 C65 35 59 34 58 30 Z" fill="#2e2c33"/>
       <ellipse cx="42" cy="58.5" rx="6" ry="3" fill="#f2b6b0"/>
       <ellipse cx="72" cy="21" rx="6.5" ry="3.2" fill="#2e2c33" transform="rotate(-25 72 21)"/>
       <path d="M76 16 q-2 -6 2 -8" stroke="#e9dcc0" stroke-width="2.4" fill="none" stroke-linecap="round"/>
       <ellipse cx="83" cy="30" rx="12" ry="13.5" fill="#fff" stroke="#6b6560" stroke-width="1.2"/>
       <path d="M76 20 C80 17 86 19 86 25 C86 30 80 31 77 28 Z" fill="#2e2c33"/>
       <circle cx="84" cy="26.5" r="2.1" fill="#1d1d22"/><circle cx="84.7" cy="25.8" r="0.7" fill="#fff"/>
       <ellipse cx="88" cy="40" rx="10.5" ry="7.5" fill="#f2b6b0" stroke="#c98a85" stroke-width="1"/>
       <ellipse cx="85" cy="40" rx="1.4" ry="2" fill="#a8605b"/><ellipse cx="92" cy="40" rx="1.4" ry="2" fill="#a8605b"/>
       <path d="M86 45 q2.5 2 5 0" stroke="#a8605b" stroke-width="1" fill="none" stroke-linecap="round"/>
       <path d="M70 37 Q74 46 81 45" stroke="#d6342c" stroke-width="3.2" fill="none" stroke-linecap="round"/>
       <path d="M72.5 45 h7 l-1 5 q-2.5 1.6 -5 0 Z" fill="#f3c94f" stroke="#b8892a" stroke-width="0.8"/>
       <circle cx="76" cy="51" r="1.1" fill="#b8892a"/>
       ${outfit.santaHat(84, 19, 24, 12)}`],

    // Sheep dressed as Rudolph: antlers and a shiny red nose
    sheep: ["0 0 92 80",
      `${[22, 32, 52, 62].map((x) => `<rect x="${x}" y="48" width="6" height="25" rx="2.5" fill="#3a3532"/>`).join("")}
       ${woolly([[20, 36, 11], [31, 28, 12], [45, 26, 12], [58, 30, 11], [62, 42, 10], [50, 48, 11], [36, 49, 11], [22, 47, 10], [40, 37, 13]], "#fbf8f0", "#d8d0c0")}
       <ellipse cx="72" cy="40" rx="9" ry="11.5" fill="#3a3532" transform="rotate(18 72 40)"/>
       <ellipse cx="63" cy="33" rx="6" ry="2.6" fill="#3a3532" transform="rotate(-20 63 33)"/>
       ${woolly([[68, 28, 5], [74, 27, 4.5]], "#fbf8f0", "#d8d0c0")}
       <circle cx="74" cy="36" r="2.4" fill="#fff"/><circle cx="74.6" cy="36.3" r="1.3" fill="#1d1d22"/>
       <circle cx="77.5" cy="49" r="4.2" fill="#e8302a"/><circle cx="77.5" cy="49" r="6.5" fill="#e8302a" opacity="0.25"/>
       <circle cx="76.3" cy="47.8" r="1.2" fill="#fff" opacity="0.8"/>
       ${outfit.antlers(71, 25, 22)}`],

    // Lamb with a tinsel boa and a wonky Santa hat
    lamb: ["0 0 74 70",
      `${[20, 28, 44, 51].map((x) => `<rect x="${x}" y="44" width="5" height="21" rx="2.2" fill="#4a423c"/>`).join("")}
       ${woolly([[18, 34, 9], [27, 27, 10], [39, 26, 10], [48, 32, 9], [44, 43, 9], [31, 44, 10], [20, 42, 8], [34, 35, 11]], "#fffdf8", "#e0d7c8")}
       <ellipse cx="57" cy="33" rx="8.5" ry="9.5" fill="#f3e7d9" stroke="#cdbba5" stroke-width="1" transform="rotate(15 57 33)"/>
       <ellipse cx="49" cy="28" rx="5.5" ry="2.4" fill="#f3e7d9" stroke="#cdbba5" stroke-width="0.8" transform="rotate(-25 49 28)"/>
       <circle cx="59" cy="31" r="1.9" fill="#1d1d22"/><circle cx="59.6" cy="30.4" r="0.6" fill="#fff"/>
       <ellipse cx="62" cy="38.5" rx="2.2" ry="1.4" fill="#e9a3a8"/>
       ${outfit.tinsel("M44 40 Q52 46 60 41 M50 44 Q48 52 52 58")}
       ${outfit.santaHat(56, 24, 17, -28)}`],

    // Kiwi in an elf hat and a striped scarf
    kiwi: ["0 0 82 66",
      `<path d="M29 50 L27 61 M27 61 l-4 2 M27 61 l3 2.5 M41 50 L43 61 M43 61 l-3 2.5 M43 61 l4 2" stroke="#c9a86a" stroke-width="2.6" stroke-linecap="round" fill="none"/>
       <ellipse cx="34" cy="35" rx="25" ry="19" fill="#8a6440"/>
       <path d="M16 30 l4 3 M22 24 l4 3 M30 21 l4 3 M18 40 l4 3 M26 34 l4 3 M34 28 l4 3 M42 25 l4 3 M30 44 l4 3 M38 38 l4 3 M46 33 l4 3 M24 47 l3 2" stroke="#6a4a2e" stroke-width="1.4" stroke-linecap="round"/>
       <circle cx="56" cy="25" r="10" fill="#8a6440"/>
       <path d="M63 28 C70 34 75 43 79 54" stroke="#e3d0a8" stroke-width="2.8" fill="none" stroke-linecap="round"/>
       <circle cx="59.5" cy="22.5" r="1.5" fill="#1d1d22"/>
       <path d="M47 27 Q53 34 61 31" stroke="#d6342c" stroke-width="4.5" fill="none" stroke-linecap="round"/>
       <path d="M47 27 Q53 34 61 31" stroke="#fff" stroke-width="4.5" fill="none" stroke-dasharray="2.5 3"/>
       <path d="M50 31 L47 42" stroke="#d6342c" stroke-width="4" stroke-linecap="round"/>
       <path d="M50 31 L47 42" stroke="#fff" stroke-width="4" stroke-dasharray="2 3"/>
       ${outfit.elfHat(55, 17, 19, -8)}`],

    // Little blue penguin (kororā) in sunglasses, with a Santa hat and an ice cream
    penguin: ["0 0 60 80",
      `<ellipse cx="21" cy="75" rx="5" ry="2.4" fill="#e9a7a0"/><ellipse cx="33" cy="75" rx="5" ry="2.4" fill="#e9a7a0"/>
       <ellipse cx="9" cy="47" rx="4" ry="12" fill="#3f6283" transform="rotate(22 9 47)"/>
       <ellipse cx="27" cy="46" rx="17" ry="27" fill="#4f7396"/>
       <ellipse cx="27" cy="51" rx="11.5" ry="21" fill="#fbfaf6"/>
       <path d="M24 32 l3 4.5 l3 -4.5 Z" fill="#2e2c33"/>
       <ellipse cx="44" cy="44" rx="4" ry="12" fill="#3f6283" transform="rotate(-48 44 44)"/>
       <path d="M55.5 41 l-4.5 11 l-4.5 -11 Z" fill="#e6b073" stroke="#c48a4f" stroke-width="0.6"/>
       <path d="M47.5 44 l7 0 M48.5 47 l5 0" stroke="#c48a4f" stroke-width="0.5"/>
       <circle cx="51" cy="37.5" r="5" fill="#f2a3bd" stroke="#d97f9f" stroke-width="0.6"/><circle cx="49.5" cy="36" r="1.3" fill="#fff" opacity="0.7"/>
       <circle cx="51" cy="32" r="1.4" fill="#d6342c"/>
       ${outfit.sunglasses(27, 27, 22)}
       ${outfit.santaHat(27, 18, 24, 6)}`],
  };

  // Pōhutukawa – New Zealand's Christmas tree – with red pom-pom flowers.
  function pohutukawaFlower(x, y, r) {
    let lines = "";
    for (let i = 0; i < 18; i += 1) {
      const a = (i / 18) * Math.PI * 2;
      const ex = x + Math.cos(a) * r;
      const ey = y + Math.sin(a) * r;
      lines += `<path d="M${x} ${y} L${ex.toFixed(1)} ${ey.toFixed(1)}"/><circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="1" fill="#8e1420" stroke="none"/>`;
    }
    return `<g stroke="#e1262f" stroke-width="1.2" stroke-linecap="round">${lines}</g><circle cx="${x}" cy="${y}" r="${r * 0.3}" fill="#b51d28"/>`;
  }

  const POHUTUKAWA = (() => {
    const leaves = [[150, 28, -30], [128, 44, 20], [110, 30, -50], [92, 52, 30], [70, 44, -20], [52, 64, 40], [118, 64, 70], [160, 54, 10], [84, 76, 60]]
      .map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="5.5" fill="#3d6b3a" stroke="#2c5229" stroke-width="0.8" transform="rotate(${a} ${x} ${y})"/>
        <path d="M${x - 10} ${y} H${x + 10}" stroke="#a9c49a" stroke-width="0.7" transform="rotate(${a} ${x} ${y})"/>`)
      .join("");
    const flowers = [[136, 30, 10], [98, 40, 11], [64, 56, 10], [140, 64, 9], [104, 70, 9], [40, 74, 8]].map(([x, y, r]) => pohutukawaFlower(x, y, r)).join("");
    return `<path d="M205 0 C170 18 120 30 30 82 M150 24 C140 44 130 56 112 72 M110 42 C100 50 90 66 84 80" stroke="#6b4a32" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      ${leaves}${flowers}`;
  })();

  function animal(kind, className) {
    return svg(ANIMALS[kind], "picker-animal is-" + kind + (className ? " " + className : ""));
  }

  window.decoratePicker = function (picker) {
    if (picker.querySelector(".deco-scene")) return;
    const layer = document.createElement("div");
    layer.className = "deco-scene";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML =
      `<svg class="scene-mountains" viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice">${MOUNTAINS}</svg>` +
      `<svg class="scene-pohutukawa is-right" viewBox="0 0 200 100">${POHUTUKAWA}</svg>` +
      `<svg class="scene-pohutukawa is-left" viewBox="0 0 200 100">${POHUTUKAWA}</svg>`;
    picker.prepend(layer);

    const greeting = document.createElement("p");
    greeting.className = "picker-greeting";
    greeting.textContent = "Meri Kirihimete!";
    const lights = document.createElement("div");
    lights.className = "fairy-lights";
    lights.setAttribute("aria-hidden", "true");
    picker.querySelector("h2").before(greeting);
    picker.querySelector("h2").after(lights);

    // A gift bow on each calendar button
    picker.querySelectorAll(".picker-button").forEach((button) => {
      const bow = svg(["0 0 24 14",
        `<path d="M12 8 C8 1 2 2 4 6.5 C5.5 9 9 9 12 8 C15 9 18.5 9 20 6.5 C22 2 16 1 12 8 Z" fill="#f3c94f" stroke="#b8892a" stroke-width="0.8"/>
         <path d="M11 8 L8 14 M13 8 L16 14" stroke="#f3c94f" stroke-width="2.2" stroke-linecap="round"/>
         <circle cx="12" cy="8" r="2.4" fill="#e7b43c" stroke="#b8892a" stroke-width="0.7"/>`], "picker-bow");
      button.appendChild(bow);
    });

    const herd = document.createElement("div");
    herd.className = "picker-animals";
    herd.setAttribute("aria-hidden", "true");
    herd.append(animal("sheep"), animal("kiwi"), animal("cow"), animal("penguin"), animal("lamb"));
    picker.appendChild(herd);
  };

  // ---------- Kaisla's calendar: a cosy gingerbread Christmas ----------
  const GINGER = { fill: "#c27a45", edge: "#8d4f28" };

  function gingerbread(pose) {
    const limb = (d) => `<path d="${d}" stroke="${GINGER.edge}" stroke-width="7.6" stroke-linecap="round" fill="none"/>
      <path d="${d}" stroke="${GINGER.fill}" stroke-width="6" stroke-linecap="round" fill="none"/>`;
    const face = `<circle cx="15" cy="8.5" r="7" fill="${GINGER.fill}" stroke="${GINGER.edge}" stroke-width="0.9"/>
      <circle cx="12.6" cy="7.6" r="1" fill="#fff"/><circle cx="17.4" cy="7.6" r="1" fill="#fff"/>
      <path d="M12 10.6 Q15 13.4 18 10.6" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round"/>
      <circle cx="10.8" cy="10.4" r="1.2" fill="#e98b8b" opacity="0.6"/><circle cx="19.2" cy="10.4" r="1.2" fill="#e98b8b" opacity="0.6"/>`;
    if (pose === "peek") {
      return ["0 0 30 22", face.replace(/cy="8\.5"/, 'cy="9.5"') +
        `<circle cx="6" cy="18" r="3.6" fill="${GINGER.fill}" stroke="${GINGER.edge}" stroke-width="0.9"/>
         <circle cx="24" cy="18" r="3.6" fill="${GINGER.fill}" stroke="${GINGER.edge}" stroke-width="0.9"/>
         <path d="M4 16.5 l1.4 1 l1.4 -1 l1.4 1 M22 16.5 l1.4 1 l1.4 -1 l1.4 1" stroke="#fff" stroke-width="0.7" fill="none"/>`];
    }
    const arms = pose === "wave" ? limb("M10 17 L4 18 M20 17 L26 9") : limb("M10 17 L4 21 M20 17 L26 21");
    return ["0 0 30 36", arms + limb("M12.5 25 L10 32.5 M17.5 25 L20 32.5") +
      `<rect x="9" y="13" width="12" height="14" rx="5" fill="${GINGER.fill}" stroke="${GINGER.edge}" stroke-width="0.9"/>` + face +
      `<circle cx="15" cy="17.5" r="1.3" fill="#d6342c"/><circle cx="15" cy="21.5" r="1.3" fill="#2f8f4e"/>
       <path d="M8 31 l1.4 1 l1.4 -1 l1.4 1 M18.2 31 l1.4 1 l1.4 -1 l1.4 1" stroke="#fff" stroke-width="0.7" fill="none"/>`];
  }

  // Finnish tonttu: a hat pulled down over the eyes, a round nose and a big beard.
  function tonttu(coat = "#6b7d8f") {
    return ["0 0 28 36",
      `<ellipse cx="9.5" cy="33.5" rx="3.6" ry="2" fill="#3a2a22"/><ellipse cx="18.5" cy="33.5" rx="3.6" ry="2" fill="#3a2a22"/>
       <path d="M7 21 L21 21 L23.5 33 L4.5 33 Z" fill="${coat}" stroke="#3f4c58" stroke-width="0.8" stroke-linejoin="round"/>
       <circle cx="5" cy="27" r="2.6" fill="#c8312f"/><circle cx="23" cy="27" r="2.6" fill="#c8312f"/>
       <path d="M5.5 16 Q14 34 22.5 16 Z" fill="#fff" stroke="#d9d4cc" stroke-width="0.8"/>
       <path d="M4.5 17.5 C5 9 9 3 19 0.5 C16.5 6 22 11 23.5 17.5 Z" fill="#c8312f" stroke="#9e2a26" stroke-width="0.8" stroke-linejoin="round"/>
       <circle cx="14" cy="17.8" r="3.1" fill="#f2a48f" stroke="#d98670" stroke-width="0.6"/>`];
  }

  function tonttuHiding(id = "tonttu-clip-" + (clipCount += 1)) {
    const [, body] = tonttu();
    return ["0 0 22 36", `<defs><clipPath id="${id}"><rect x="0" y="0" width="14" height="36"/></clipPath></defs><g clip-path="url(#${id})">${body}</g>`];
  }

  const CANDY_CANE = ["0 0 16 38",
    `<path d="M11 36 V11 A4.5 4.5 0 0 0 2 11" stroke="#d9d4cc" stroke-width="5.2" fill="none" stroke-linecap="round"/>
     <path d="M11 36 V11 A4.5 4.5 0 0 0 2 11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
     <path d="M11 36 V11 A4.5 4.5 0 0 0 2 11" stroke="#d6342c" stroke-width="4" fill="none" stroke-dasharray="2.6 2.6"/>`];

  const HOLLY = ["0 0 30 20",
    `<path d="M15 11 C12 6 8 8 4 4 C5 7 2 8 3 10 C6 9 6 12 9 12 C8 13.5 11 14 15 11 Z" fill="#2f7a4f" stroke="#1f5a37" stroke-width="0.7"/>
     <path d="M15 11 C18 6 22 8 26 4 C25 7 28 8 27 10 C24 9 24 12 21 12 C22 13.5 19 14 15 11 Z" fill="#3a8a5a" stroke="#1f5a37" stroke-width="0.7"/>
     <circle cx="13.2" cy="12.4" r="2.4" fill="#d6342c"/><circle cx="16.8" cy="12.4" r="2.4" fill="#c42a26"/><circle cx="15" cy="9.6" r="2.4" fill="#e0413a"/>
     <circle cx="14.4" cy="8.9" r="0.7" fill="#fff" opacity="0.7"/>`];

  const STOCKING = ["0 0 22 32",
    `<path d="M6 0 V5 M16 0 V5" stroke="#8d4f28" stroke-width="0.9"/>
     <path d="M5 9 V20 C5 23 7 25 10 26 L16 29 C19 30.5 21 28 20 25.5 C19.5 24 18 23 16.5 22.3 L15 21.5 V9 Z" fill="#c8312f" stroke="#9e2a26" stroke-width="0.8"/>
     <path d="M15.2 21.6 L16.5 22.3 C18 23 19.5 24 20 25.5 C21 28 19 30.5 16 29 L14 28 C15 26 15.5 24 15.2 21.6 Z" fill="#2f7a4f"/>
     <path d="M5 9 V20 C5 21.5 5.6 22.8 6.6 23.8 C8 22 8 18 5 17" fill="none"/>
     <rect x="3.5" y="4.5" width="13" height="5.5" rx="2.4" fill="#fff" stroke="#d9d4cc" stroke-width="0.7"/>
     <path d="M7 14 l1 -1 l1 1 l1 -1 l1 1 l1 -1 l1 1" stroke="#fff" stroke-width="0.8" fill="none"/>`];

  const CANDLE = ["0 0 14 32",
    `<g class="flame"><path d="M7 1 C9.5 4.5 9.6 7.5 7 9.5 C4.4 7.5 4.5 4.5 7 1 Z" fill="#ffc94a"/><path d="M7 4.5 C8 6 8 7.4 7 8.4 C6 7.4 6 6 7 4.5 Z" fill="#fff4c2"/></g>
     <path d="M7 9.5 V11.5" stroke="#3a2a22" stroke-width="0.8"/>
     <rect x="3.5" y="11" width="7" height="19" rx="1.5" fill="#fbf3e2" stroke="#d9cdb4" stroke-width="0.7"/>
     <path d="M3.5 13 H10.5 V15 C10.5 17 9.5 17 9.5 15.5 C9.5 14.5 8.5 14.5 8.5 16 C8.5 18 7 18 7 16 V14.5 H3.5 Z" fill="#d6342c" opacity="0.9"/>
     <ellipse cx="7" cy="30.5" rx="6.5" ry="1.6" fill="#b8892a"/>`];

  const MUG = ["0 0 28 28",
    `<path class="steam" d="M10 8 C8 5.5 12 4 10 1 M16 8 C14 5.5 18 4 16 1" stroke="#c9bfb3" stroke-width="1.1" fill="none" stroke-linecap="round"/>
     <path d="M21 13 C26 13 26 21 20.5 21" stroke="#9e2a26" stroke-width="2.4" fill="none"/>
     <path d="M4 10 H22 V23 C22 25.5 20 27 17.5 27 H8.5 C6 27 4 25.5 4 23 Z" fill="#c8312f" stroke="#9e2a26" stroke-width="0.8"/>
     <ellipse cx="13" cy="10.5" rx="9" ry="2" fill="#6b3f22"/>
     <rect x="8" y="8.4" width="3.2" height="3" rx="0.8" fill="#fff"/><rect x="13.5" y="8.8" width="3.2" height="3" rx="0.8" fill="#fdeef0"/>
     <path d="M13 22 C9.5 19.5 10 16.5 11.8 16.5 C12.6 16.5 13 17.2 13 17.6 C13 17.2 13.4 16.5 14.2 16.5 C16 16.5 16.5 19.5 13 22 Z" fill="#fff"/>`];

  function bauble(colour) {
    return ["0 0 16 26",
      `<path d="M8 0 V7" stroke="#b8892a" stroke-width="0.7"/>
       <rect x="5.5" y="6" width="5" height="3" rx="0.8" fill="#e7b43c" stroke="#b8892a" stroke-width="0.5"/>
       <circle cx="8" cy="16" r="7.5" fill="${colour}" stroke="rgb(0 0 0 / 20%)" stroke-width="0.6"/>
       <path d="M1 15 Q8 19 15 15" stroke="#fff" stroke-width="1.2" fill="none" opacity="0.75"/>
       <ellipse cx="5.4" cy="12.6" rx="1.6" ry="2.4" fill="#fff" opacity="0.55" transform="rotate(30 5.4 12.6)"/>`];
  }

  const GINGERBREAD_HOUSE = ["0 0 76 62",
    `<rect x="48" y="6" width="8" height="14" fill="#a8613a" stroke="#7b4424" stroke-width="0.8"/>
     <path d="M46.5 6 h11" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
     <rect x="10" y="26" width="56" height="33" rx="1.5" fill="#c27a45" stroke="#8d4f28" stroke-width="1"/>
     <path d="M3 29 L38 4 L73 29" fill="#a8613a" stroke="#7b4424" stroke-width="1" stroke-linejoin="round"/>
     <path d="M3 29 L38 4 L73 29" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
     <path d="M11 27 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
     ${[[20, 16, "#d6342c"], [30, 12, "#2f8f4e"], [46, 12, "#f3c94f"], [56, 18, "#3d6fb6"], [38, 9, "#d6342c"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="2" fill="${c}"/>`).join("")}
     <path d="M31 59 V46 A7 7 0 0 1 45 46 V59 Z" fill="#7b4424" stroke="#5a301a" stroke-width="0.8"/>
     <circle cx="42" cy="52" r="1" fill="#f3c94f"/>
     <rect x="15" y="35" width="11" height="10" rx="1" fill="#ffd56b" stroke="#fff" stroke-width="1.8"/>
     <path d="M20.5 35 V45 M15 40 H26" stroke="#fff" stroke-width="1.2"/>
     <rect x="50" y="35" width="11" height="10" rx="1" fill="#ffd56b" stroke="#fff" stroke-width="1.8"/>
     <path d="M55.5 35 V45 M50 40 H61" stroke="#fff" stroke-width="1.2"/>
     <path d="M8 59 V36 M68 59 V36" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>
     <path d="M8 59 V36 M68 59 V36" stroke="#d6342c" stroke-width="3.2" stroke-dasharray="2 2.4"/>`];

  // Evergreen swag with baubles across the top of the panel.
  const swag = (loops) => {
    let needles = "";
    const curve = (t, x0, x1) => {
      const x = x0 + (x1 - x0) * t;
      return [x, 6 + Math.sin(Math.PI * t) * 26];
    };
    for (let i = 0; i < loops; i += 1) {
      const x0 = i * 100 - (i === 0 ? 10 : 5);
      const x1 = (i + 1) * 100 + (i === loops - 1 ? 10 : 5);
      for (let t = 0; t <= 1; t += 0.025) {
        const [x, y] = curve(t, x0, x1);
        const greens = ["#2f6b3f", "#3d7f4c", "#4f9158"];
        for (let k = 0; k < 3; k += 1) {
          const a = (k - 1) * 0.9 + Math.sin(t * 40 + k) * 0.3 + Math.PI / 2;
          const len = 7 + ((t * 100 + k * 7) % 4);
          needles += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l${(Math.cos(a) * len).toFixed(1)} ${(Math.sin(a) * len * 0.8 - 2).toFixed(1)}" stroke="${greens[k]}"/>`;
        }
      }
    }
    const hang = (x, y, len, colour) => {
      const [, body] = bauble(colour);
      return `<path d="M${x} ${y} V${y + len}" stroke="#b8892a" stroke-width="0.6"/><g transform="translate(${x - 6} ${y + len - 2}) scale(0.75)">${body}</g>`;
    };
    const bow = (x) => `<g transform="translate(${x - 9} -1) scale(0.75)"><path d="M12 8 C8 1 2 2 4 6.5 C5.5 9 9 9 12 8 C15 9 18.5 9 20 6.5 C22 2 16 1 12 8 Z" fill="#c8312f" stroke="#9e2a26" stroke-width="0.8"/><path d="M11 8 L8 15 M13 8 L16 15" stroke="#c8312f" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="8" r="2.4" fill="#9e2a26"/></g>`;
    const colours = ["#d6342c", "#e7b43c", "#2f7a4f", "#3d6fb6"];
    let extras = "";
    for (let i = 0; i < loops; i += 1) {
      extras += hang(i * 100 + 50, 27, 10 + ((i * 7) % 4) * 2, colours[i % colours.length]);
      if (i > 0) extras += bow(i * 100);
    }
    return `<g stroke-width="2.2" stroke-linecap="round">${needles}</g>` + extras;
  };

  function gingerScene() {
    const layer = document.createElement("div");
    layer.className = "deco-scene";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML =
      `<svg class="scene-swag is-narrow" viewBox="0 0 400 60" preserveAspectRatio="xMidYMin meet">${swag(4)}</svg>` +
      `<svg class="scene-swag is-wide" viewBox="0 0 700 60" preserveAspectRatio="xMidYMin meet">${swag(7)}</svg>`;
    return layer;
  }

  // 🟢 The easter egg: little peas rolling about in secret. Tap one to find it.
  const PEA = ["0 0 10 10",
    `<circle cx="5" cy="5" r="4.4" fill="#7cb342" stroke="#4e7d22" stroke-width="0.7"/>
     <ellipse cx="3.6" cy="3.4" rx="1.3" ry="0.9" fill="#d9f2b0" opacity="0.9"/>
     <circle cx="6.6" cy="6.4" r="0.55" fill="#4e7d22"/>`];
  const PEA_KEY = "advent-roaming-peas-found";

  function peaToast(text) {
    let toast = document.querySelector(".pea-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "pea-toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.classList.remove("is-showing");
    void toast.offsetWidth;
    toast.classList.add("is-showing");
  }

  function pea(id, motion) {
    const node = svg(PEA, "pea " + motion);
    node.dataset.pea = id;
    node.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      let found;
      try {
        found = new Set(JSON.parse(localStorage.getItem(PEA_KEY)) || []);
      } catch {
        found = new Set();
      }
      found.add(id);
      try {
        localStorage.setItem(PEA_KEY, JSON.stringify([...found]));
      } catch {
        // Storage unavailable.
      }
      node.classList.remove("is-found");
      void node.offsetWidth;
      node.classList.add("is-found");
      peaToast(found.size >= PEA_COUNT
        ? "💚 You found all 3 secret peas! Pea-rfect."
        : "🟢 Psst… you found a secret pea! (" + found.size + "/" + PEA_COUNT + ")");
    });
    return node;
  }

  const PEA_COUNT = 3;

  // A sneaky pea that lives under the doors. It hides for a while, peeks out just past a door's
  // edge for a few seconds (that's when it can be tapped), then slips back under or scurries
  // to a neighbouring door.
  function sneakyPea(panel, id, startDelay) {
    const node = pea(id, "pea-roamer is-behind");
    const ball = node.querySelector("svg");
    panel.appendChild(node);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const between = (a, b) => a + Math.random() * (b - a);
    let x = 0;
    let y = 0;
    let angle = 0;

    const doors = () => [...panel.querySelectorAll(".door-button")];
    const boxOf = (door) => {
      const box = door.getBoundingClientRect();
      const base = panel.getBoundingClientRect();
      return { left: box.left - base.left, top: box.top - base.top, right: box.right - base.left, bottom: box.bottom - base.top, width: box.width, height: box.height };
    };

    // A spot just under a door's edge, and the matching spot just outside it.
    const edgeSpots = (door, side) => {
      const b = boxOf(door);
      const along = between(0.25, 0.75);
      if (side === "bottom") return [[b.left + b.width * along, b.bottom - 9], [b.left + b.width * along, b.bottom + 8]];
      if (side === "left") return [[b.left + 9, b.top + b.height * along], [b.left - 7, b.top + b.height * along]];
      if (side === "right") return [[b.right - 9, b.top + b.height * along], [b.right + 7, b.top + b.height * along]];
      return [[b.left + b.width * along, b.top + 9], [b.left + b.width * along, b.top - 7]];
    };

    const neighbour = (door) => {
      const b = boxOf(door);
      const near = doors()
        .filter((d) => d !== door)
        .map((d) => {
          const o = boxOf(d);
          return [d, Math.hypot(o.left - b.left, o.top - b.top)];
        })
        .sort((p, q) => p[1] - q[1])
        .slice(0, 3);
      return near[Math.floor(Math.random() * near.length)][0];
    };

    const rollTo = async ([tx, ty], seconds) => {
      const distance = Math.hypot(tx - x, ty - y);
      angle += (distance / 5.5) * (180 / Math.PI) * (tx >= x ? 1 : -1);
      const ease = seconds ? "transform " + seconds.toFixed(2) + "s cubic-bezier(0.45, 0.05, 0.4, 1)" : "none";
      node.style.transition = ease;
      ball.style.transition = ease;
      node.style.transform = "translate(" + (tx - 5.5).toFixed(1) + "px, " + (ty - 5.5).toFixed(1) + "px)";
      ball.style.transform = "rotate(" + angle.toFixed(0) + "deg)";
      x = tx;
      y = ty;
      if (seconds) await wait(seconds * 1000);
    };

    const sides = ["bottom", "bottom", "left", "right", "top"];
    const pickSide = () => sides[Math.floor(Math.random() * sides.length)];

    requestAnimationFrame(async () => {
      const all = doors();
      if (!all.length) return;
      let door = all[Math.floor(Math.random() * all.length)];
      if (still) {
        node.classList.remove("is-behind");
        await rollTo(edgeSpots(door, "bottom")[1], 0);
        return;
      }
      await rollTo(edgeSpots(door, "bottom")[0], 0);
      await wait(startDelay);

      while (node.isConnected) {
        if (!panel.clientWidth) {
          await wait(2000);
          continue;
        }
        // Hidden under the door…
        await wait(between(6000, 16000));
        if (!node.isConnected) break;
        const [inside, outside] = edgeSpots(door, pickSide());
        await rollTo(inside, 0.7);
        // …creep out just past the edge…
        await rollTo(outside, between(1.1, 1.9));
        node.classList.remove("is-behind");
        await wait(between(1800, 4200));
        node.classList.add("is-behind");
        if (Math.random() < 0.35) {
          // …and dash to a neighbouring door,
          door = neighbour(door);
          const b = boxOf(door);
          await rollTo([b.left + b.width * between(0.3, 0.7), b.top + b.height * between(0.35, 0.65)], between(0.5, 0.8));
        } else {
          // …or slip back under the same one.
          await rollTo(inside, between(0.6, 1));
        }
      }
    });
  }

  const gb = (pose, spot, mirror) => svg(gingerbread(pose), "deco-ginger deco-g" + pose + " at-" + spot, mirror);
  const gnome = (spot, coat) => svg(tonttu(coat), "deco-tonttu at-" + spot);
  const gnomeHiding = (spot, mirror) => svg(tonttuHiding(), "deco-tonttu-hide at-" + spot, mirror);
  const cane = (spot) => svg(CANDY_CANE, "deco-cane at-" + spot, spot === "right");
  const holly = (spot) => svg(HOLLY, "deco-holly at-" + spot);
  const stocking = () => svg(STOCKING, "deco-stocking at-bottom");
  const candle = (spot) => svg(CANDLE, "deco-candle at-" + spot);
  const mug = (spot) => svg(MUG, "deco-mug at-" + spot);
  const ball = (colour, spot) => svg(bauble(colour), "deco-bauble at-" + spot);

  const GINGER_PLAN = {
    1: () => [gnome("top-left"), holly("corner-tr")],
    2: () => [cane("right"), ball("#e7b43c", "bottom-left")],
    3: () => [gb("peek", "top")],
    4: () => [stocking(), holly("corner-tl")],
    5: () => [candle("top-right"), mug("bottom-right")],
    6: () => [gb("wave", "top-right"), ball("#2f7a4f", "bottom-right")],
    7: () => [gnomeHiding("left"), holly("corner-tr")],
    8: () => [cane("left"), mug("bottom-right")],
    9: () => [gb("peek", "top"), ball("#d6342c", "bottom-left")],
    10: () => [candle("top-left"), holly("corner-tr")],
    11: () => [gb("peek", "top"), stocking()],
    12: () => [gnome("top-right", "#2f7a4f"), cane("left")],
    13: () => [gb("wave", "top-left", true), holly("corner-tr")],
    14: () => [ball("#e7b43c", "bottom-left"), mug("bottom-right")],
    15: () => [gnomeHiding("right", true), holly("corner-tl")],
    16: () => [gb("peek", "top"), stocking()],
    17: () => [candle("top-right"), cane("left")],
    18: () => [gnome("top-left", "#2f7a4f"), ball("#2f7a4f", "bottom-right")],
    19: () => [gnome("top-left", "#8e4f6f"), holly("corner-tr")],
    20: () => [gb("wave", "top-right"), mug("bottom-left")],
    21: () => [cane("right"), stocking()],
    22: () => [gb("peek", "top"), holly("corner-tr")],
    23: () => [gnomeHiding("left"), holly("corner-tr")],
    24: () => [gnome("top"), candle("top-left"), candle("top-right"), stocking(), holly("corner-tl"), holly("corner-tr")],
  };

  function gingerFloor() {
    const row = document.createElement("div");
    row.className = "deco-floor is-ginger";
    row.append(
      gift(0, "floor"), candle("floor"), svg(tonttu(), "deco-tonttu at-floor"), gift(2, "floor big"),
      svg(GINGERBREAD_HOUSE, "deco-house"),
      svg(MUG, "deco-mug at-floor"), svg(gingerbread("wave"), "deco-ginger at-floor"), gift(4, "floor big"), candle("floor"),
    );
    return row;
  }

  window.decorateCalendar = function (grid, theme) {
    const ginger = theme === "gingerbread";
    const plan = ginger ? GINGER_PLAN : PLAN;
    grid.querySelectorAll(".door-button").forEach((door, index) => {
      const add = plan[index + 1];
      if (add) door.append(...add());
    });
    const panel = grid.closest(".calendar-panel");
    panel.querySelectorAll(".deco-floor, .deco-scene, .pea-roamer").forEach((node) => node.remove());
    grid.after(ginger ? gingerFloor() : floor());
    panel.prepend(ginger ? gingerScene() : scene());
    if (ginger) {
      sneakyPea(panel, "pea-1", 800);
      sneakyPea(panel, "pea-2", 4500);
      sneakyPea(panel, "pea-3", 9000);
    }
  };
})();
