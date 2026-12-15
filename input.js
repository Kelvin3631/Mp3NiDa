
const tracks = [
    { title: "Paradise", artist: "Chase Atlantic", src: "paradise.mp3", duration: "4:16" },
    { title: "Don't wanna cry", artist: "Seventeen", src: "17.mp3", duration: "3:26" },
    { title: "Butterfly", artist: "BTS", src: "butterfly.mp3", duration: "4:00" },
    { title: "Home", artist: "Seventeen", src: "home.mp3", duration: "3:36" },
    { title: "Shout out", artist: "Enhypen", src: "shoutout.mp3", duration: "3:51" },
    {title: "Shinunoga E-Wa", artist: "Fujii Kaze", src: "sewa.mp3", duration: "3:59"},
    {title: "I wanna be yours", artist: "Artic Monkey", src: "iwnby.mp3", duration: "3:03"},
    {title: "Randomantic", artist: "James Reid", src: "random.mp3", duration: "4:18"},
    {title: "To the bone", artist: "Pamungkas", src:"tbn.mp3", duration: "5:53"},
    {title: "Too sweet", artist: "Hozier", src: "hoz.mp3", duration: "4:11"},
    {title: "Risk it all", artist: "Bruno Mars", src: "risk.mp3", duration: "3:30"},
    {title: "Yakap", artist: "Figvres", src: "akap.mp3", duration: "4:28"},
    {title: "Ruin my life", artist: "Zara", src: "ruin.mp3", duration: "3:08"},
    {title: "Gusto", artist: "Zack Tabudlo", src: "gusto.mp3", duration: "4:37"},
    {title: "Panaginip", artist: "Nicole", src: "panaginip.mp3", duration: "5:12"},
    {title: "Muli", artist: "Ace Banzuelo", src: "muli.mp3", duration: "4:50"},
    {title: "13", artist: "LANY", src: "13.mp3", duration: "3:56"},
    {title: "Cause you have to", artist: "LANY", src: "cyht.mp3", duration: "4:10"},
    {title: "Rosas", artist: "Yuridope", src: "rosas.mp3", duration: "4:10"},
    {title: "Before you go", artist: "Lewis", src: "byg.mp3", duration:"4:06"},
    {title: "Hurt so good", artist: "Astrid", src: "hurt.mp3", duration: "3:26"},
    {title: "It will rain", artist: "Bruno Mars", src: "rain.mp3", duration: "4:26"},
    {title: "Dive", artist: "Ed Sheeran", src: "dive.mp3", duration: "3:58"},
    {title: "Double take", artist: "Dhruv", src: "double.mp3", duration: "2:49"},
    {title: "Solomon", artist: "Munimuni", src: "solomon.mp3", duration: "6:18"},
    {title: "Palayo sa mundo", artist: "Jolianne and Arthur", src: "palayo.mp3", duration: "4:43"},
    {title: "Do I wanna know", artist: "Artic Monkey", src: "diwk.mp3", duration: "4:25"},
    { title: "About You", artist: "The 1975", src: "1975.mp3", duration: "5:27" },
    { title: "Anchor Tattoo", artist: "Chase Atlantic", src: "AT.mp3", duration: "3:47" },
    { title: "Bags", artist: "Clairo", src: "Bags.mp3", duration: "4:21" },
    { title: "Call It What You Want", artist: "Taylor Swift", src: "CIWYW.mp3", duration: "3:27" },
    { title: "Closer", artist: "Gehlee", src: "closer.mp3", duration: "3:14" },
    { title: "Colors", artist: "Halsey", src: "Colors.mp3", duration: "4:15" },
    { title: "Dress", artist: "Taylor Swift", src: "Dress.mp3", duration: "3:51" },
    { title: "Guilty As Sin", artist: "Taylor Swift", src: "GAS.mp3", duration: "4:19" },
    { title: "Hoodie", artist: "Hey Violet", src: "Hoodie.mp3", duration: "3:39" },
    { title: "I Wish You Would", artist: "Taylor Swift", src: "IWYW.mp3", duration: "3:33" },
    { title: "8 Letters", artist: "Why Don't we", src: "letters.mp3", duration: "3:12" },
    { title: "Ruin The Friendship", artist: "Taylor Swift", src: "RTF.mp3", duration: "3:45" },
    { title: "Stuck", artist: "LANY", src: "Stuck.mp3", duration: "3:04" },
    { title: "Vital signs", artist: "Azkal", src: "VTS.mp3", duration: "4:10" },
    { title: "XXL", artist: "LANY", src: "XXL.mp3", duration: "3:27" },
    { title: "TMA", artist: "groundZERO", src: "TMA.mp3", duration: "3:19" },
    { title: "Chinay", artist: "La Mave", src: "Chinay.mp3", duration: "3:04" },
    { title: "Alam Ko Na", artist: "DENY", src: "alam.mp3", duration: "4:08" },
    { title: "Summer Crush", artist: "Hell Merry", src: "SMC.mp3", duration: "3:39" }
];

