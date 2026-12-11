import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import "./invite.css";

/*
 * WEDDING INVITATION
 * Edit everything in the "CONTENT" block below.
 * Images: public/images/1.jpg ... public/images/5.jpg
 * Music:  public/music/annul_malae_whistle.mp3
 */

/* ───────────────────────── CONTENT ───────────────────────── */

const COUPLE = {
  a: { en: "Xyz", te: "ఎక్స్‌వైజెడ్" },
  b: { en: "Abc", te: "ఏబీసీ" },
};

const CITY = { en: "Hyderabad", te: "హైదరాబాద్" };
const WEDDING_START = "2027-03-13T17:00:00+05:30"; // countdown target
const HEADER_DATE = "13 · 03 · 2027";
const RSVP_PHONE = "910000000000"; // WhatsApp number with country code, no "+"
const PHOTO_LINK = ""; // shared album link; leave empty to show "Coming soon"

const MUSIC = `${import.meta.env.BASE_URL}music/annul_malae_whistle.mp3`;
const IMG = (n) => `${import.meta.env.BASE_URL}images/${n}.jpg`;

const FAMILIES = [
  {
    side: { en: `${COUPLE.a.en}’s family`, te: `${COUPLE.a.te} కుటుంబం` },
    people: [
      { en: "Mr. & Mrs. Parent Name", te: "శ్రీ & శ్రీమతి తల్లిదండ్రుల పేరు" },
      { en: "Grandparents’ names", te: "తాతయ్య, నానమ్మల పేర్లు" },
    ],
  },
  {
    side: { en: `${COUPLE.b.en}’s family`, te: `${COUPLE.b.te} కుటుంబం` },
    people: [
      { en: "Mr. & Mrs. Parent Name", te: "శ్రీ & శ్రీమతి తల్లిదండ్రుల పేరు" },
      { en: "Grandparents’ names", te: "తాతయ్య, నానమ్మల పేర్లు" },
    ],
  },
];

const DAY_CONTACT = {
  en: "Your wedding-day contact will be shared here soon.",
  te: "వివాహ రోజు సంప్రదించవలసిన వారి వివరాలు త్వరలో ఇక్కడ తెలియజేస్తాము.",
};

// In date order. start = local start time with IST offset, hours = duration.
const EVENTS = [
  {
    img: IMG(4),
    name: { en: "Mehendi", te: "మెహందీ" },
    line: { en: "Intricate designs and endless smiles", te: "అందమైన మెహందీ, అంతులేని చిరునవ్వులు" },
    date: { en: "Friday, 12 March 2027", te: "శుక్రవారం, 12 మార్చి 2027" },
    time: { en: "4:00 PM", te: "సాయంత్రం 4:00" },
    place: { en: "Jasmine Hall", te: "జాస్మిన్ హాల్" },
    address: { en: "5 Market Street, Your City, 000000", te: "5 మార్కెట్ స్ట్రీట్, మీ నగరం, 000000" },
    mapsQuery: "Jasmine Hall, Hyderabad, Telangana",
    start: "2027-03-12T16:00:00+05:30",
    hours: 4,
  },
  {
    img: IMG(5),
    name: { en: "Haldi", te: "హల్దీ" },
    line: { en: "Sunshine, turmeric and happy beginnings", te: "పసుపు పరిమళం, ఆనందం, శుభారంభం" },
    date: { en: "Saturday, 13 March 2027", te: "శనివారం, 13 మార్చి 2027" },
    time: { en: "10:00 AM", te: "ఉదయం 10:00" },
    place: { en: "Mandua Courtyard", te: "మండువా ప్రాంగణం" },
    address: { en: "12 Palace Road, Your City, 000000", te: "12 ప్యాలెస్ రోడ్, మీ నగరం, 000000" },
    mapsQuery: "Mandua Courtyard, Hyderabad, Telangana",
    start: "2027-03-13T10:00:00+05:30",
    hours: 3,
  },
  {
    img: IMG(1),
    name: { en: "Wedding", te: "వివాహం" },
    line: { en: "Two hearts, one beautiful beginning", te: "రెండు మనసులు, ఒక అందమైన ఆరంభం" },
    date: { en: "Saturday, 13 March 2027", te: "శనివారం, 13 మార్చి 2027" },
    time: { en: "5:00 PM", te: "సాయంత్రం 5:00" },
    place: { en: "Mandua Courtyard", te: "మండువా ప్రాంగణం" },
    address: { en: "12 Palace Road, Your City, 000000", te: "12 ప్యాలెస్ రోడ్, మీ నగరం, 000000" },
    mapsQuery: "Mandua Courtyard, Hyderabad, Telangana",
    start: WEDDING_START,
    hours: 4,
    fireworks: 7,
  },
  {
    img: IMG(2),
    name: { en: "Reception", te: "రిసెప్షన్" },
    line: { en: "An evening of joy, laughter and togetherness", te: "ఆనందం, నవ్వులు, ఆత్మీయతలతో ఒక సాయంత్రం" },
    date: { en: "Monday, 15 March 2027", te: "సోమవారం, 15 మార్చి 2027" },
    time: { en: "8:00 PM", te: "రాత్రి 8:00" },
    place: { en: "Red Rose Palace", te: "రెడ్ రోజ్ ప్యాలెస్" },
    address: { en: "34 Garden Lane, Your City, 000000", te: "34 గార్డెన్ లేన్, మీ నగరం, 000000" },
    mapsQuery: "Red Rose Palace, Hyderabad, Telangana",
    start: "2027-03-15T20:00:00+05:30",
    hours: 3,
    fireworks: 5,
  },
];

