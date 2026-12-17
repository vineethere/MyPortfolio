import { lazy } from 'react';
import { Demo } from './components/Demo';
import { Hero } from './components/Hero';
import { job, products, profile, repos, skills } from './data/profile';
import { XrayProvider, XrayToggle } from './xray/Xray';
// Code splitting: each demo is its own chunk, fetched when you scroll near it.
const Storefront = lazy(() => import('./demos/store/Storefront'));
const Booking = lazy(() => import('./demos/booking/Booking'));
const SurveyBuilder = lazy(() => import('./demos/survey/SurveyBuilder'));
// Feeds the pointer position to CSS so a soft light follows it across the card.
function trackPointer(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export default function App() {
  return (
    <XrayProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="site-header-inner">
          <a className="wordmark" href="#top">
            Vineet Arora
          </a>
          <nav aria-label="Sections">
            <a href="#demos">Demos</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
          </nav>
          <XrayToggle />
        </div>
      </header>

      <main id="main">
        <Hero />

        <section className="section demos" id="demos" aria-labelledby="demos-title">
          <div className="section-head">
            <h2 id="demos-title">Three things I build, rebuilt for you to try</h2>
            <p>
              Each one is modelled on the kind of flow I work on at Jio, rebuilt from scratch with made-up data. None of it is
              Jio’s code or design.
            </p>
          </div>

          <Demo
            id="store"
            title="A phone storefront with live pricing"
            intro="Filter, sort, switch storage and apply offers: the price, savings and monthly instalment update as you go. Add a phone and the cart total follows."
            patterns={[
              'Redux Toolkit slices',
              'Memoised selectors',
              'React.memo cards',
              'View Transitions on filter',
              'Animated numbers',
            ]}
            Component={Storefront}
          />
          <Demo
            id="booking"
            title="A booking flow that checks your area first"
            intro="Type a pincode and it checks service after you stop typing. Then pick a day and slot, review and confirm. Try 999999 to see how it handles a failed request."
            patterns={[
              'useReducer wizard',
              'Debounced custom hook',
              'AbortController for stale requests',
              'Inline validation',
              'Step transitions',
            ]}
            Component={Booking}
          />
          <Demo
            id="survey"
            title="A survey builder with a live preview"
            intro="Edit, reorder and add questions on the left and the survey on the right updates as you type. Switch to results to see 40 sample answers charted."
            patterns={[
              'useReducer with typed actions',
              'Controlled inputs',
              'Derived state',
              'Accessible radio groups',
              'Animated bars',
            ]}
            Component={SurveyBuilder}
          />
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title">Where I do this for real</h2>
            <p>
              {job.title}, {job.company}. {job.period}, {job.place}.
            </p>
          </div>
          <ul className="products">
            {products.map((p) => (
              <li key={p.name} className="product" onPointerMove={trackPointer}>
                <div className="product-name">
                  <h3>{p.name}</h3>
                  <p>{p.where}</p>
                </div>
                <p className="product-work">{p.work}</p>
                <p className="product-scale">
                  {p.scale && (
                    <>
                      <strong>{p.scale.value}</strong>{' '}
                      {p.scale.source ? (
                        <a href={p.scale.source} target="_blank" rel="noreferrer">
                          {p.scale.label}
                        </a>
                      ) : (
                        p.scale.label
                      )}
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
          <p className="footnote">
            I built these with product, design, backend and QA teams. The numbers describe each product, not only my part of it.
          </p>
        </section>

        <section className="section" id="code" aria-labelledby="code-title">
          <div className="section-head">
            <h2 id="code-title">Practice, in public</h2>
            <p>The repos behind the skills, with the commit history to show it.</p>
          </div>
          <ul className="repos">
            {repos.map((r) => (
              <li key={r.name} className="repo">
                <p className="repo-count">
                  <strong>{r.count}</strong> {r.countLabel}
                </p>
                <h3>
                  <a href={r.href} target="_blank" rel="noreferrer">
                    {r.name}
                  </a>
                </h3>
                <p>{r.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" id="skills" aria-labelledby="skills-title">
          <div className="section-head">
            <h2 id="skills-title">Skills, sorted honestly</h2>
            <p>Where I learned each one, so you know what to ask me about.</p>
          </div>
          <div className="skills">
            {skills.map((group) => (
              <div key={group.heading} className="skill-group">
                <h3>{group.heading}</h3>
                <p className="skill-note">{group.note}</p>
                <ul>
                  {group.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-card">
            <h2 id="contact-title">Let’s talk</h2>
            <p className="lede">
              Hiring a frontend or full-stack engineer in Mumbai, Bengaluru or Pune? I can join within a month.
            </p>
            <ul className="contact-links">
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              {profile.resumes.map((r) => (
                <li key={r.href}>
                  <a href={r.href} download>
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          Built with React 19, JavaScript, Redux Toolkit and Vite. Tested with Vitest and Testing Library.{' '}
          <a href="https://github.com/vineethere/vineethere.github.io" target="_blank" rel="noreferrer">
            Source on GitHub
          </a>
        </p>
      </footer>
    </XrayProvider>
  );
}