let trackIndex = 0;


const audio = document.getElementById("audio");
const playPauseBtn = document.getElementById("playPauseBtn");
const flowerBurst = document.getElementById("flowerBurst");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const playlistPanel = document.getElementById("playlistPanel");
const playlistEl = document.getElementById("playlist");
const trackTitleEl = document.getElementById("trackTitle");
const trackArtistEl = document.getElementById("trackArtist");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volumeBar = document.getElementById("volumeBar");
const $ = (id) => document.getElementById(id);
const likeBtn = $("likeBtn"), shuffleBtn = $("shuffleBtn"), repeatBtn = $("repeatBtn");
const favListEl = $("favList"), searchEl = $("search");

// Saved preferences (storage can be blocked, so never let it break playback)
function load(key, fallback) {
    try { return JSON.parse(localStorage.getItem("dassa." + key)) ?? fallback; }
    catch { return fallback; }
}
function save(key, value) {
    try { localStorage.setItem("dassa." + key, JSON.stringify(value)); } catch {}
}

const favorites = new Set(load("favorites", []));
let shuffle = load("shuffle", false);
let repeatMode = load("repeat", "all");   // "all" | "one" | "off"
let queue = "all";                        // "all" | "fav"
let shuffleOrder = [];


function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
}

const FLOWER_EMOJIS = ["🌸", "🌼", "🌷", "💐", "🌺"];

function popFlowers() {
    flowerBurst.innerHTML = "";
    const petalCount = 8;

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement("span");
        petal.className = "petal";
        petal.textContent = FLOWER_EMOJIS[Math.floor(Math.random() * FLOWER_EMOJIS.length)];

        const angle = (i / petalCount) * 2 * Math.PI + (Math.random() * 0.4 - 0.2);
        const distance = 36 + Math.random() * 18;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        petal.style.setProperty("--tx", `${tx}px`);
        petal.style.setProperty("--ty", `${ty}px`);

        flowerBurst.appendChild(petal);
    }

    flowerBurst.classList.remove("burst");

    void flowerBurst.offsetWidth;
    flowerBurst.classList.add("burst");
}

// Song title written around the record
function updateVinylText(track) {
    const el = document.getElementById("vinylText");
    if (!el) return;
    const unit = `${track.title} \u2022 ${track.artist} \u2022 `.toUpperCase();
    const circumference = 490;                              // 2 * PI * 78
    const repeats = Math.max(1, Math.floor(circumference / (unit.length * 7.2)));
    el.textContent = unit.repeat(repeats);
    el.setAttribute("textLength", circumference - 4);
    el.setAttribute("lengthAdjust", "spacing");
}

function loadTrack(index) {
    trackIndex = (index + tracks.length) % tracks.length;
    const track = tracks[trackIndex];
    audio.src = track.src;
    trackTitleEl.textContent = track.title;
    trackArtistEl.textContent = track.artist;
    updateVinylText(track);
    const sideEl = document.getElementById("sideTag");
    if (sideEl) {
        const side = trackIndex < tracks.length / 2 ? "A" : "B";
        sideEl.textContent = `SIDE ${side} \u00b7 ${String(trackIndex + 1).padStart(2, "0")} / ${tracks.length}`;
    }
    durationEl.textContent = track.duration || "0:00";
    currentTimeEl.textContent = "0:00";
    progressBar.max = 100;
    progressBar.value = 0;
    paintProgress();
    showStatus("");
    save("track", trackIndex);
    updateLikeButton();
    highlightActiveTrack();
    updateMediaSession();
}