const UI = {
  navWedding: { en: "Wedding", te: "వివాహం" },
  navCelebrate: { en: "Celebrations", te: "వేడుకలు" },
  openEyebrow: { en: "A little invitation. A lifetime of love.", te: "చిన్న ఆహ్వానం. జీవితాంతం ప్రేమ." },
  openH1a: { en: "A beautiful", te: "ఒక అందమైన" },
  openH1b: { en: "beginning.", te: "ఆరంభం." },
  openNote: { en: "Some journeys are meant\nto be taken together.", te: "కొన్ని ప్రయాణాలు\nకలిసి సాగడానికే." },
  openBtn: { en: "Open invitation", te: "ఆహ్వానం తెరవండి" },
  quiet: { en: "Enter quietly", te: "నిశ్శబ్దంగా ప్రవేశించండి" },
  fromCity: { en: "With love, from Hyderabad", te: "హైదరాబాద్ నుండి ప్రేమతో" },
  unfold: { en: "Scroll to unfold", te: "క్రిందికి స్క్రోల్ చేయండి" },
  families: { en: "Together with our families", te: "మా కుటుంబ సభ్యుల ఆశీస్సులతో" },
  welcomeLine: { en: "Invite you to celebrate the beginning of our forever.", te: "మా జీవిత ప్రయాణ ఆరంభ వేడుకకు మిమ్మల్ని ఆహ్వానిస్తున్నాము." },
  weekday: { en: "Saturday", te: "శనివారం" },
  month: { en: "March", te: "మార్చి" },
  marginNote: { en: "Two stories. One forever.", te: "రెండు కథలు. ఒకే జీవితం." },
  blessEyebrow: { en: "With their blessings", te: "వారి ఆశీస్సులతో" },
  blessH: [{ en: "The love", te: "మా వెనుక ఉన్న" }, { en: "behind us.", te: "ప్రేమ." }],
  familyNote: { en: "With full hearts, our families welcome you.", te: "నిండు మనసుతో మా కుటుంబాలు మిమ్మల్ని ఆహ్వానిస్తున్నాయి." },
  celebEyebrow: { en: "11 — 15 March 2027 · Hyderabad", te: "11 — 15 మార్చి 2027 · హైదరాబాద్" },
  celebH: [{ en: "Let’s", te: "కలిసి" }, { en: "celebrate.", te: "వేడుక చేద్దాం." }],
  countLabel: { en: "Counting down to our forever", te: "మా శుభ ముహూర్తానికి కౌంట్‌డౌన్" },
  tz: { en: "13 March · 5:00 PM IST", te: "13 మార్చి · సాయంత్రం 5:00 IST" },
  today: { en: "Today, our forever begins.", te: "ఈ రోజే మా కొత్త జీవితం మొదలవుతుంది." },
  days: { en: "Days", te: "రోజులు" },
  hours: { en: "Hours", te: "గంటలు" },
  minutes: { en: "Minutes", te: "నిమిషాలు" },
  seconds: { en: "Seconds", te: "సెకన్లు" },
  deck1: { en: "Five celebrations. Countless memories.", te: "ఐదు వేడుకలు. లెక్కలేనన్ని జ్ఞాపకాలు." },
  deck2: { en: "Scroll through the joy ↓", te: "ఆనందాన్ని చూడండి ↓" },
  when: { en: "When", te: "ఎప్పుడు" },
  where: { en: "Where", te: "ఎక్కడ" },
  directions: { en: "Get directions", te: "దారి చూపించు" },
  addCal: { en: "Add to calendar", te: "క్యాలెండర్‌కు జోడించండి" },
  rsvpEyebrow: { en: "The celebration is sweeter with you", te: "మీతో వేడుక మరింత మధురం" },
  rsvpH: [{ en: "Be part of", te: "మా జీవితంలో" }, { en: "our forever.", te: "భాగమవ్వండి." }],
  rsvpBody: { en: "Bring your love, your laughter,\nand your best dance moves.", te: "మీ ప్రేమను, నవ్వులను,\nమీ ఉత్తమ డ్యాన్స్‌ను తీసుకురండి." },
  rsvpBtn: { en: "RSVP on WhatsApp", te: "వాట్సాప్‌లో తెలియజేయండి" },
  rsvpHelp: { en: "Let us know your names and how many will join.", te: "మీ పేర్లు, ఎంత మంది వస్తున్నారో తెలియజేయండి." },
  rsvpMsg: { en: "Hi! We'd love to join your celebrations. Names: ", te: "నమస్తే! మేము మీ వేడుకకు వస్తున్నాము. పేర్లు: " },
  dayContact: { en: "On the wedding day", te: "వివాహ రోజున" },
  closeEyebrow: { en: "The best is still to come", te: "మంచి రోజులు ముందున్నాయి" },
  closeH: [{ en: "Our", te: "మా" }, { en: "forever.", te: "శాశ్వత బంధం." }],
  closeLine: { en: "A lifetime of little adventures.\nWe can’t wait to begin this one with you.", te: "జీవితాంతం చిన్న చిన్న సాహసాలు.\nఈ ప్రయాణాన్ని మీతో మొదలుపెట్టడానికి ఎదురుచూస్తున్నాము." },
  photoEyebrow: { en: "Through your eyes", te: "మీ కళ్ళతో" },
  photoBody: { en: "Help us keep every little memory.", te: "ప్రతి చిన్న జ్ఞాపకాన్ని దాచుకోవడానికి సహాయం చేయండి." },
  photoBtn: { en: "Share your photos", te: "మీ ఫోటోలు పంచుకోండి" },
  photoSoon: { en: "Photo sharing · Coming soon", te: "ఫోటో షేరింగ్ · త్వరలో" },
  backTop: { en: "Back to the beginning ↑", te: "మొదటికి వెళ్ళండి ↑" },
  tapHint: { en: "✨ Tap the sky to light it up", te: "✨ ఆకాశాన్ని తాకి వెలిగించండి" },
  musicOn: { en: "Music on", te: "సంగీతం ఆన్" },
  musicOff: { en: "Music off", te: "సంగీతం ఆఫ్" },
  play: { en: "Play music", te: "సంగీతం వినండి" },
  mute: { en: "Mute music", te: "సంగీతం ఆపండి" },
};

