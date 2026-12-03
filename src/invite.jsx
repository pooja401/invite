import React, { useState, useEffect, useRef } from "react";
import "./invite.css";
// ---- Edit these details ----
const COUPLE = { a: "Xyz", b: "Abc" };
const EVENT = {
  date: "Saturday, 14 February 2027",
  schedule: [
    { time: "10:00 AM", name: "Haldi" },
    { time: "5:00 PM", name: "Wedding ceremony" },
    { time: "8:00 PM", name: "Dinner and celebration" },
  ],
  venue: "Rose Garden Palace",
  address: "12 Palace Road, Your City, 000000",
  mapsQuery: "Rose Garden Palace, Your City",
  notes: [
    "Parking is available at the main gate.",
    "The venue is 20 minutes from the central railway station.",
    "Please arrive 15 minutes before the ceremony.",
  ],
};
const AUTO_FLIP_SECONDS = 15;
const IMAGES = [1, 2, 3, 4, 5].map((n) => `${import.meta.env.BASE_URL}images/${n}.jpg`);
const SLIDES = [
  { src: IMAGES[0], title: "The vows", line: "Seven steps, one promise" },
  { src: IMAGES[1], title: "Together", line: "Every garland a little brighter" },
  { src: IMAGES[2], title: "Where it began", line: "A lotus, a flute, a quiet friendship" },
  { src: IMAGES[3], title: "Haldi", line: "Turmeric, laughter and blessings" },
  { src: IMAGES[4], title: "The bride", line: "Radiant and ready" },
];
// -----------------------------

function Petals() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const x = c.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cols = ["#e8567a", "#f48fb1", "#c2185b", "#ffc1d6", "#f06292"];
    let w = 0, h = 0, raf = 0;
    const make = (init) => ({
      x: Math.random() * window.innerWidth,
      y: init ? Math.random() * window.innerHeight : -20,
      s: 7 + Math.random() * 9,
      vy: 0.6 + Math.random() * 1.1,
      sw: Math.random() * Math.PI * 2,
      sp: 0.012 + Math.random() * 0.02,
      r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.05,
      c: cols[(Math.random() * cols.length) | 0],
    });
    const ps = Array.from({ length: reduce ? 8 : 36 }, () => make(true));
    const size = () => {
      const d = window.devicePixelRatio || 1;
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * d; c.height = h * d;
      x.setTransform(d, 0, 0, d, 0, 0);
    };
    const draw = (p) => {
      x.save();
      x.translate(p.x, p.y);
      x.rotate(p.r);
      x.scale(0.55 + Math.abs(Math.cos(p.sw * 2)) * 0.45, 1);
      x.fillStyle = p.c;
      x.globalAlpha = 0.92;
      x.beginPath();
      x.moveTo(0, -p.s);
      x.bezierCurveTo(p.s * 0.9, -p.s * 0.6, p.s * 0.7, p.s * 0.6, 0, p.s);
      x.bezierCurveTo(-p.s * 0.7, p.s * 0.6, -p.s * 0.9, -p.s * 0.6, 0, -p.s);
      x.fill();
      x.restore();
    };
    const tick = () => {
      x.clearRect(0, 0, w, h);
      ps.forEach((p, i) => {
        p.sw += p.sp;
        p.x += Math.sin(p.sw) * 1.1;
        p.y += p.vy;
        p.r += p.vr;
        if (p.y > h + 20) ps[i] = make(false);
        draw(ps[i]);
      });
      raf = requestAnimationFrame(tick);
    };
    size();
    window.addEventListener("resize", size);
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, []);
  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}

function Front({ onScroll }) {
  return (
    <div className="face front" onScroll={onScroll}>
      <div className="track">
        <section className="slide hero">
          <div className="frame" />
          <p className="small">You are invited to the wedding of</p>
          <h1 className="names">
            {COUPLE.a}
            <span className="amp">&amp;</span>
            {COUPLE.b}
          </h1>
          <p className="small">{EVENT.date}</p>
          <div className="cue" aria-hidden="true">
            <span>Scroll</span>
            <i />
          </div>
        </section>
        {SLIDES.map((s, i) => (
          <section className="slide pic" key={i}>
            <img className="bg" src={s.src} alt="" />
            <img className="fg" src={s.src} alt={s.title} />
            <div className="cap">
              <h2>{s.title}</h2>
              <p>{s.line}</p>
            </div>
          </section>
        ))}
        <section className="slide end">
          <div className="frame" />
          <h2 className="names small-names">
            {COUPLE.a} &amp; {COUPLE.b}
          </h2>
          <p className="small">Flip the card for the day’s details and directions.</p>
        </section>
      </div>
    </div>
  );
}

function Back() {
  const dir = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(EVENT.mapsQuery);
  const view = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(EVENT.mapsQuery);
  return (
    <div className="face back">
      <div className="details">
        <div className="frame" />
        <p className="small">Event details</p>
        <h2 className="names small-names">
          {COUPLE.a} &amp; {COUPLE.b}
        </h2>
        <p className="date">{EVENT.date}</p>
        <ul className="sched">
          {EVENT.schedule.map((e) => (
            <li key={e.name}>
              <b>{e.time}</b>
              <span>{e.name}</span>
            </li>
          ))}
        </ul>
        <div className="venue">
          <h3>{EVENT.venue}</h3>
          <p>{EVENT.address}</p>
          <div className="btns">
            <a className="btn solid" href={dir} target="_blank" rel="noopener noreferrer">Get directions</a>
            <a className="btn" href={view} target="_blank" rel="noopener noreferrer">View on map</a>
          </div>
        </div>
        <ul className="notes">
          {EVENT.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Invite() {
  const [flipped, setFlipped] = useState(false);
  const [auto, setAuto] = useState(true);
  const [left, setLeft] = useState(AUTO_FLIP_SECONDS);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, [auto]);

  useEffect(() => {
    if (auto && left <= 0) {
      setFlipped(true);
      setAuto(false);
    }
  }, [left, auto]);

  const toggle = () => {
    setAuto(false);
    setFlipped((f) => !f);
  };
  const onScroll = (e) => {
    const el = e.currentTarget;
    setProg(el.scrollTop / (el.scrollHeight - el.clientHeight || 1));
  };

  const R = 24, C = 2 * Math.PI * R;
  return (
    <div className={"flip" + (flipped ? " flipped" : "")}>
      <div className="card">
        <Front onScroll={onScroll} />
        <Back />
      </div>
      <Petals />
      <div className="rail" aria-hidden="true" style={{ opacity: flipped ? 0 : 1 }}>
        <i style={{ height: prog * 100 + "%" }} />
      </div>
      <button className="flipbtn" onClick={toggle} aria-label={flipped ? "Back to invitation" : "Flip to event details"}>
        <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r={R} className="ring-bg" />
          {auto && (
            <circle
              cx="28" cy="28" r={R} className="ring"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - left / AUTO_FLIP_SECONDS)}
              transform="rotate(-90 28 28)"
            />
          )}
        </svg>
        <span>{flipped ? "Invite" : "Flip"}</span>
      </button>
      {auto && !flipped && <div className="hint">Flips to details in {left}s</div>}
    </div>
  );
}
export default Invite;