function playTrack() {
    setupAudioGraph();
    audio.play().catch((error) => {
        if (error.name === "NotAllowedError") showStatus("Tap play to start the music.");
    });
}

function pauseTrack() {
    audio.pause();
}

function setPlayingUI(playing) {
    document.body.classList.toggle("playing", playing);
    const tagEl = document.getElementById("nowTag");
    if (tagEl) tagEl.textContent = playing ? "Now spinning" : "Paused";
    playPauseBtn.title = playing ? "Pause" : "Play";
    playPauseBtn.setAttribute("aria-label", playPauseBtn.title);
}

function togglePlayPause() {
    popFlowers();
    if (audio.paused) {
        playTrack();
    } else {
        pauseTrack();
    }
}

function makeShuffleOrder() {
    const rest = tracks.map((_, i) => i).filter((i) => i !== trackIndex);
    for (let i = rest.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]];
    }
    shuffleOrder = [trackIndex, ...rest];
}

// The order songs play in, respecting shuffle and the favorites queue
function playOrder() {
    const base = shuffle ? shuffleOrder : tracks.map((_, i) => i);
    if (queue !== "fav" || favorites.size === 0) return base;
    return base.filter((i) => i === trackIndex || favorites.has(tracks[i].src));
}

function step(direction) {
    const order = playOrder();
    const pos = order.indexOf(trackIndex);
    loadTrack(order[(pos + direction + order.length) % order.length]);
    playTrack();
}

function nextTrack() {
    step(1);
}

function prevTrack() {
    step(-1);
}

function handleEnded() {
    if (sleepAtEnd) {
        setSleep(0);
        return;
    }
    const order = playOrder();
    if (repeatMode === "one") {
        audio.currentTime = 0;
        playTrack();
    } else if (repeatMode === "off" && order.indexOf(trackIndex) === order.length - 1) {
        setPlayingUI(false);
    } else {
        nextTrack();
    }
}

function highlightActiveTrack() {
    document.querySelectorAll(".songs li").forEach((li) => {
        li.classList.toggle("active", Number(li.dataset.index) === trackIndex);
    });
}

function createSongItem(i, source) {
    const track = tracks[i];
    const li = document.createElement("li");
    li.dataset.index = i;
    const main = document.createElement("button");
    main.className = "song";
    main.innerHTML = '<i class="bars"><u></u><u></u><u></u></i><span class="names"><strong></strong><small></small></span><span class="track-duration"></span>';
    main.querySelector("strong").textContent = track.title;
    main.querySelector("small").textContent = track.artist;
    main.querySelector(".track-duration").textContent = track.duration;
    main.addEventListener("click", () => {
        queue = source;
        loadTrack(i);
        if (shuffle) makeShuffleOrder();
        playTrack();
    });
    const heart = likeBtn.cloneNode(true);
    heart.removeAttribute("id");
    const liked = favorites.has(track.src);
    heart.classList.toggle("on", liked);
    heart.setAttribute("aria-pressed", liked);
    heart.setAttribute("aria-label", "Favorite " + track.title);
    heart.addEventListener("click", () => toggleFavorite(i));
    li.append(main, heart);
    return li;
}

function buildPlaylist() {
    const term = searchEl.value.trim().toLowerCase();
    playlistEl.replaceChildren(...tracks
        .map((t, i) => [t, i])
        .filter(([t]) => `${t.title} ${t.artist}`.toLowerCase().includes(term))
        .map(([, i]) => createSongItem(i, "all")));
    const favs = tracks.map((_, i) => i).filter((i) => favorites.has(tracks[i].src));
    favListEl.replaceChildren(...favs.map((i) => createSongItem(i, "fav")));
    $("favEmpty").hidden = favs.length > 0;
    highlightActiveTrack();
}