/* ───────────────────────── HELPERS ───────────────────────── */

const LangCtx = createContext("en");
const useT = () => {
  const lang = useContext(LangCtx);
  return (v) => v?.[lang] ?? "";
};

const dirUrl = (q) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;

const stamp = (ms) =>
  new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const calUrl = (ev) => {
  const s = new Date(ev.start).getTime();
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${ev.name.en} · ${COUPLE.a.en} & ${COUPLE.b.en}`,
    dates: `${stamp(s)}/${stamp(s + ev.hours * 36e5)}`,
    location: `${ev.place.en}, ${ev.address.en}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
};

const pad = (n) => String(n).padStart(2, "0");

// Splits "\n" into line breaks.
function Lines({ text }) {
  return text.split("\n").map((part, i, arr) => (
    <React.Fragment key={i}>
      {part}
      {i < arr.length - 1 && <br />}
    </React.Fragment>
  ));
}

// Two-part heading: upright caps + italic serif.
function Heading({ as: Tag = "h2", parts }) {
  const t = useT();
  return (
    <Tag className="display">
      <span>{t(parts[0])}</span>
      <em>{t(parts[1])}</em>
    </Tag>
  );
}

/* ───────────────────────── PIECES ───────────────────────── */

// Falling flowers: jasmine, marigold and rose petals that tumble as they fall.
// Fills whichever section it is placed in.
function Petals({ density = 1 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    const roses = ["#e7a0a8", "#f2c4c4", "#d9798a"];
    const marigolds = [["#f59e0b", "#d97706"], ["#fb923c", "#ea580c"], ["#fbbf24", "#f59e0b"]];
    let w = 0, h = 0, frame = 0, flowers = [];

    const make = (initial) => {
      const r = Math.random();
      const kind = r < 0.4 ? "jasmine" : r < 0.75 ? "marigold" : "rose";
      return {
        kind,
        x: Math.random() * w,
        y: initial ? Math.random() * h : -24,
        size: kind === "rose" ? 4 + Math.random() * 4 : 5 + Math.random() * 4,
        speed: 0.35 + Math.random() * 0.55,
        sway: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.02,
        flip: Math.random() * Math.PI * 2,
        rose: roses[(Math.random() * roses.length) | 0],
        mari: marigolds[(Math.random() * marigolds.length) | 0],
      };
    };

    const resize = () => {
      const box = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = box.width;
      h = box.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w < 600 ? 12 : 22) * density);
      flowers = Array.from({ length: count }, () => make(true));
    };

    const drawJasmine = (s) => {
      ctx.fillStyle = "#fffdf6";
      for (let k = 0; k < 5; k++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * k) / 5);
        ctx.beginPath();
        ctx.ellipse(0, -s * 0.6, s * 0.32, s * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#f6d77a";
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.18, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawMarigold = (s, [light, dark]) => {
      ctx.fillStyle = dark;
      for (let k = 0; k < 12; k++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * k) / 12);
        ctx.beginPath();
        ctx.ellipse(0, -s * 0.55, s * 0.22, s * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = light;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = dark;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.2, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawRose = (s, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.65, s, 0, 0, Math.PI * 2);
      ctx.fill();
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      flowers.forEach((f, i) => {
        f.sway += 0.012;
        f.x += Math.sin(f.sway) * 0.5;
        f.y += f.speed;
        f.rot += f.spin;
        f.flip += 0.025;
        if (f.y > h + 24) {
          flowers[i] = make(false);
          return;
        }
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.scale(Math.max(0.25, Math.abs(Math.cos(f.flip))), 1); // gentle tumble
        ctx.globalAlpha = 0.85;
        ctx.shadowColor = "rgba(0,0,0,.18)";
        ctx.shadowBlur = 3;
        if (f.kind === "jasmine") drawJasmine(f.size);
        else if (f.kind === "marigold") drawMarigold(f.size, f.mari);
        else drawRose(f.size, f.rose);
        ctx.restore();
      });
      frame = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return <canvas ref={ref} className="petal-field" aria-hidden="true" />;
}

// A garland of hanging diyas with flickering flames.
const DIYA_DROPS = [70, 105, 55, 120, 80, 100, 60, 115, 75];
function DiyaGarland({ count = 9 }) {
  return (
    <div className="diya-garland" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div
          className="diya"
          key={i}
          style={{
            "--drop": `${DIYA_DROPS[i % DIYA_DROPS.length]}px`,
            "--delay": `${(i % 5) * 0.37}s`,
            "--sway": `${3.5 + (i % 3) * 0.8}s`,
          }}
        >
          <span className="diya-string" />
          <span className="diya-lamp">
            <span className="diya-glow" />
            <span className="diya-flame" />
            <span className="diya-bowl" />
          </span>
        </div>
      ))}
    </div>
  );
}

