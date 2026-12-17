import { profile } from '../data/profile';

/** The hero: name, positioning, and three fragments of the live demos below. */
export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-text">
        <h1 id="hero-title">{profile.name}</h1>
        <p className="hero-sub">I build the React screens people use to buy, book and give feedback.</p>
        <p className="lede">
          Three years at Jio Platforms on Jio.com, MyJio and internal tools. Everything below is live: use it, then turn on
          X-ray to see the components and render counts behind it.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            Email me
          </a>
          <a className="button" href={profile.resumes[0].href} download>
            Download resume
          </a>
        </div>
        <p className="hero-status">
          <span className="status-dot" aria-hidden="true" />
          {profile.lookingFor}. I can join within a month.
        </p>
      </div>

      <div className="collage" aria-label="Previews of the live demos">
        <a className="frag frag-price" href="#store">
          <span className="frag-kicker">Storefront</span>
          <span className="frag-phone" aria-hidden="true" />
          <span className="frag-name">Nimbus Air</span>
          <span className="frag-amount">₹14,499</span>
          <s className="frag-was">₹22,999</s>
          <span className="frag-chip">Exchange and bank offer applied</span>
        </a>
        <a className="frag frag-slot" href="#booking">
          <span className="frag-kicker">Booking flow</span>
          <span className="frag-pin">
            400050 <span className="frag-ok">We serve Mumbai</span>
          </span>
          <span className="frag-slots">
            <span>9 am</span>
            <span className="is-on">12 pm</span>
            <span className="is-full">3 pm</span>
          </span>
        </a>
        <a className="frag frag-survey" href="#survey">
          <span className="frag-kicker">Survey builder</span>
          <span className="frag-q">How useful was the offsite?</span>
          <span className="frag-stars" aria-hidden="true">
            ★★★★<span>★</span>
          </span>
          <span className="frag-bars" aria-hidden="true">
            <span style={{ width: '28%' }} />
            <span style={{ width: '64%' }} />
            <span style={{ width: '92%' }} />
          </span>
        </a>
      </div>
    </section>
  );
}