function updateLikeButton() {
    const liked = favorites.has(tracks[trackIndex].src);
    likeBtn.classList.toggle("on", liked);
    likeBtn.setAttribute("aria-pressed", liked);
}

function toggleFavorite(i) {
    const key = tracks[i].src;
    favorites.has(key) ? favorites.delete(key) : favorites.add(key);
    save("favorites", [...favorites]);
    updateLikeButton();
    buildPlaylist();
}


/* ---------- Progress: linear bar + ring ---------- */
const ring = $("ring"), RING_START = 240, RING_SWEEP = 240, R = 94;

function ringPoint(deg) {
    const a = (deg * Math.PI) / 180;
    return [100 + R * Math.sin(a), 100 - R * Math.cos(a)];
}
const arc = `M ${ringPoint(RING_START)} A ${R} ${R} 0 1 1 ${ringPoint(RING_START + RING_SWEEP)}`;
["ringTrack", "ringFill", "ringHit"].forEach((id) => $(id).setAttribute("d", arc));
$("ringFill").setAttribute("pathLength", "100");

function setFill(input) {
    const pct = ((input.value - input.min) / (input.max - input.min)) * 100;
    input.style.setProperty("--fill", `${pct}%`);
}

function paintProgress() {
    setFill(progressBar);
    const ratio = progressBar.value / progressBar.max || 0;
    $("ringFill").style.strokeDasharray = `${ratio * 100} 200`;
    const [x, y] = ringPoint(RING_START + RING_SWEEP * ratio);
    $("ringKnob").setAttribute("cx", x);
    $("ringKnob").setAttribute("cy", y);
}

function seekFromRing(event) {
    if (!Number.isFinite(audio.duration)) return;
    const box = ring.getBoundingClientRect();
    const dx = event.clientX - box.left - box.width / 2;
    const dy = event.clientY - box.top - box.height / 2;
    const deg = (Math.atan2(dx, -dy) * 180) / Math.PI;
    let offset = (deg - RING_START + 720) % 360;
    if (offset > RING_SWEEP) offset = offset > (RING_SWEEP + 360) / 2 ? 0 : RING_SWEEP;
    audio.currentTime = (offset / RING_SWEEP) * audio.duration;
    progressBar.value = audio.currentTime;
    paintProgress();
}
[$("ringHit"), $("ringKnob")].forEach((el) => {
    el.addEventListener("pointerdown", (e) => { el.setPointerCapture(e.pointerId); seekFromRing(e); });
    el.addEventListener("pointermove", (e) => { if (el.hasPointerCapture(e.pointerId)) seekFromRing(e); });
});


/* ---------- Equalizer + visualizer (Web Audio) ---------- */
const BANDS = [60, 230, 910, 3600, 14000];
const PRESETS = {
    Flat: [0, 0, 0, 0, 0],
    "Bass Boost": [7, 4, 0, 0, 0],
    Pop: [-1, 2, 4, 2, -1],
    Rock: [5, 2, -2, 3, 5],
    Vocal: [-3, 0, 4, 3, 0],
    Treble: [0, 0, 1, 4, 7],
};
let gains = load("eq", PRESETS.Flat.slice());
let audioCtx = null, analyser = null, preamp = null, filters = [];
// Browsers silence Web Audio for pages opened straight from disk, so only use it over http(s)
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const canProcess = !isIOS && location.protocol.startsWith("http") && !!(window.AudioContext || window.webkitAudioContext);

function setupAudioGraph() {
    if (!canProcess) return;
    if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        audioCtx = new Ctx();
        preamp = audioCtx.createGain();
        filters = BANDS.map((freq, i) => {
            const f = audioCtx.createBiquadFilter();
            f.type = i === 0 ? "lowshelf" : i === BANDS.length - 1 ? "highshelf" : "peaking";
            f.frequency.value = freq;
            f.Q.value = 1;
            return f;
        });
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.75;
        const chain = [audioCtx.createMediaElementSource(audio), preamp, ...filters, analyser, audioCtx.destination];
        chain.reduce((a, b) => (a.connect(b), b));
        applyGains();
    }
    if (audioCtx.state !== "running") audioCtx.resume();
}

