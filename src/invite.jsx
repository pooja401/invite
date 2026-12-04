import React, { useState, useEffect, useRef, createContext, useContext } from "react";
import "./invite.css";

// ---- Edit these details (every text has an English and a Telugu version) ----
const COUPLE = {
  a: { en: "Xyz", te: "ఎక్స్‌వైజెడ్" }, // edit
  b: { en: "Abc", te: "ఏబీసీ" },        // edit
};
const FLIP_SECONDS = 5;
const MUSIC = `${import.meta.env.BASE_URL}music/annul_malae_whistle.mp3`;
const IMAGES = [1, 2, 3, 4, 5].map((n) => `${import.meta.env.BASE_URL}images/${n}.jpg`);

const UI = {
  scroll: { en: "Scroll", te: "స్క్రోల్ చేయండి" },
  invited: { en: "You are invited to the wedding of", te: "వీరి వివాహ వేడుకకు మిమ్మల్ని ఆహ్వానిస్తున్నాము" },
  dates: { en: "13th to 15th March 2027", te: "2027 మార్చి 13 నుండి 15 వరకు" },
  directions: { en: "Get directions", te: "దారి చూపించు" },
  directionsShort: { en: "Directions", te: "దారి" },
  backPic: { en: "Back to picture", te: "చిత్రానికి తిరిగి" },
  back: { en: "Back", te: "వెనుకకు" },
  closing: {
    en: "We can’t wait to celebrate with you.",
    te: "మీతో కలిసి వేడుక జరుపుకోవడానికి ఎదురుచూస్తున్నాము.",
  },
  info: { en: "Info", te: "వివరాలు" },
  photo: { en: "Photo", te: "ఫోటో" },
  flipToInfo: { en: "Flip to event details", te: "వివరాలు చూడండి" },
  flipToPhoto: { en: "Flip back to the picture", te: "చిత్రానికి తిరిగి వెళ్ళండి" },
  mute: { en: "Mute music", te: "సంగీతం ఆపండి" },
  play: { en: "Play music", te: "సంగీతం ప్లే చేయండి" },
};

