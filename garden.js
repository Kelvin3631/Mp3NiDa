(() => {
    /* ---- Tonearm ---- */
    const old = document.querySelector(".tonearm");
    if (old) {
        old.className = "sarm";
        old.innerHTML = `
<svg viewBox="0 0 576 1157">
  <defs>
    <linearGradient id="saMetal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e4e7ea"/><stop offset="1" stop-color="#7d828a"/>
    </linearGradient>
  </defs>
  <rect x="370" y="15" width="152" height="254" rx="74" fill="#14171c"/>
  <path d="M490 198L515 213" stroke="#c9ced4" stroke-width="7" stroke-linecap="round"/>
  <circle cx="516" cy="214" r="9" fill="#fff"/>
  <g class="swing">
    <circle cx="440" cy="98" r="50" fill="none" stroke="url(#saMetal)" stroke-width="12"/>
    <path d="M478 140L215 880Q208 900 196 915L172 952" fill="none" stroke="#9aa0a8" stroke-width="24" stroke-linejoin="round"/>
    <path d="M475 139L212 879Q205 899 193 913L169 950" fill="none" stroke="#eef1f4" stroke-width="13"/>
    <g transform="rotate(20 520 30)">
      <rect x="492" y="-12" width="56" height="78" rx="9" fill="url(#saMetal)"/>
      <rect x="492" y="44" width="56" height="15" fill="#15171a"/>
    </g>
    <path d="M430 40L512 62L474 164L404 142Q396 90 430 40Z" fill="url(#saMetal)"/>
    <circle cx="460" cy="86" r="12" fill="#2a2e34" stroke="#70757d" stroke-width="5"/>
    <circle cx="447" cy="125" r="7" fill="#555a62" stroke="#eee" stroke-width="3"/>
    <path d="M122 1002Q90 1000 73 1028" fill="none" stroke="#e8ebee" stroke-width="11" stroke-linecap="round"/>
    <path d="M110 1044L108 1056" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
    <g transform="rotate(34 148 1000)">
      <rect x="128" y="930" width="42" height="34" rx="5" fill="url(#saMetal)"/>
      <path d="M130 942h38M130 952h38" stroke="#6d727a" stroke-width="3"/>
      <rect x="118" y="962" width="62" height="92" rx="10" fill="#15181d"/>
      <circle cx="137" cy="984" r="5" fill="none" stroke="#cfd3d8" stroke-width="3"/>
      <circle cx="160" cy="984" r="5" fill="none" stroke="#cfd3d8" stroke-width="3"/>
    </g>
  </g>
</svg>`;
    }

    /* ---- Forget-me-nots growing out from under the song panel ----
       Everything is painted once onto a single canvas, so the phone only has
       to move one picture (much lighter than hundreds of animated flowers). */
    const plate = document.querySelector(".hero .plate");
    if (!plate) return;
    const canvas = document.createElement("canvas");
    canvas.className = "garden";
    canvas.setAttribute("aria-hidden", "true");
    plate.appendChild(canvas);
    const PAD = 30; // how far the flowers peek out past the panel

    const PETAL = new Path2D("M0 -1C-1.6 -2.2 -4.7 -4.6 -4.5 -7.2C-4.3 -9.7 -1.9 -10.4 0 -9.4C1.9 -10.4 4.3 -9.7 4.5 -7.2C4.7 -4.6 1.6 -2.2 0 -1Z");
    const LEAF = new Path2D("M0 0C3 -4.5 10 -6 18 0C10 5.5 3 4.5 0 0Z");

    function sprite(deep, mid, light) {
        const c = document.createElement("canvas");
        c.width = c.height = 96;
        const g = c.getContext("2d");
        g.translate(48, 48);
        g.scale(4.4, 4.4);
        const fill = g.createRadialGradient(0, 0, 0, 0, 0, 10);
        fill.addColorStop(0.18, "#eef6ff");
        fill.addColorStop(0.36, light);
        fill.addColorStop(0.68, mid);
        fill.addColorStop(1, deep);
        const dot = (x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
        for (let k = 0; k < 5; k++) {
            g.save();
            g.rotate(k * Math.PI * 0.4);
            g.fillStyle = fill; g.fill(PETAL);
            g.strokeStyle = deep; g.lineWidth = 0.3; g.stroke(PETAL);
            g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 0.25;
            g.beginPath(); g.moveTo(0, -3.2); g.lineTo(0, -8); g.stroke();
            dot(0, -2.5, 1.1, "#fff");
            g.restore();
        }
        dot(0, 0, 2.2, "#d9b35a");
        dot(0, 0, 0.9, "#5a4a12");
        dot(-0.3, -0.3, 0.3, "#fff6c8");
        return c;
    }
    const sprites = [
        sprite("#3f6fa8", "#6796cc", "#a3c4e8"),
        sprite("#3f6fa8", "#6796cc", "#a3c4e8"),
        sprite("#4a78ae", "#7aa6d6", "#b8d4f0"),
    ];

    function paint() {
        const w = plate.offsetWidth, h = plate.offsetHeight;
        if (!w || !h) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        canvas.width = (w + PAD * 2) * dpr;
        canvas.height = (h + PAD * 2) * dpr;
        canvas.style.width = `${w + PAD * 2}px`;
        canvas.style.height = `${h + PAD * 2}px`;
        const g = canvas.getContext("2d");
        g.scale(dpr, dpr);

        let seed = 7;
        const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

        // roots sit inside the panel edge; each plant reaches outward from there
        const plants = [];
        const side = (len, make) => { for (let s = 14; s <= len - 14; s += 7) plants.push(make(s + (rnd() - 0.5) * 4)); };
        side(w, (s) => ({ x: PAD + s, y: PAD, nx: 0, ny: -1 }));
        side(w, (s) => ({ x: PAD + s, y: PAD + h, nx: 0, ny: 1 }));
        side(h, (s) => ({ x: PAD, y: PAD + s, nx: -1, ny: 0 }));
        side(h, (s) => ({ x: PAD + w, y: PAD + s, nx: 1, ny: 0 }));
        [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j]) => {
            for (let n = 0; n < 3; n++) {
                const a = 0.25 + n * 0.28;
                plants.push({
                    x: PAD + (i ? w - 10 : 10), y: PAD + (j ? h - 10 : 10),
                    nx: (i ? 1 : -1) * Math.cos(a * 1.57), ny: (j ? 1 : -1) * Math.sin(a * 1.57),
                });
            }
        });

        // only two loose bunches (top right and bottom left), thinning out at the ends
        const reachFrom = Math.min(w * 0.85, h * 0.42);
        const near = ({ x, y }) => 1 - Math.min(
            Math.hypot(x - (PAD + w), y - PAD), Math.hypot(x - PAD, y - (PAD + h))) / reachFrom;
        const kept = plants.filter((p) => near(p) > 0);

        // green thorny vines wrap tightly along the panel outline and join the two bunches
        const loop = (t, lift) => {
            // point t (0..1) around the panel, pushed `lift` pixels outward
            const r = 22, sw = w - r * 2, sh = h - r * 2, arc = r * Math.PI / 2;
            let d = (((t % 1) + 1) % 1) * (2 * sw + 2 * sh + 4 * arc);
            const parts = [[sw, r, 0, 0, -1], [arc, w - r, r, -Math.PI / 2], [sh, w, r, 1, 0],
                [arc, w - r, h - r, 0], [sw, w - r, h, 0, 1], [arc, r, h - r, Math.PI / 2],
                [sh, 0, h - r, -1, 0], [arc, r, r, Math.PI]];
            for (let i = 0; i < 8; i++) {
                const [len, a, b, c, e] = parts[i];
                if (d > len) { d -= len; continue; }
                if (i % 2) { // corner
                    const ang = c + d / r;
                    return [PAD + a + Math.cos(ang) * (r + lift), PAD + b + Math.sin(ang) * (r + lift)];
                }
                // straight edge, going clockwise
                return [PAD + a - e * d + c * lift, PAD + b + c * d + e * lift];
            }
            return [PAD + r, PAD - lift];
        };
        [["#3f6b35", 2.8, 0, 14], ["#6a9a4c", 1.6, 2.4, 19]].forEach(([color, width, phase, waves]) => {
            const lift = (t) => 2 + Math.sin(t * Math.PI * 2 * waves + phase) * 1.8; // hugs the outline
            g.strokeStyle = color; g.fillStyle = color; g.lineWidth = width; g.lineJoin = "round";
            g.beginPath();
            for (let i = 0; i <= 320; i++) g.lineTo(...loop(i / 320, lift(i / 320)));
            g.stroke();
            // thorns
            for (let i = 0; i < 46; i++) {
                const t = (i + rnd() * 0.5) / 46;
                const [x, y] = loop(t, lift(t)), [x2, y2] = loop(t + 0.004, lift(t + 0.004));
                const a = Math.atan2(y2 - y, x2 - x);
                g.save();
                g.translate(x, y);
                g.rotate(a);
                g.scale(0.75, 0.75); // small thorns, pointing outward only
                g.beginPath(); g.moveTo(-2.6, 0); g.lineTo(2.8, -6.5); g.lineTo(2.2, 0); g.fill();
                g.restore();
            }
        });

        const heads = [];
        g.lineCap = "round";
        kept.forEach(({ x, y, nx, ny }) => {
            const full = 0.6 + 0.4 * Math.min(1, near({ x, y }) * 2);
            const reach = 5 + rnd() * 8, lean = (rnd() - 0.5) * 14;
            const ex = x + nx * reach - ny * lean, ey = y + ny * reach + nx * lean;
            const rx = x - nx * 8, ry = y - ny * 8;
            g.strokeStyle = "#34503a"; g.lineWidth = 1.3;
            g.beginPath(); g.moveTo(rx, ry); g.quadraticCurveTo(x + nx * 4, y + ny * 4, ex, ey); g.stroke();
            g.save();
            g.translate(x, y);
            g.rotate(Math.atan2(ny, nx) + (rnd() - 0.5) * 1.8);
            g.scale(0.8, 0.8);
            g.fillStyle = rnd() > 0.5 ? "#34503a" : "#28402f";
            g.fill(LEAF);
            g.restore();
            heads.push([ex, ey, (11 + rnd() * 4) * full]);
            // low blooms hugging the panel edge close any gaps
            heads.push([x + nx * 4 - ny * (rnd() - 0.5) * 8, y + ny * 4 + nx * (rnd() - 0.5) * 8, 10 + rnd() * 3]);
            if (rnd() > 0.25) heads.push([ex - ny * 7 - nx * 3, ey + nx * 7 - ny * 3, 8 + rnd() * 3]);
        });
        // blooms go on top of all the stems, with fresh leaves tucked between them
        const greens = ["#3f5e43", "#4d7050", "#33503a"];
        heads.forEach(([x, y, size], i) => {
            if (i % 4 === 0) {
                const out = Math.atan2(y - (PAD + h / 2), (x - (PAD + w / 2)) * (h / w));
                g.save();
                g.translate(x, y);
                g.rotate(out + (rnd() - 0.5) * 1.6);
                const k = 0.8 + rnd() * 0.25;
                g.scale(k, k);
                g.fillStyle = greens[Math.floor(rnd() * 3)];
                g.fill(LEAF);
                g.strokeStyle = "#7f9f7a"; g.lineWidth = 0.6;
                g.beginPath(); g.moveTo(1, 0); g.lineTo(15, 0); g.stroke();
                g.restore();
            }
            g.save();
            g.translate(x, y);
            g.rotate(rnd() * 6.3);
            g.drawImage(sprites[Math.floor(rnd() * 3)], -size / 2, -size / 2, size, size);
            g.restore();
        });
    }

    new ResizeObserver(paint).observe(plate);
})();
