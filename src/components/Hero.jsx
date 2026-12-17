import { useEffect, useState } from 'react';
import { profile } from '../data/profile';

const CITIES = ['Mumbai', 'Bengaluru', 'Pune'];

const SCREENS = [
  { id: 'store', label: 'Shop', Screen: ShopScreen },
  { id: 'booking', label: 'Book', Screen: BookScreen },
  { id: 'survey', label: 'Survey', Screen: SurveyScreen },
];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Moves through 0..length-1 every `ms`, unless paused or the visitor prefers less motion. */
function useCycle(length, ms, paused) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (paused || prefersReducedMotion()) return undefined;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % length), ms);
    return () => window.clearInterval(id);
  }, [length, ms, paused]);
  return [index, setIndex];
}

export function Hero() {
  const [paused, setPaused] = useState(false);
  const [screen, setScreen] = useCycle(SCREENS.length, 4200, paused);
  const [city] = useCycle(CITIES.length, 2200, false);
  const { Screen, id } = SCREENS[screen];

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-text">
        <p className="hero-status">
          <span className="status-dot" aria-hidden="true" />
          Available, can join within a month
        </p>
        <h1 id="hero-title">{profile.name}</h1>
        <p className="hero-sub">Frontend engineer. I build the React screens people use to buy, book and give feedback.</p>
        <p className="hero-city">
          Open to frontend and full-stack roles in{' '}
          <span className="city-slot">
            <span key={city} className="city">
              {CITIES[city]}
            </span>
          </span>
        </p>
        <p className="lede">
          Three years at Jio Platforms on Jio.com, MyJio and internal tools. The demos below are live React apps: use them, then
          switch on X-ray to see every component and how often it renders.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#demos">
            Try the demos
          </a>
          <a className="button" href={profile.resumes[0].href} download>
            Download resume
          </a>
        </div>
      </div>

      <div className="showcase" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="device">
          <div className="device-notch" aria-hidden="true" />
          <a key={id} className="device-screen" href={`#${id}`} aria-label={`Open the ${SCREENS[screen].label.toLowerCase()} demo`}>
            <Screen />
          </a>
        </div>
        <div className="device-tabs" role="tablist" aria-label="Preview a demo">
          {SCREENS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === screen}
              className={i === screen ? 'is-on' : ''}
              onClick={() => {
                setScreen(i);
                setPaused(true);
              }}
            >
              {s.label}
              {i === screen && !paused && <span className="tab-timer" aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShopScreen() {
  return (
    <div className="mini mini-shop">
      <div className="mini-bar">
        <span>Phones</span>
        <span className="mini-cart">
          Cart <b>1</b>
        </span>
      </div>
      {[
        { name: 'Nimbus Air', price: '₹14,499', was: '₹22,999', c: '#8b7bff' },
        { name: 'Orbit Max', price: '₹23,499', was: '₹31,999', c: '#ffb547' },
        { name: 'Kite Fold', price: '₹60,499', was: '₹74,999', c: '#3dd9b3' },
      ].map((p, i) => (
        <div key={p.name} className="mini-row" style={{ '--d': `${i * 120 + 150}ms`, '--c': p.c }}>
          <span className="mini-phone" aria-hidden="true" />
          <span className="mini-info">
            <b>{p.name}</b>
            <span>
              {p.price} <s>{p.was}</s>
            </span>
          </span>
        </div>
      ))}
      <span className="mini-chip">Exchange and bank offer applied</span>
      <span className="mini-total" style={{ '--d': '800ms' }}>
        <span>You save</span>
        <b>₹8,500</b>
      </span>
    </div>
  );
}

function BookScreen() {
  return (
    <div className="mini mini-book">
      <div className="mini-steps" aria-hidden="true">
        <span className="is-done" />
        <span className="is-on" />
        <span />
      </div>
      <b className="mini-title">Where are you moving to?</b>
      <span className="mini-input">
        <span className="typed">400050</span>
      </span>
      <span className="mini-ok">✓ We serve Mumbai</span>
      <b className="mini-title">Pick a slot</b>
      <span className="mini-slots">
        <span>9 am</span>
        <span className="is-on">12 pm</span>
        <span className="is-full">3 pm</span>
      </span>
      <span className="mini-cta">Review booking</span>
    </div>
  );
}

function SurveyScreen() {
  return (
    <div className="mini mini-survey">
      <b className="mini-title">How useful was the offsite?</b>
      <span className="mini-stars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={i < 4 ? 'is-on' : ''} style={{ '--d': `${i * 110 + 200}ms` }}>
            ★
          </span>
        ))}
      </span>
      <b className="mini-title">Which session did you like most?</b>
      {[
        ['Roadmap', 34],
        ['Hack day', 88],
        ['Team lunch', 52],
      ].map(([label, w], i) => (
        <span key={label} className="mini-bar-row">
          <span>{label}</span>
          <span className="mini-track">
            <span style={{ width: `${w}%`, '--d': `${i * 140 + 700}ms` }} />
          </span>
        </span>
      ))}
    </div>
  );
}