// One entry per picture. Each picture shows ITS OWN event on the back.
// Details marked "edit" are placeholders: replace them (both languages).
const SLIDES = [
  {
    src: IMAGES[0],
    title: { en: "Wedding", te: "వివాహం" },
    line: { en: "13th March 2027, mandua courtyard", te: "2027 మార్చి 13, మండువా ప్రాంగణం" },
    event: {
      name: { en: "Wedding", te: "వివాహం" },
      date: { en: "Saturday, 13 March 2027", te: "శనివారం, 13 మార్చి 2027" },
      time: { en: "5:00 PM", te: "సాయంత్రం 5:00" },
      place: { en: "Mandua Courtyard", te: "మండువా ప్రాంగణం" },
      address: { en: "12 Palace Road, Your City, 000000", te: "12 ప్యాలెస్ రోడ్, మీ నగరం, 000000" }, // edit
      mapsQuery: "Mandua Courtyard, Your City", // edit
    },
  },
  {
    src: IMAGES[1],
    title: { en: "Reception", te: "రిసెప్షన్" },
    line: { en: "15th March 2027, red rose palace", te: "2027 మార్చి 15, రెడ్ రోజ్ ప్యాలెస్" },
    event: {
      name: { en: "Reception", te: "రిసెప్షన్" },
      date: { en: "Monday, 15 March 2027", te: "సోమవారం, 15 మార్చి 2027" },
      time: { en: "8:00 PM", te: "రాత్రి 8:00" }, // edit
      place: { en: "Red Rose Palace", te: "రెడ్ రోజ్ ప్యాలెస్" },
      address: { en: "34 Garden Lane, Your City, 000000", te: "34 గార్డెన్ లేన్, మీ నగరం, 000000" }, // edit
      mapsQuery: "Red Rose Palace, Your City", // edit
    },
  },
  {
    src: IMAGES[2],
    title: { en: "Where it began", te: "మొదలైన చోటు" },
    line: { en: "A lotus, a flute, a quiet friendship", te: "ఒక కమలం, ఒక వేణువు, ఒక మౌన స్నేహం" },
    event: {
      name: { en: "Engagement", te: "నిశ్చితార్థం" }, // edit (placeholder event)
      date: { en: "Thursday, 11 March 2027", te: "గురువారం, 11 మార్చి 2027" }, // edit
      time: { en: "6:00 PM", te: "సాయంత్రం 6:00" }, // edit
      place: { en: "Lotus Pavilion", te: "లోటస్ పెవిలియన్" }, // edit
      address: { en: "8 Lake Road, Your City, 000000", te: "8 లేక్ రోడ్, మీ నగరం, 000000" }, // edit
      mapsQuery: "Lotus Pavilion, Your City", // edit
    },
  },
  {
    src: IMAGES[3],
    title: { en: "Mehandi", te: "మెహందీ" },
    line: { en: "Beauty, laughter and blessings", te: "అందం, నవ్వులు, ఆశీస్సులు" },
    event: {
      name: { en: "Mehandi", te: "మెహందీ" },
      date: { en: "Friday, 12 March 2027", te: "శుక్రవారం, 12 మార్చి 2027" }, // edit
      time: { en: "4:00 PM", te: "సాయంత్రం 4:00" }, // edit
      place: { en: "Jasmine Hall", te: "జాస్మిన్ హాల్" }, // edit
      address: { en: "5 Market Street, Your City, 000000", te: "5 మార్కెట్ స్ట్రీట్, మీ నగరం, 000000" }, // edit
      mapsQuery: "Jasmine Hall, Your City", // edit
    },
  },
  {
    src: IMAGES[4],
    title: { en: "Haldi", te: "హల్దీ" },
    line: { en: "Turmeric, Radiant and ready", te: "పసుపు వర్ణం, తేజస్సుతో సిద్ధం" },
    event: {
      name: { en: "Haldi", te: "హల్దీ" },
      date: { en: "Saturday, 13 March 2027", te: "శనివారం, 13 మార్చి 2027" }, // edit
      time: { en: "10:00 AM", te: "ఉదయం 10:00" }, // edit
      place: { en: "Mandua Courtyard", te: "మండువా ప్రాంగణం" }, // edit
      address: { en: "12 Palace Road, Your City, 000000", te: "12 ప్యాలెస్ రోడ్, మీ నగరం, 000000" }, // edit
      mapsQuery: "Mandua Courtyard, Your City", // edit
    },
  },
];
const TOTAL = SLIDES.length + 2; // first page + picture pages + closing page
const dirUrl = (q) =>
  "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(q);
// -----------------------------

// ---- language + fade-in helpers ----
const LangCtx = createContext("en");

// Any text: picks the language, and re-fades in when the language changes
function T({ v, as: Tag = "span", className = "", ...rest }) {
  const lang = useContext(LangCtx);
  return (
    <Tag key={lang} className={"tx " + className} {...rest}>
      {v[lang]}
    </Tag>
  );
}

function Names({ as: Tag = "h1", small = false }) {
  const lang = useContext(LangCtx);
  return (
    <Tag key={lang} className={"tx names" + (small ? " small-names" : "")}>
      {small ? (
        <>
          {COUPLE.a[lang]} &amp; {COUPLE.b[lang]}
        </>
      ) : (
        <>
          {COUPLE.a[lang]}
          <span className="amp">&amp;</span>
          {COUPLE.b[lang]}
        </>
      )}
    </Tag>
  );
}

// ---- rose petals (middle pages) ----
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