function applyGains() {
    filters.forEach((f, i) => (f.gain.value = gains[i]));
    // Lower the input a little when boosting to avoid distortion
    if (preamp) preamp.gain.value = Math.pow(10, -Math.max(0, ...gains) / 40);
}

function setGains(values) {
    gains = values.slice();
    save("eq", gains);
    applyGains();
    renderEq();
}

function renderEq() {
    [...$("bands").querySelectorAll("input")].forEach((input, i) => {
        input.value = gains[i];
        input.parentElement.querySelector("output").textContent = (gains[i] > 0 ? "+" : "") + gains[i];
    });
    [...$("presets").children].forEach((b) => b.classList.toggle("on", String(PRESETS[b.textContent]) === String(gains)));
}

BANDS.forEach((freq, i) => {
    const label = document.createElement("label");
    const name = freq >= 1000 ? `${freq / 1000}k` : `${freq}`;
    label.innerHTML = `<output></output><input type="range" min="-12" max="12" step="1" ${canProcess ? "" : "disabled"} aria-label="${name} Hz"><span>${name}</span>`;
    label.querySelector("input").addEventListener("input", (e) => {
        const values = gains.slice();
        values[i] = Number(e.target.value);
        setGains(values);
    });
    $("bands").appendChild(label);
});

function addChip(parent, text, onClick) {
    const b = document.createElement("button");
    b.textContent = text;
    b.addEventListener("click", () => onClick(b));
    $(parent).appendChild(b);
    return b;
}
Object.keys(PRESETS).forEach((name) => addChip("presets", name, () => setGains(PRESETS[name])).disabled = !canProcess);
$("eqNote").textContent = canProcess ? "" : isIOS ? "The equalizer is off on iPhone and iPad so music keeps playing reliably." : "The equalizer needs the app to run from a web server (for example Live Server or GitHub Pages).";

const canvases = [$("vizLeft"), $("vizRight")];
const LEVELS = 9;
const levels = new Array(LEVELS).fill(0);

function drawVisualizer(time) {
    const playing = !audio.paused;
    let data = null;
    if (analyser && playing) {
        data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);
    }
    for (let i = 0; i < LEVELS; i++) {
        let target = 0;
        if (data) target = data[1 + i * 4] / 255;
        // Decorative motion when real audio data is unavailable (opened from disk)
        else if (playing && !canProcess) target = 0.35 + 0.3 * Math.sin(time / 130 + i * 1.7);
        levels[i] += (target - levels[i]) * 0.3;
    }
    canvases.forEach((canvas, side) => {
        const dpr = window.devicePixelRatio || 1;
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (canvas.width !== Math.round(w * dpr)) canvas.width = Math.round(w * dpr);
        if (canvas.height !== Math.round(h * dpr)) canvas.height = Math.round(h * dpr);
        const g = canvas.getContext("2d");
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, w, h);
        g.fillStyle = side === 0 ? "#ff8a5c" : "#14b5bb";
        const gap = w / LEVELS, bar = Math.max(2, gap * 0.5);
        for (let x = 0; x < LEVELS; x++) {
            // Low frequencies sit nearest the artwork
            const i = side === 0 ? LEVELS - 1 - x : x;
            const height = Math.max(bar, levels[i] * h * [0.35, 0.55, 0.8, 1, 0.8, 0.65, 0.5, 0.38, 0.28][i]);
            g.globalAlpha = 0.45 + levels[i] * 0.55;
            g.beginPath();
            if (g.roundRect) g.roundRect(x * gap + (gap - bar) / 2, (h - height) / 2, bar, height, bar / 2);
            else g.rect(x * gap + (gap - bar) / 2, (h - height) / 2, bar, height);
            g.fill();
        }
    });
    requestAnimationFrame(drawVisualizer);
}


/* ---------- Panels, sleep timer, status ---------- */
function openPanel(tab) {
    playlistPanel.dataset.tab = tab;
    playlistPanel.classList.add("open");
    document.querySelectorAll("[data-view]").forEach((v) => v.classList.toggle("shown", v.dataset.view === tab));
    document.querySelectorAll("[data-tab]").forEach((b) => {
        if (b !== playlistPanel) b.classList.toggle("selected", b.dataset.tab === tab);
    });
}