/*
 * Fireworks + sparkle trail.
 * - Any element with data-fireworks launches a show when it scrolls into view.
 * - Tapping inside such an element bursts fireworks where the guest tapped.
 * - Moving a finger or mouse leaves a trail of tiny gold sparkles.
 */
function Fireworks() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    const colors = ["#ffd36e", "#f4dcb8", "#ff9f7a", "#f7a6b8", "#ffffff", "#e2c48c", "#9fd8ff"];
    const pick = () => colors[(Math.random() * colors.length) | 0];
    const parts = [];
    const rockets = [];
    let w = 0, h = 0, frame = 0, running = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Gentle buzz on each burst (Android phones; iPhones don't support vibration)
    let lastBuzz = 0;
    const buzz = () => {
      const now = Date.now();
      if (now - lastBuzz < 300 || typeof navigator.vibrate !== "function") return;
      lastBuzz = now;
      try {
        navigator.vibrate([12, 40, 8]);
      } catch {
        /* ignored */
      }
    };

    const explode = (x, y) => {
      buzz();
      const color = pick();
      const second = Math.random() < 0.4 ? pick() : color;
      const n = (w < 600 ? 50 : 80) + ((Math.random() * 30) | 0);
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n;
        const speed = 1.5 + Math.random() * 3.5;
        parts.push({
          x, y,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          life: 1,
          decay: 0.011 + Math.random() * 0.01,
          size: 1.4 + Math.random() * 1.6,
          color: i % 2 ? color : second,
          twinkle: Math.random() < 0.3,
        });
      }
    };

    const launch = (x) => {
      rockets.push({ x, y: h + 10, vx: (Math.random() - 0.5) * 1.2, vy: -(9 + Math.random() * 3), ty: h * (0.15 + Math.random() * 0.3) });
    };

    const loop = () => {
      // fade previous frame for soft trails
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.13;
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#ffe7b0";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
        ctx.fill();
        if (r.y <= r.ty || r.vy >= -0.5) {
          explode(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.vx *= 0.982;
        p.vy = p.vy * 0.982 + 0.045;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) {
          parts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.twinkle ? p.life * (0.5 + Math.random() * 0.5) : p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (parts.length || rockets.length) {
        frame = requestAnimationFrame(loop);
      } else {
        ctx.clearRect(0, 0, w, h);
        running = false;
      }
    };

    const start = () => {
      if (!running) {
        running = true;
        frame = requestAnimationFrame(loop);
      }
    };

    const show = (count = 5) => {
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          launch(w * (0.15 + Math.random() * 0.7));
          start();
        }, i * 380);
      }
    };

    // Shows when a marked section comes into view (at most once every 8s each)
    const lastShow = new WeakMap();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const now = Date.now();
          if (now - (lastShow.get(entry.target) || 0) < 8000) return;
          lastShow.set(entry.target, now);
          show(Number(entry.target.dataset.fireworks) || 5);
        }),
      { threshold: 0.5 }
    );
    document.querySelectorAll("[data-fireworks]").forEach((el) => io.observe(el));

    // Tap to burst
    const onTap = (e) => {
      if (e.target.closest("a, button")) return;
      if (!e.target.closest("[data-fireworks]")) return;
      explode(e.clientX, e.clientY);
      start();
    };

    // Gold sparkle trail
    let lastTrail = 0;
    const onMove = (e) => {
      const now = performance.now();
      if (now - lastTrail < 30) return;
      lastTrail = now;
      for (let i = 0; i < 2; i++) {
        parts.push({
          x: e.clientX, y: e.clientY,
          vx: (Math.random() - 0.5) * 1.2,
          vy: (Math.random() - 0.5) * 1.2 - 0.3,
          life: 1,
          decay: 0.035 + Math.random() * 0.02,
          size: 0.8 + Math.random() * 1.4,
          color: Math.random() < 0.5 ? "#ffd36e" : "#fff1cf",
          twinkle: true,
        });
      }
      start();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onTap);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onTap);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="fireworks" aria-hidden="true" />;
}

