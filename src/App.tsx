import { Runtime } from './components/Runtime';
import { programs } from './data/programs';
import { job, products, profile, repos, skills } from './data/profile';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Vineet Arora, back to top">
          Vineet Arora
        </a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#code">Code</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-text">
            <h1 id="hero-title">{profile.name}</h1>
            <p className="hero-sub">Frontend engineer who knows what runs first.</p>
            <p className="lede">
              Three years shipping React and TypeScript at Jio Platforms, on products used by millions of customers. I care about how JavaScript really runs, so this page runs like it.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}>
                Email me
              </a>
              <a className="button" href={profile.resumes[0].href} download>
                Download resume
              </a>
            </div>
            <p className="hero-status">Open to {profile.lookingFor.charAt(0).toLowerCase() + profile.lookingFor.slice(1)}.</p>
          </div>
          <Runtime programs={programs} />
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title">Work</h2>
            <p>
              {job.title}, {job.company}. {job.period}, {job.place}.
            </p>
          </div>
          <ul className="products">
            {products.map((p) => (
              <li key={p.name} className="product">
                <div className="product-name">
                  <h3>{p.name}</h3>
                  <p>{p.where}</p>
                </div>
                <p className="product-work">{p.work}</p>
                {p.scale ? (
                  <p className="product-scale">
                    <strong>{p.scale.value}</strong>{' '}
                    {p.scale.source ? (
                      <a href={p.scale.source} target="_blank" rel="noreferrer">
                        {p.scale.label}
                      </a>
                    ) : (
                      p.scale.label
                    )}
                  </p>
                ) : (
                  <p className="product-scale" aria-hidden="true" />
                )}
              </li>
            ))}
          </ul>
          <p className="footnote">
            I built these with product, design, backend and QA teams. The numbers describe each product, not only my part
            of it.
          </p>
        </section>

        <section className="section" id="code" aria-labelledby="code-title">
          <div className="section-head">
            <h2 id="code-title">Code you can read</h2>
            <p>Practice and projects, in public, with the history to show it.</p>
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
          <h2 id="contact-title">Let’s talk</h2>
          <p className="lede">
            Hiring for a frontend or full-stack role? I can join within a month.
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
        </section>
      </main>

      <footer className="site-footer">
        <p>
          Built with React, TypeScript and Vite. Tested with Vitest. {profile.location}.{' '}
          <a href="https://github.com/vineethere/vineethere.github.io" target="_blank" rel="noreferrer">
            Source
          </a>
        </p>
      </footer>
    </>
  );
}