// ---- fireworks (first and last pages) ----
function Fireworks() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const x = c.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.innerWidth < 600;
    const cols = ["#ffd166", "#ff6b9d", "#ff9f45", "#7bdff2", "#f7a8ff", "#ffffff", "#e0bb62"];
    const GAP = reduce ? 3200 : phone ? 1300 : 900; // ms between launches
    const N = phone ? 42 : 72; // sparks per burst
    let w = 0, h = 0, raf = 0, next = 0;
    const rockets = [];
    const sparks = [];
    const size = () => {
      const d = window.devicePixelRatio || 1;
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * d; c.height = h * d;
      x.setTransform(d, 0, 0, d, 0, 0);
    };
    const launch = () => {
      rockets.push({
        x: w * (0.15 + Math.random() * 0.7),
        y: h + 8,
        ty: h * (0.12 + Math.random() * 0.33),
        v: h * 0.011,
        c: cols[(Math.random() * cols.length) | 0],
      });
    };
    const explode = (r) => {
      const c2 = cols[(Math.random() * cols.length) | 0];
      const power = 1.6 + Math.random() * (phone ? 1.8 : 2.6);
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2 + Math.random() * 0.1;
        const s = power * (0.55 + Math.random() * 0.45);
        sparks.push({
          x: r.x, y: r.y,
          vx: Math.cos(a) * s, vy: Math.sin(a) * s,
          life: 1, decay: 0.009 + Math.random() * 0.01,
          c: i % 2 ? r.c : c2,
          z: 1.2 + Math.random() * 1.2,
        });
      }
    };
    const tick = (t) => {
      // fade old frames so sparks leave glowing trails
      x.globalCompositeOperation = "destination-out";
      x.fillStyle = "rgba(0,0,0,0.25)";
      x.fillRect(0, 0, w, h);
      x.globalCompositeOperation = "lighter";
      if (t >= next) {
        launch();
        next = t + GAP * (0.7 + Math.random() * 0.8);
      }
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y -= r.v;
        x.fillStyle = r.c;
        x.beginPath();
        x.arc(r.x, r.y, 2, 0, 6.283);
        x.fill();
        if (r.y <= r.ty) {
          explode(r);
          rockets.splice(i, 1);
        }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.03;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        x.globalAlpha = p.life;
        x.fillStyle = p.c;
        x.beginPath();
        x.arc(p.x, p.y, p.z * (0.5 + p.life * 0.5), 0, 6.283);
        x.fill();
      }
      x.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    size();
    window.addEventListener("resize", size);
    raf = requestAnimationFrame(tick);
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
      <T as="h2" className="names small-names" v={ev.name} />
      <T as="p" className="date" v={ev.date} />
      <T as="p" className="date" v={ev.time} />
      <div className="venue">
        <T as="h3" v={ev.place} />
        <T as="p" v={ev.address} />
        <div className="btns">
          <T
            as="a"
            className="btn solid"
            v={UI.directions}
            href={dirUrl(ev.mapsQuery)}
            target="_blank"
            rel="noopener noreferrer"
          />
        </div>
      </div>
      <T as="button" className="btn backbtn" v={UI.backPic} onClick={onFlip} />
    </div>
  );
}