function Countdown() {
  const t = useT();
  const target = new Date(WEDDING_START).getTime();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  if (diff === 0) return <p className="countdown-done">{t(UI.today)}</p>;

  const parts = [
    [Math.floor(diff / 864e5), UI.days],
    [Math.floor(diff / 36e5) % 24, UI.hours],
    [Math.floor(diff / 6e4) % 60, UI.minutes],
    [Math.floor(diff / 1e3) % 60, UI.seconds],
  ];

  return (
    <div className="countdown" role="timer" aria-label={t(UI.countLabel)}>
      {parts.map(([n, label]) => (
        <div key={label.en}>
          <strong>{pad(n)}</strong>
          <span>{t(label)}</span>
        </div>
      ))}
    </div>
  );
}

function EventCard({ ev, index }) {
  const t = useT();
  return (
    <article className="event-card" style={{ "--i": index }} data-fireworks={ev.fireworks}>
      <div className="event-media">
        <img className="event-fill" src={ev.img} alt="" aria-hidden="true" loading="lazy" />
        <img className="event-photo" src={ev.img} alt="" loading="lazy" draggable="false" />
      </div>
      <div className="event-body">
        <h3>{t(ev.name)}</h3>
        <p className="event-line">{t(ev.line)}</p>
        <dl>
          <div>
            <dt>{t(UI.when)}</dt>
            <dd>
              {t(ev.date)}
              <br />
              {t(ev.time)}
            </dd>
          </div>
          <div>
            <dt>{t(UI.where)}</dt>
            <dd>
              <strong>{t(ev.place)}</strong>
              <br />
              {t(ev.address)}
            </dd>
          </div>
        </dl>
        <div className="event-actions">
          <a className="button solid" href={dirUrl(ev.mapsQuery)} target="_blank" rel="noopener noreferrer">
            {t(UI.directions)} <span aria-hidden="true">↗</span>
          </a>
          <a className="button outline" href={calUrl(ev)} target="_blank" rel="noopener noreferrer">
            {t(UI.addCal)}
          </a>
        </div>
      </div>
    </article>
  );
}

