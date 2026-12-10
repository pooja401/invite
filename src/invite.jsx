import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import "./invite.css";

/*
 * WEDDING INVITATION
 * Update the couple names, dates, venues and addresses below.
 * Keep your images in public/images/1.jpg ... public/images/5.jpg
 * Keep your music file in public/music/annul_malae_whistle.mp3
 */

const COUPLE = {
  a: { en: "Xyz", te: "ఎక్స్‌వైజెడ్" },
  b: { en: "Abc", te: "ఏబీసీ" },
};

const MUSIC = `${import.meta.env.BASE_URL}music/annul_malae_whistle.mp3`;
const IMAGES = [1, 2, 3, 4, 5].map(
  (n) => `${import.meta.env.BASE_URL}images/${n}.jpg`
);

const UI = {
  scroll: { en: "Scroll to discover", te: "మరిన్ని వివరాల కోసం స్క్రోల్ చేయండి" },
  invited: {
    en: "Together with our families, we invite you to celebrate",
    te: "మా కుటుంబ సభ్యుల ఆశీస్సులతో, మా వివాహ వేడుకకు మిమ్మల్ని ఆహ్వానిస్తున్నాము",
  },
  dates: {
    en: "13th – 15th March 2027",
    te: "2027 మార్చి 13 – 15",
  },
  directions: { en: "Get directions", te: "దారి చూపించు" },
  directionsShort: { en: "View map", te: "మ్యాప్ చూడండి" },
  backPic: { en: "Return to photograph", te: "చిత్రానికి తిరిగి వెళ్ళండి" },
  back: { en: "Back to invitation", te: "ఆహ్వానానికి తిరిగి" },
  closing: {
    en: "We would be honoured by your presence and can't wait to celebrate with you.",
    te: "మీ రాకతో మా వేడుక మరింత ఆనందంగా మారుతుంది. మీ కోసం ఎదురుచూస్తున్నాము.",
  },
  info: { en: "Details", te: "వివరాలు" },
  photo: { en: "Photo", te: "ఫోటో" },
  flipToInfo: { en: "View event details", te: "వేడుక వివరాలు చూడండి" },
  flipToPhoto: { en: "Return to photograph", te: "చిత్రానికి తిరిగి వెళ్ళండి" },
  mute: { en: "Mute music", te: "సంగీతం ఆపండి" },
  play: { en: "Play music", te: "సంగీతం వినండి" },
  together: { en: "A celebration of love", te: "ప్రేమ వేడుక" },
  family: { en: "Request the pleasure of your company", te: "మీ రాకను మనస్ఫూర్తిగా ఆహ్వానిస్తున్నాము" },
};

