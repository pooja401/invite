import React, { useState, useEffect, useRef } from "react";
import "./invite.css";
// ---- Edit these details ----
const COUPLE = { a: "Xyz", b: "Abc" };
const FLIP_SECONDS = 5;
const IMAGES = [1, 2, 3, 4, 5].map((n) => `${import.meta.env.BASE_URL}images/${n}.jpg`);

// One entry per picture. Each picture shows ITS OWN event on the back.
// Dates, times and venues marked "edit" are placeholders: replace them.
const SLIDES = [
  {
    src: IMAGES[0], title: "Wedding", line: "13th March 2027, mandua courtyard",
    event: {
      name: "Wedding",
      date: "Saturday, 13 March 2027",
      time: "5:00 PM",
      place: "Mandua Courtyard",
      address: "12 Palace Road, Your City, 000000", // edit
      mapsQuery: "Mandua Courtyard, Your City",     // edit
    },
  },
  {
    src: IMAGES[1], title: "Reception", line: "15th March 2027, red rose palace",
    event: {
      name: "Reception",
      date: "Monday, 15 March 2027",
      time: "8:00 PM",                              // edit
      place: "Red Rose Palace",
      address: "34 Garden Lane, Your City, 000000", // edit
      mapsQuery: "Red Rose Palace, Your City",      // edit
    },
  },
  {
    src: IMAGES[2], title: "Where it began", line: "A lotus, a flute, a quiet friendship",
    event: {
      name: "Engagement",                           // edit (placeholder event)
      date: "Thursday, 11 March 2027",              // edit
      time: "6:00 PM",                              // edit
      place: "Lotus Pavilion",                      // edit
      address: "8 Lake Road, Your City, 000000",    // edit
      mapsQuery: "Lotus Pavilion, Your City",       // edit
    },
  },
  {
    src: IMAGES[3], title: "Mehandi", line: "Beauty, laughter and blessings",
    event: {
      name: "Mehandi",
      date: "Friday, 12 March 2027",                // edit
      time: "4:00 PM",                              // edit
      place: "Jasmine Hall",                        // edit
      address: "5 Market Street, Your City, 000000",// edit
      mapsQuery: "Jasmine Hall, Your City",         // edit
    },
  },
  {
    src: IMAGES[4], title: "Haldi", line: "Turmeric, Radiant and ready",
    event: {
      name: "Haldi",
      date: "Saturday, 13 March 2027",              // edit
      time: "10:00 AM",                             // edit
      place: "Mandua Courtyard",                    // edit
      address: "12 Palace Road, Your City, 000000", // edit
      mapsQuery: "Mandua Courtyard, Your City",     // edit
    },
  },
];
const TOTAL = SLIDES.length + 2; // first page + picture pages + closing page
const dirUrl = (q) =>
  "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(q);
// -----------------------------

function Petals() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const x = c.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.innerWidth < 600;
    const cols = ["#e8567a", "#f48fb1", "#c2185b", "#ffc1d6", "#f06292"];
    const COUNT = reduce ? 3 : phone ? 7 : 22;
    const MIN = phone ? 3 : 5;
    const RANGE = phone ? 3 : 5;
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

// Back of a picture: only name, date, time, place and directions for that event
function Details({ ev, onFlip }) {
  return (
    <div className="details">
      <div className="frame" />
      <h2 className="names small-names">{ev.name}</h2>
      <p className="date">{ev.date}</p>
      <p className="date">{ev.time}</p>
      <div className="venue">
        <h3>{ev.place}</h3>
        <p>{ev.address}</p>
        <div className="btns">
          <a className="btn solid" href={dirUrl(ev.mapsQuery)} target="_blank" rel="noopener noreferrer">
            Get directions
          </a>
        </div>
      </div>
      <button className="btn backbtn" onClick={onFlip}>Back to picture</button>
    </div>
  );
}

// Back of the closing page: every event in short form
function AllEvents({ onFlip }) {
  return (
    <div className="details">
      <div className="frame" />
      <h2 className="names small-names">
        {COUPLE.a} &amp; {COUPLE.b}
      </h2>
      <ul className="sched">
        {SLIDES.map((s) => (
          <li key={s.event.name}>
            <b>{s.event.name}</b>
            <span>
              {s.event.date}, {s.event.time}
              <br />
              {s.event.place}{" "}
              <a href={dirUrl(s.event.mapsQuery)} target="_blank" rel="noopener noreferrer">
                Directions
              </a>
            </span>
          </li>
        ))}
      </ul>
      <button className="btn backbtn" onClick={onFlip}>Back</button>
    </div>
  );
}

// A page that flips: front = children, back = details
function FlipSlide({ flipped, className, back, children }) {
  return (
    <section className={"slide " + className}>
      <div className={"sflip" + (flipped ? " flipped" : "")}>
        <div className="sface sfront">{children}</div>
        <div className="sface sback">{back}</div>
      </div>
    </section>
  );
}

function Invite() {
  const [active, setActive] = useState(0);
  const [flips, setFlips] = useState({});
  const [seen, setSeen] = useState({});
  const [left, setLeft] = useState(FLIP_SECONDS);
  const [prog, setProg] = useState(0);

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
            <p className="small">13th to 15th March 2027</p>
            <div className="cue" aria-hidden="true">
              <span>Scroll</span>
              <i />
            </div>
          </section>

          {/* Pages 2 to 6: pictures, each with its own event on the back */}
          {SLIDES.map((s, i) => (
            <FlipSlide
              key={i}
              className="pic"
              flipped={!!flips[i + 1]}
              back={<Details ev={s.event} onFlip={() => flipPage(i + 1)} />}
            >
              <img className="bg" src={s.src} alt="" />
              <img className="fg" src={s.src} alt={s.title} />
              <div className="cap">
                <h2>{s.title}</h2>
                <p>{s.line}</p>
              </div>
            </FlipSlide>
          ))}

          {/* Last page: back lists all events */}
          <FlipSlide
            className="end"
            flipped={!!flips[TOTAL - 1]}
            back={<AllEvents onFlip={() => flipPage(TOTAL - 1)} />}
          >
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