function closePanel() {
    playlistPanel.classList.remove("open");
}

let sleepDeadline = 0, sleepAtEnd = false, sleepTick = null;

function setSleep(minutes) {
    clearInterval(sleepTick);
    sleepAtEnd = minutes === "end";
    sleepDeadline = typeof minutes === "number" && minutes > 0 ? Date.now() + minutes * 60000 : 0;
    if (sleepDeadline) sleepTick = setInterval(checkSleep, 1000);
    [...$("timers").children].forEach((b) => b.classList.toggle("on", b.dataset.value === String(minutes)));
    $("timerBtn").classList.toggle("armed", sleepAtEnd || !!sleepDeadline);
    $("countdown").textContent = sleepAtEnd ? "Pausing when this song ends" : "Timer off";
    checkSleep();
}

function checkSleep() {
    if (!sleepDeadline) return;
    const left = (sleepDeadline - Date.now()) / 1000;
    if (left <= 0) {
        pauseTrack();
        setSleep(0);
    } else {
        $("countdown").textContent = `Pausing in ${formatTime(Math.ceil(left))}`;
    }
}

[[0, "Off"], [15, "15 min"], [30, "30 min"], [45, "45 min"], [60, "60 min"], ["end", "End of song"]]
    .forEach(([value, text]) => (addChip("timers", text, () => setSleep(value)).dataset.value = value));

function showStatus(message) {
    $("status").textContent = message;
}

function updateMediaSession() {
    if (!("mediaSession" in navigator)) return;
    const { title, artist } = tracks[trackIndex];
    navigator.mediaSession.metadata = new MediaMetadata({
        title, artist,
        artwork: [{ src: "images/icon-512.png", sizes: "512x512", type: "image/png" }],
    });
}
if ("mediaSession" in navigator) {
    navigator.mediaSession.setActionHandler("play", playTrack);
    navigator.mediaSession.setActionHandler("pause", pauseTrack);
    navigator.mediaSession.setActionHandler("nexttrack", nextTrack);
    navigator.mediaSession.setActionHandler("previoustrack", prevTrack);
}


/* ---------- Shuffle, repeat, volume ---------- */
function updateModes() {
    shuffleBtn.classList.toggle("on", shuffle);
    shuffleBtn.setAttribute("aria-pressed", shuffle);
    repeatBtn.classList.toggle("on", repeatMode !== "off");
    repeatBtn.classList.toggle("one", repeatMode === "one");
    repeatBtn.title = `Repeat ${repeatMode}`;
    repeatBtn.setAttribute("aria-label", repeatBtn.title);
}

let lastVolume = 0.8;
function setVolume(value) {
    const v = Math.min(1, Math.max(0, Number(value)));
    audio.volume = v;
    volumeBar.value = v;
    if (v > 0) lastVolume = v;
    $("muteBtn").classList.toggle("muted", v === 0);
    setFill(volumeBar);
    save("volume", v);
}


playPauseBtn.addEventListener("click", togglePlayPause);
nextBtn.addEventListener("click", nextTrack);
prevBtn.addEventListener("click", prevTrack);
likeBtn.addEventListener("click", () => toggleFavorite(trackIndex));

shuffleBtn.addEventListener("click", () => {
    shuffle = !shuffle;
    if (shuffle) makeShuffleOrder();
    save("shuffle", shuffle);
    updateModes();
});
repeatBtn.addEventListener("click", () => {
    repeatMode = { all: "one", one: "off", off: "all" }[repeatMode] || "all";
    save("repeat", repeatMode);
    updateModes();
});

document.querySelectorAll(".nav-btn, .tabs button").forEach((b) => {
    b.addEventListener("click", () => {
        // A second tap on the same dock button closes the sheet
        const same = playlistPanel.classList.contains("open") && playlistPanel.dataset.tab === b.dataset.tab;
        same && b.classList.contains("nav-btn") ? closePanel() : openPanel(b.dataset.tab);
    });
});
$("collapseBtn").addEventListener("click", () => openPanel("playlist"));
$("moreBtn").addEventListener("click", () => openPanel(playlistPanel.dataset.tab || "playlist"));
$("closeBtn").addEventListener("click", closePanel);
searchEl.addEventListener("input", buildPlaylist);