// Each photograph has its own event information on the reverse.
const SLIDES = [
  {
    src: IMAGES[0],
    title: { en: "The Wedding", te: "వివాహం" },
    line: {
      en: "Two hearts, one beautiful beginning",
      te: "రెండు మనసులు, ఒక అందమైన ఆరంభం",
    },
    event: {
      name: { en: "Wedding Ceremony", te: "వివాహ వేడుక" },
      date: { en: "Saturday, 13 March 2027", te: "శనివారం, 13 మార్చి 2027" },
      time: { en: "5:00 PM", te: "సాయంత్రం 5:00" },
      place: { en: "Mandua Courtyard", te: "మండువా ప్రాంగణం" },
      address: {
        en: "12 Palace Road, Your City, 000000",
        te: "12 ప్యాలెస్ రోడ్, మీ నగరం, 000000",
      },
      mapsQuery: "Mandua Courtyard, Hyderabad, Telangana",
    },
  },
  {
    src: IMAGES[1],
    title: { en: "The Reception", te: "రిసెప్షన్" },
    line: {
      en: "An evening of joy, laughter and togetherness",
      te: "ఆనందం, నవ్వులు, ఆత్మీయతలతో ఒక అందమైన సాయంత్రం",
    },
    event: {
      name: { en: "Reception", te: "రిసెప్షన్" },
      date: { en: "Monday, 15 March 2027", te: "సోమవారం, 15 మార్చి 2027" },
      time: { en: "8:00 PM", te: "రాత్రి 8:00" },
      place: { en: "Red Rose Palace", te: "రెడ్ రోజ్ ప్యాలెస్" },
      address: {
        en: "34 Garden Lane, Your City, 000000",
        te: "34 గార్డెన్ లేన్, మీ నగరం, 000000",
      },
      mapsQuery: "Red Rose Palace, Hyderabad, Telangana",
    },
  },
  {
    src: IMAGES[2],
    title: { en: "Our Story", te: "మా కథ" },
    line: {
      en: "A little friendship, a lifetime of love",
      te: "చిన్న పరిచయం, జీవితాంతం నిలిచే ప్రేమ",
    },
    event: {
      name: { en: "Engagement", te: "నిశ్చితార్థం" },
      date: { en: "Thursday, 11 March 2027", te: "గురువారం, 11 మార్చి 2027" },
      time: { en: "6:00 PM", te: "సాయంత్రం 6:00" },
      place: { en: "Lotus Pavilion", te: "లోటస్ పెవిలియన్" },
      address: {
        en: "8 Lake Road, Your City, 000000",
        te: "8 లేక్ రోడ్, మీ నగరం, 000000",
      },
      mapsQuery: "Lotus Pavilion, Hyderabad, Telangana",
    },
  },
  {
    src: IMAGES[3],
    title: { en: "Mehendi", te: "మెహందీ" },
    line: {
      en: "Intricate designs and endless smiles",
      te: "అందమైన మెహందీ, అంతులేని చిరునవ్వులు",
    },
    event: {
      name: { en: "Mehendi Ceremony", te: "మెహందీ వేడుక" },
      date: { en: "Friday, 12 March 2027", te: "శుక్రవారం, 12 మార్చి 2027" },
      time: { en: "4:00 PM", te: "సాయంత్రం 4:00" },
      place: { en: "Jasmine Hall", te: "జాస్మిన్ హాల్" },
      address: {
        en: "5 Market Street, Your City, 000000",
        te: "5 మార్కెట్ స్ట్రీట్, మీ నగరం, 000000",
      },
      mapsQuery: "Jasmine Hall, Hyderabad, Telangana",
    },
  },
  {
    src: IMAGES[4],
    title: { en: "Haldi", te: "హల్దీ" },
    line: {
      en: "Sunshine, turmeric and happy beginnings",
      te: "పసుపు పరిమళం, ఆనందం, శుభారంభం",
    },
    event: {
      name: { en: "Haldi Ceremony", te: "హల్దీ వేడుక" },
      date: { en: "Saturday, 13 March 2027", te: "శనివారం, 13 మార్చి 2027" },
      time: { en: "10:00 AM", te: "ఉదయం 10:00" },
      place: { en: "Mandua Courtyard", te: "మండువా ప్రాంగణం" },
      address: {
        en: "12 Palace Road, Your City, 000000",
        te: "12 ప్యాలెస్ రోడ్, మీ నగరం, 000000",
      },
      mapsQuery: "Mandua Courtyard, Hyderabad, Telangana",
    },
  },
];

const TOTAL = SLIDES.length + 2;
const dirUrl = (query) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;

const LangCtx = createContext("en");

function T({ v, as: Tag = "span", className = "", ...rest }) {
  const lang = useContext(LangCtx);
  return (
    <Tag key={lang} className={`tx ${className}`} {...rest}>
      {v?.[lang] ?? ""}
    </Tag>
  );
}