// Back of the closing page: every event in short form
function AllEvents({ onFlip }) {
  return (
    <div className="details">
      <div className="frame" />
      <Names as="h2" small />
      <ul className="sched">
        {SLIDES.map((s) => (
          <li key={s.event.name.en}>
            <T as="b" v={s.event.name} />
            <span>
              <T v={s.event.date} />, <T v={s.event.time} />
              <br />
              <T v={s.event.place} />{" "}
              <T
                as="a"
                v={UI.directionsShort}
                href={dirUrl(s.event.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
              />
            </span>
          </li>
        ))}
      </ul>
      <T as="button" className="btn backbtn" v={UI.back} onClick={onFlip} />
    </div>
  );
}

// A page that flips: front = children, back = details
function FlipSlide({ flipped, on, className, back, children }) {
  return (
    <section className={"slide " + className + (on ? " on" : "")}>
      <div className={"sflip" + (flipped ? " flipped" : "")}>
        <div className="sface sfront">{children}</div>
        <div className="sface sback">{back}</div>
      </div>
    </section>
  );
}

function Invite() {
  const [lang, setLang] = useState("en");
  const [active, setActive] = useState(0);
  const [flips, setFlips] = useState({});
  const [seen, setSeen] = useState({});
  const [left, setLeft] = useState(FLIP_SECONDS);
  const [prog, setProg] = useState(0);
  const L = (v) => v[lang];

  // ---- music ----
  const audioRef = useRef(null);
  const userMuted = useRef(false);
  const [playing, setPlaying] = useState(false);

  const tryPlay = () => {
    const a = audioRef.current;
    if (!a) return Promise.resolve(false);
    return a
      .play()
      .then(() => {
        setPlaying(true);
        return true;
      })
      .catch(() => false);
  };

  const toggleMusic = () => {
    const a = audioRef.current;
    if (a.paused) {
      userMuted.current = false;
      tryPlay();
    } else {
      userMuted.current = true;
      a.pause();
      setPlaying(false);
    }
  };

  // Browsers block autoplay, so start on the guest's first real tap
  useEffect(() => {
    const events = ["pointerup", "click", "keydown", "touchend"];
    const off = () => events.forEach((e) => window.removeEventListener(e, start));
    const start = () => {
      if (userMuted.current) return;
      tryPlay().then((ok) => {
        if (ok) off();
      });
    };
    events.forEach((e) => window.addEventListener(e, start));
    return off;
  }, []);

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
  // fireworks on the first page and on the front of the last page; petals elsewhere
  const fire = active === 0 || (active === TOTAL - 1 && !flips[TOTAL - 1]);

  return (
    <LangCtx.Provider value={lang}>
      <div className={"flip" + (lang === "te" ? " te" : "")} lang={lang}>
        <div className="scroller" onScroll={onScroll}>
          <div className="track">
            {Array.from({ length: TOTAL }, (_, i) => (
              <div key={i} className="snap" style={{ top: `${i * 100}svh` }} aria-hidden="true" />
            ))}

            {/* Page 1: never flips */}
            <section className={"slide hero" + (active === 0 ? " on" : "")}>
              <div className="frame" />
              <T as="p" className="small" v={UI.invited} />
              <Names as="h1" />
              <T as="p" className="small" v={UI.dates} />
              <div className="cue" aria-hidden="true">
                <T v={UI.scroll} />
                <i />
              </div>
            </section>

            {/* Pages 2 to 6: pictures, each with its own event on the back */}
            {SLIDES.map((s, i) => (
              <FlipSlide
                key={i}
                className="pic"
                on={active === i + 1}
                flipped={!!flips[i + 1]}
                back={<Details ev={s.event} onFlip={() => flipPage(i + 1)} />}
              >
                <img className="bg" src={s.src} alt="" />
                <img className="fg" src={s.src} alt={L(s.title)} />
                <div className="cap">
                  <T as="h2" v={s.title} />
                  <T as="p" v={s.line} />
                </div>
              </FlipSlide>
            ))}

            {/* Last page: back lists all events */}
            <FlipSlide
              className="end"
              on={active === TOTAL - 1}
              flipped={!!flips[TOTAL - 1]}
              back={<AllEvents onFlip={() => flipPage(TOTAL - 1)} />}
            >
              <div className="frame" />
              <Names as="h2" small />
              <T as="p" className="small" v={UI.closing} />
            </FlipSlide>
          </div>
        </div>

        <audio ref={audioRef} src={MUSIC} loop preload="auto" />

        {fire ? <Fireworks key="fireworks" /> : <Petals key="petals" />}

        <div className="rail" aria-hidden="true">
          <i style={{ height: prog * 100 + "%" }} />
        </div>

        {/* Language (top right) */}
        <button
          className="langbtn"
          onClick={() => setLang(lang === "en" ? "te" : "en")}
          aria-label={lang === "en" ? "Switch to Telugu" : "Switch to English"}
        >
          {lang === "en" ? "తెలుగు" : "English"}
        </button>

        {/* Mute / unmute (bottom left) */}
        <button
          className="musicbtn"
          onClick={toggleMusic}
          aria-label={L(playing ? UI.mute : UI.play)}
          aria-pressed={playing}
        >
          <svg
            width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
          >
            <path d="M11 5 6 9H3v6h3l5 4z" />
            {playing ? (
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
            ) : (
              <path d="M16 9l5 6M21 9l-5 6" />
            )}
          </svg>
        </button>

        {active > 0 && (
          <button
            className="flipbtn"
            onClick={toggle}
            aria-label={L(isFlipped ? UI.flipToPhoto : UI.flipToInfo)}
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
            <span>{L(isFlipped ? UI.photo : UI.info)}</span>
          </button>
        )}
        {pending && (
          <div className="hint">
            {lang === "te" ? `${left} సెకన్లలో తిరుగుతుంది` : `Flips in ${left}s`}
          </div>
        )}
      </div>
    </LangCtx.Provider>
  );
}
export default Invite;