audio.addEventListener("play", () => setPlayingUI(true));
audio.addEventListener("pause", () => setPlayingUI(false));
audio.addEventListener("playing", () => showStatus(""));
audio.addEventListener("error", () => {
    setPlayingUI(false);
    showStatus(`Couldn't load "${tracks[trackIndex].src}". Check that the file is in the project folder.`);
});

audio.addEventListener("loadedmetadata", () => {
    progressBar.max = audio.duration || 0;
    durationEl.textContent = formatTime(audio.duration);
    paintProgress();
});

audio.addEventListener("timeupdate", () => {
    progressBar.value = audio.currentTime;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    paintProgress();
    checkSleep();
});

audio.addEventListener("ended", handleEnded);

progressBar.addEventListener("input", () => {
    audio.currentTime = progressBar.value;
    paintProgress();
});

volumeBar.addEventListener("input", () => setVolume(volumeBar.value));
$("muteBtn").addEventListener("click", () => setVolume(audio.volume > 0 ? 0 : lastVolume));
$("louderBtn").addEventListener("click", () => setVolume(audio.volume + 0.1));

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePanel();
    if (e.target.closest("input, button")) return;
    if (e.code === "Space") { e.preventDefault(); togglePlayPause(); }
    if (e.code === "ArrowRight") audio.currentTime += 5;
    if (e.code === "ArrowLeft") audio.currentTime -= 5;
});


/* ---------- Install + offline ---------- */
const MUSIC_CACHE = "dassa-mp3-music";   // same name as in sw.js
const offlineEl = $("offlineStatus"), installBtn = $("installBtn");
let installPrompt = null, saving = false;

async function saveSongsOffline() {
    if (saving || !("caches" in window) || !("serviceWorker" in navigator) || !location.protocol.startsWith("http")) return;
    saving = true;
    try {
        await navigator.serviceWorker.ready;
        if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
        const cache = await caches.open(MUSIC_CACHE);
        let done = 0, failed = 0;
        for (const track of tracks) {
            try {
                if (!(await cache.match(track.src))) await cache.add(track.src);
                done++;
            } catch {
                failed++;
            }
            offlineEl.textContent = `Saving songs for offline: ${done}/${tracks.length}`;
        }
        offlineEl.textContent = failed
            ? `${done}/${tracks.length} songs saved offline. Reopen online to retry.`
            : "";
    } catch {
        offlineEl.textContent = "Offline saving isn't available here.";
    } finally {
        saving = false;
    }
}

window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    installBtn.hidden = false;
});
installBtn.addEventListener("click", async () => {
    if (!installPrompt) {
        showStatus("In Safari: tap Share, then Add to Home Screen.");
        return;
    }
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installBtn.hidden = true;
});
window.addEventListener("appinstalled", () => (installBtn.hidden = true));
// iPhone and iPad have no install prompt, so offer instructions instead
if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !navigator.standalone) installBtn.hidden = false;

window.addEventListener("online", saveSongsOffline);
window.addEventListener("load", saveSongsOffline);


setVolume(load("volume", Number(volumeBar.value)));
loadTrack(Number(load("track", 0)) || 0);
makeShuffleOrder();
buildPlaylist();
updateModes();
renderEq();
openPanel("playlist");
closePanel();
setPlayingUI(false);
requestAnimationFrame(drawVisualizer);

// Fill in any blank durations by reading each file's details
async function fillDurations() {
    for (const [i, track] of tracks.entries()) {
        if (track.duration) continue;
        await new Promise((resolve) => {
            const probe = new Audio();
            probe.preload = "metadata";
            probe.onloadedmetadata = () => {
                track.duration = formatTime(probe.duration);
                document.querySelectorAll(`.songs li[data-index="${i}"] .track-duration`)
                    .forEach((el) => (el.textContent = track.duration));
                resolve();
            };
            probe.onerror = resolve;
            setTimeout(resolve, 5000);
            probe.src = track.src;
        });
    }
}
fillDurations();