function Names({ as: Tag = "h1", small = false }) {
  const lang = useContext(LangCtx);
  return (
    <Tag className={`tx names${small ? " small-names" : ""}`}>
      {small ? (
        <>
          {COUPLE.a[lang]} <span className="amp">&amp;</span> {COUPLE.b[lang]}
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

// Soft falling rose petals. Animation pauses when reduced motion is requested.
function Petals() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const colors = ["#d9899c", "#eab1b9", "#b85d76", "#f3d0d0"];
    const count = window.innerWidth < 600 ? 9 : 18;
    let width = 0;
    let height = 0;
    let frame = 0;

    const createPetal = (initial = false) => ({
      x: Math.random() * width,
      y: initial ? Math.random() * height : -20,
      size: 3 + Math.random() * 5,
      speed: 0.45 + Math.random() * 0.65,
      sway: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI,
      color: colors[Math.floor(Math.random() * colors.length)],
    });

    let petals = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      petals = Array.from({ length: count }, () => createPetal(true));
    };

    const drawPetal = (petal) => {
      ctx.save();
      ctx.translate(petal.x, petal.y);
      ctx.rotate(petal.rotation);
      ctx.fillStyle = petal.color;
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.ellipse(0, 0, petal.size * 0.65, petal.size, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      petals.forEach((petal, index) => {
        petal.sway += 0.012;
        petal.x += Math.sin(petal.sway) * 0.55;
        petal.y += petal.speed;
        petal.rotation += 0.008;

        if (petal.y > height + 20) {
          petals[index] = createPetal();
        } else {
          drawPetal(petal);
        }
      });
      frame = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="petals" aria-hidden="true" />;
}

function Details({ event, onFlip }) {
  const lang = useContext(LangCtx);

  return (
    <div className="details">
      <div className="frame" aria-hidden="true" />
      <T as="p" className="small" v={UI.together} />
      <T as="h2" className="names small-names" v={event.name} />
      <div className="ornament" aria-hidden="true">✧ ❧ ✧</div>

      <p className="date">{event.date[lang]}</p>
      <p className="date">{event.time[lang]}</p>

      <div className="venue">
        <T as="h3" v={event.place} />
        <T as="p" v={event.address} />
        <div className="btns">
          <T
            as="a"
            className="btn solid"
            v={UI.directions}
            href={dirUrl(event.mapsQuery)}
            target="_blank"
            rel="noopener noreferrer"
          />
        </div>
      </div>

      <button className="btn backbtn" onClick={onFlip}>
        <T v={UI.backPic} />
      </button>
    </div>
  );
}

function AllEvents({ onFlip }) {
  const lang = useContext(LangCtx);

  return (
    <div className="details">
      <div className="frame" aria-hidden="true" />
      <T as="p" className="small" v={UI.family} />
      <Names as="h2" small />
      <div className="ornament" aria-hidden="true">✧ ❧ ✧</div>

      <ul className="sched">
        {SLIDES.map((slide) => (
          <li key={slide.event.name.en}>
            <strong>{slide.event.name[lang]}</strong>
            <span>
              {slide.event.date[lang]}
              <br />
              {slide.event.time[lang]}
              <br />
              {slide.event.place[lang]}
              <br />
              <a
                href={dirUrl(slide.event.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {UI.directionsShort[lang]}
              </a>
            </span>
          </li>
        ))}
      </ul>

      <button className="btn backbtn" onClick={onFlip}>
        <T v={UI.back} />
      </button>
    </div>
  );
}

function FlipSlide({ flipped, on, className = "", back, children }) {
  return (
    <section className={`slide ${className}${on ? " on" : ""}`}>
      <div className={`sflip${flipped ? " flipped" : ""}`}>
        <div className="sface sfront">{children}</div>
        <div className="sface sback">{back}</div>
      </div>
    </section>
  );
}

export default function Invite() {
  const [lang, setLang] = useState("en");
  const [active, setActive] = useState(0);
  const [flips, setFlips] = useState({});
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const scrollerRef = useRef(null);
  const audioRef = useRef(null);
  const userPaused = useRef(false);

  const text = (value) => value[lang];
  const isFlipped = Boolean(flips[active]);

  const flipPage = (index) => {
    setFlips((current) => ({
      ...current,
      [index]: !current[index],
    }));
  };

  const toggleCurrentPage = () => flipPage(active);

  const handleScroll = (event) => {
    const element = event.currentTarget;
    const maxScroll = element.scrollHeight - element.clientHeight;
    setProgress(maxScroll > 0 ? element.scrollTop / maxScroll : 0);

    const page = Math.round(element.scrollTop / element.clientHeight);
    setActive(Math.max(0, Math.min(TOTAL - 1, page)));
  };

  const playMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return false;

    try {
      await audio.play();
      setPlaying(true);
      return true;
    } catch {
      setPlaying(false);
      return false;
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPaused.current = false;
      await playMusic();
    } else {
      userPaused.current = true;
      audio.pause();
      setPlaying(false);
    }
  };

  // Browsers generally require a guest interaction before audio can start.
  useEffect(() => {
    const startAudio = () => {
      if (userPaused.current) return;
      playMusic();
    };

    const events = ["pointerdown", "keydown"];
    events.forEach((name) =>
      window.addEventListener(name, startAudio, { once: true })
    );

    return () => {
      events.forEach((name) =>
        window.removeEventListener(name, startAudio)
      );
    };
    // The audio element is stable for the lifetime of this component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) audio.pause();
    };
  }, []);

  const circumference = 2 * Math.PI * 24;
  return (
    <LangCtx.Provider value={lang}>
      <main className={`flip${lang === "te" ? " te" : ""}`} lang={lang}>
        <div className="scroller" ref={scrollerRef} onScroll={handleScroll}>
          <div className="track">
            {Array.from({ length: TOTAL }, (_, index) => (
              <div
                key={`snap-${index}`}
                className="snap"
                style={{ top: `${index * 100}svh` }}
                aria-hidden="true"
              />
            ))}

            {/* Opening invitation */}
            <section className={`slide hero${active === 0 ? " on" : ""}`}>
              <div className="frame" aria-hidden="true" />
              <div className="hero-content">
                <div className="monogram" aria-hidden="true">❧</div>
                <T as="p" className="small eyebrow" v={UI.together} />
                <T as="p" className="invitation-line" v={UI.invited} />
                <Names as="h1" />
                <div className="ornament" aria-hidden="true">✧ ── ❧ ── ✧</div>
                <T as="p" className="small date-line" v={UI.dates} />
                <T as="p" className="small family-line" v={UI.family} />
              </div>

              <div className="cue" aria-hidden="true">
                <T v={UI.scroll} />
                <i />
              </div>
            </section>

            {/* Five cinematic photograph pages */}
            {SLIDES.map((slide, index) => {
              const pageIndex = index + 1;

              return (
                <FlipSlide
                  key={slide.title.en}
                  className="pic"
                  on={active === pageIndex}
                  flipped={Boolean(flips[pageIndex])}
                  back={
                    <Details
                      event={slide.event}
                      onFlip={() => flipPage(pageIndex)}
                    />
                  }
                >
                  <img className="bg" src={slide.src} alt="" />
                  <img
                    className="fg"
                    src={slide.src}
                    alt={text(slide.title)}
                    loading="eager"
                    draggable="false"
                  />
                  <div className="cap">
                    <div className="cap-ornament" aria-hidden="true">✧</div>
                    <T as="h2" v={slide.title} />
                    <T as="p" v={slide.line} />
                    <span className="photo-hint">
                      {lang === "en"
                        ? "Turn the page for event details"
                        : "వేడుక వివరాల కోసం తిప్పండి"}
                    </span>
                  </div>
                </FlipSlide>
              );
            })}

            {/* Closing page */}
            <FlipSlide
              className="end"
              on={active === TOTAL - 1}
              flipped={Boolean(flips[TOTAL - 1])}
              back={
                <AllEvents onFlip={() => flipPage(TOTAL - 1)} />
              }
            >
              <div className="frame" aria-hidden="true" />
              <div className="closing-content">
                <div className="monogram" aria-hidden="true">❧</div>
                <T as="p" className="small" v={UI.together} />
                <Names as="h2" small />
                <div className="ornament" aria-hidden="true">✧ ── ❧ ── ✧</div>
                <T as="p" className="closing-copy" v={UI.closing} />
                <T as="p" className="small" v={UI.dates} />
                <button
                  className="btn solid closing-details"
                  onClick={() => flipPage(TOTAL - 1)}
                >
                  <T v={UI.info} />
                </button>
              </div>
            </FlipSlide>
          </div>
        </div>

        <audio
          ref={audioRef}
          src={MUSIC}
          loop
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />

        <Petals />

        <div className="rail" aria-hidden="true">
          <i style={{ height: `${progress * 100}%` }} />
        </div>

        <button
          className="langbtn"
          onClick={() => setLang((current) => current === "en" ? "te" : "en")}
          aria-label={lang === "en" ? "Switch to Telugu" : "Switch to English"}
        >
          {lang === "en" ? "తెలుగు" : "English"}
        </button>

        <button
          className="musicbtn"
          onClick={toggleMusic}
          aria-label={text(playing ? UI.mute : UI.play)}
          aria-pressed={playing}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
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
          <>
            <button
              className="flipbtn"
              onClick={toggleCurrentPage}
              aria-label={text(isFlipped ? UI.flipToPhoto : UI.flipToInfo)}
              aria-pressed={isFlipped}
            >
              <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
                <circle cx="28" cy="28" r="24" className="ring-bg" />
                <circle
                  cx="28"
                  cy="28"
                  r="24"
                  className="ring"
                  strokeDasharray={circumference}
                  strokeDashoffset={0}
                  transform="rotate(-90 28 28)"
                />
              </svg>
              <span>{text(isFlipped ? UI.photo : UI.info)}</span>
            </button>
            <div className="hint" aria-hidden="true">
              {text(isFlipped ? UI.flipToPhoto : UI.flipToInfo)}
            </div>
          </>
        )}
      </main>
    </LangCtx.Provider>
  );
}
