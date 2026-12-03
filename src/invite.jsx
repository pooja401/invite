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
const FLIP_SECONDS = 5;
const IMAGES = [1, 2, 3, 4, 5].map((n) => `${import.meta.env.BASE_URL}images/${n}.jpg`);
const SLIDES = [
  { src: IMAGES[0], title: "The vows", line: "Seven steps, one promise" },
  { src: IMAGES[1], title: "Together", line: "Every garland a little brighter" },
  { src: IMAGES[2], title: "Where it began", line: "A lotus, a flute, a quiet friendship" },
  { src: IMAGES[3], title: "Haldi", line: "Turmeric, laughter and blessings" },
  { src: IMAGES[4], title: "The bride", line: "Radiant and ready" },
];
const TOTAL = SLIDES.length + 2; // first page + picture pages + closing page
// -----------------------------

function Petals() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const x = c.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.innerWidth < 600;
    const cols = ["#e8567a", "#f48fb1", "#c2185b", "#ffc1d6", "#f06292"];
    // Phone: a handful of tiny petals. Larger screens: a few more.
    const COUNT = reduce ? 3 : phone ? 7 : 22;
    const MIN = phone ? 3 : 5;      // smallest petal size
    const RANGE = phone ? 3 : 5;    // extra random size
    let w = 0, h = 0, raf = 0;
    const make = (init) => ({
      x: Math.random() * window.innerWidth,
      y: init ? Math.random() * window.innerHeight : -20,
      s: MIN + Math.random() * RANGE,
      vy: 0.5 + Math.random() * 0.8,
      sw: Math.random() * Math.PI * 2,
      sp: 0.012 + Math.random() * 0.02,
      r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.05,
      c: cols[(Math.random() * cols.length) | 0],
    });
    const ps = Array.from({ length: COUNT }, () => make(true));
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
      x.globalAlpha = 0.85;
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
        p.x += Math.sin(p.sw) * 0.9;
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

function Details({ onFlip }) {
  const dir = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(EVENT.mapsQuery);
  const view = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(EVENT.mapsQuery);
  return (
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
      <button className="btn solid backbtn" onClick={onFlip}>Back to picture</button>
    </div>
  );
}

// A page that flips: front = children, back = event details
function FlipSlide({ flipped, className, onFlip, children }) {
  return (
    <section className={"slide " + className}>
      <div className={"sflip" + (flipped ? " flipped" : "")}>
        <div className="sface sfront">{children}</div>
        <div className="sface sback">
          <Details onFlip={onFlip} />
        </div>
      </div>
    </section>
  );
}

function Invite() {
  const [active, setActive] = useState(0); // page currently in view
  const [flips, setFlips] = useState({}); // page index -> flipped?
  const [seen, setSeen] = useState({}); // pages that already auto-flipped or were flipped by hand
  const [left, setLeft] = useState(FLIP_SECONDS);
  const [prog, setProg] = useState(0);

  // first page (0) never flips; other pages auto-flip once
  const pending = active > 0 && !seen[active];

  useEffect(() => {
    if (!pending) return;
    setLeft(FLIP_SECONDS);
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, [active, pending]);

  useEffect(() => {
    if (pending && left <= 0) {
      setFlips((f) => ({ ...f, [active]: true }));
      setSeen((s) => ({ ...s, [active]: true }));
      setLeft(FLIP_SECONDS);
    }
  }, [left, pending, active]);

  const flipPage = (i) => {
    setSeen((s) => ({ ...s, [i]: true }));
    setFlips((f) => ({ ...f, [i]: !f[i] }));
  };
  const toggle = () => flipPage(active);

  const onScroll = (e) => {
    const el = e.currentTarget;
    setProg(el.scrollTop / (el.scrollHeight - el.clientHeight || 1));
    const i = Math.round(el.scrollTop / el.clientHeight);
    setActive(Math.max(0, Math.min(TOTAL - 1, i)));
  };

  const R = 24, C = 2 * Math.PI * R;
  const isFlipped = !!flips[active];

  return (
    <div className="flip">
      <div className="scroller" onScroll={onScroll}>
        <div className="track">
{Array.from({ length: TOTAL }, (_, i) => (
    <div key={i} className="snap" style={{ top: `${i * 100}svh` }} aria-hidden="true" />
  ))}

          {/* Page 1: never flips */}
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

          {/* Pages 2 to 6: pictures, each flips */}
          {SLIDES.map((s, i) => (
            <FlipSlide key={i} className="pic" flipped={!!flips[i + 1]} onFlip={() => flipPage(i + 1)}>
              <img className="bg" src={s.src} alt="" />
              <img className="fg" src={s.src} alt={s.title} />
              <div className="cap">
                <h2>{s.title}</h2>
                <p>{s.line}</p>
              </div>
            </FlipSlide>
          ))}

          {/* Last page: also flips */}
          <FlipSlide className="end" flipped={!!flips[TOTAL - 1]} onFlip={() => flipPage(TOTAL - 1)}>
            <div className="frame" />
            <h2 className="names small-names">
              {COUPLE.a} &amp; {COUPLE.b}
            </h2>
            <p className="small">We can’t wait to celebrate with you.</p>
          </FlipSlide>
        </div>
      </div>

      <Petals />

      <div className="rail" aria-hidden="true">
        <i style={{ height: prog * 100 + "%" }} />
      </div>

      {active > 0 && (
        <button
          className="flipbtn"
          onClick={toggle}
          aria-label={isFlipped ? "Flip back to the picture" : "Flip to event details"}
        >
          <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
            <circle cx="28" cy="28" r={R} className="ring-bg" />
            {pending && (
              <circle
                cx="28" cy="28" r={R} className="ring"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - left / FLIP_SECONDS)}
                transform="rotate(-90 28 28)"
              />
            )}
          </svg>
          <span>{isFlipped ? "Photo" : "Info"}</span>
        </button>
      )}
      {pending && <div className="hint">Flips in {left}s</div>}
    </div>
  );
}
export default Invite;