const STARS = Array.from({ length: 40 }, (_, i) => ({
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 61 + 7) % 100}%`,
  animationDelay: `${(i % 9) * 0.45}s`,
  transform: `scale(${0.6 + (i % 4) * 0.25})`,
}));

/* ───────────────────────── PAGE ───────────────────────── */

export default function Invite() {
  const [lang, setLang] = useState("en");
  const [playing, setPlaying] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const audioRef = useRef(null);
  const t = (v) => v?.[lang] ?? "";

  // Solid header once the opening scrolls away.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  const playMusic = async () => {
    try {
      await audioRef.current?.play();
    } catch {
      setPlaying(false);
    }
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.paused ? playMusic() : audio.pause();
  };

  const enter = (withMusic) => (e) => {
    e.preventDefault();
    if (withMusic) playMusic();
    document.getElementById("welcome")?.scrollIntoView({ behavior: "smooth" });
  };

  const rsvpHref = `https://wa.me/${RSVP_PHONE}?text=${encodeURIComponent(t(UI.rsvpMsg))}`;

  return (
    <LangCtx.Provider value={lang}>
      <div className={`site${lang === "te" ? " te" : ""}`} lang={lang}>
        <a className="skip" href="#welcome">Skip to invitation</a>

        <header className={`site-header${scrolled ? " scrolled" : ""}`}>
          <a className="monogram" href="#opening" aria-label="Back to opening">
            {COUPLE.a.en[0]}
            <span>&amp;</span>
            {COUPLE.b.en[0]}
          </a>
          <nav aria-label="Main navigation">
            <a href="#welcome">{t(UI.navWedding)}</a>
            <a href="#celebrations">{t(UI.navCelebrate)}</a>
            <a href="#rsvp">RSVP <span aria-hidden="true">↗</span></a>
          </nav>
          <div className="header-end">
            <span className="header-date">{HEADER_DATE}</span>
          </div>
        </header>

        <main>
          {/* Opening */}
          <section id="opening" className="opening section">
            <div className="opening-image" aria-hidden="true" />
            <div className="opening-overlay" aria-hidden="true" />
            <Petals />
            <div className="opening-copy">
              <p className="eyebrow">{t(UI.openEyebrow)}</p>
              <Heading as="h1" parts={[UI.openH1a, UI.openH1b]} />
              <p className="opening-note"><Lines text={t(UI.openNote)} /></p>
            </div>
            <div className="opening-bottom">
              <span>{t(UI.fromCity)}</span>
              <a href="#welcome">{t(UI.unfold)} <span aria-hidden="true">↓</span></a>
            </div>
          </section>

          {/* Welcome */}
          <section id="welcome" className="welcome section">
            <DiyaGarland />
            <Petals density={0.6} />
            <div className="welcome-copy">
              <p className="eyebrow">{t(UI.families)}</p>
              <h2 className="display couple">
                <span>{t(COUPLE.a)}</span>
                <em className="shimmer">&amp; {t(COUPLE.b)}</em>
              </h2>
              <p className="serif-lead">{t(UI.welcomeLine)}</p>
              <div className="date-stamp">
                <span>{t(UI.weekday)}</span>
                <strong>13 <i>{t(UI.month)}</i> 2027</strong>
                <span>{t(CITY)}, India</span>
              </div>
            </div>
            <div className="couple-frame">
              <div className="arch" aria-hidden="true" />
              <img src={IMG(1)} alt={`${t(COUPLE.a)} & ${t(COUPLE.b)}`} loading="lazy" />
            </div>
            <span className="margin-note">{t(UI.marginNote)}</span>
          </section>

          {/* Families */}
          <section id="families" className="families section">
            <div className="section-heading">
              <p className="eyebrow">{t(UI.blessEyebrow)}</p>
              <Heading parts={UI.blessH} />
            </div>
            <div className="family-columns">
              {FAMILIES.map((f) => (
                <div className="family-col" key={f.side.en}>
                  <h3>{t(f.side)}</h3>
                  {f.people.map((p) => <p key={p.en}>{t(p)}</p>)}
                </div>
              ))}
            </div>
            <div className="family-flower" aria-hidden="true">❀</div>
            <p className="family-footnote">{t(UI.familyNote)}</p>
          </section>

          {/* Celebrations */}
          <section id="celebrations" className="celebrations">
            <div className="celebrations-intro section">
              <p className="eyebrow">{t(UI.celebEyebrow)}</p>
              <Heading parts={UI.celebH} />
              <div className="countdown-wrap">
                <p className="countdown-label">{t(UI.countLabel)}</p>
                <Countdown />
                <span className="timezone-note">{t(UI.tz)}</span>
              </div>
              <div className="deck-hint">
                <span>{t(UI.deck1)}</span>
                <span>{t(UI.deck2)}</span>
              </div>
            </div>
            <div className="event-deck">
              {EVENTS.map((ev, i) => <EventCard key={ev.name.en} ev={ev} index={i} />)}
            </div>
          </section>

          {/* RSVP */}
          <section id="rsvp" className="rsvp section" data-fireworks="3">
            <p className="eyebrow">{t(UI.rsvpEyebrow)}</p>
            <Heading parts={UI.rsvpH} />
            <p className="rsvp-body"><Lines text={t(UI.rsvpBody)} /></p>
            <a className="button ivory" href={rsvpHref} target="_blank" rel="noopener noreferrer">
              {t(UI.rsvpBtn)} <span aria-hidden="true">↗</span>
            </a>
            <p className="rsvp-helper">{t(UI.rsvpHelp)}</p>
            <div className="rsvp-contact">
              <span>{t(UI.dayContact)}</span>
              <p>{t(DAY_CONTACT)}</p>
            </div>
            <div className="rsvp-bloom" aria-hidden="true" />
          </section>

          {/* Closing */}
          <section id="closing" className="closing section" data-fireworks="8">
            <div className="night-stars" aria-hidden="true">
              {STARS.map((s, i) => <i key={i} style={s} />)}
            </div>
            <div className="moon" aria-hidden="true" />
            <p className="eyebrow">{t(UI.closeEyebrow)}</p>
            <Heading parts={UI.closeH} />
            <p className="closing-line"><Lines text={t(UI.closeLine)} /></p>
            <p className="tap-hint">{t(UI.tapHint)}</p>
            <div className="photo-sharing">
              <span className="eyebrow">{t(UI.photoEyebrow)}</span>
              <p>{t(UI.photoBody)}</p>
              {PHOTO_LINK ? (
                <a className="button outline-light" href={PHOTO_LINK} target="_blank" rel="noopener noreferrer">
                  {t(UI.photoBtn)}
                </a>
              ) : (
                <span className="button outline-light" aria-disabled="true">{t(UI.photoSoon)}</span>
              )}
            </div>
            <div className="footer">
              <a href="#opening">{t(UI.backTop)}</a>
              <span>{COUPLE.a.en} &amp; {COUPLE.b.en} · 2027</span>
            </div>
          </section>
        </main>

        <audio
          ref={audioRef}
          src={MUSIC}
          loop
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />

        <Fireworks />

        <button
          className={`music-toggle${playing ? " playing" : ""}`}
          onClick={toggleMusic}
          aria-label={t(playing ? UI.mute : UI.play)}
          aria-pressed={playing}
        >
          <span className="music-bars" aria-hidden="true"><i /><i /><i /><i /></span>
          <span>{t(playing ? UI.musicOn : UI.musicOff)}</span>
        </button>

        <div className="lang-toggle" role="group" aria-label="Language / భాష">
          <button
            className={lang === "en" ? "active" : ""}
            onClick={() => setLang("en")}
            aria-pressed={lang === "en"}
            lang="en"
          >
            English
          </button>
          <button
            className={lang === "te" ? "active" : ""}
            onClick={() => setLang("te")}
            aria-pressed={lang === "te"}
            lang="te"
          >
            తెలుగు
          </button>
        </div>
      </div>
    </LangCtx.Provider>
  );
}