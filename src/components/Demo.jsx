import { Suspense } from 'react';
import { useInView } from '../hooks/useInView';
/** A demo section. The demo's code is split out and only downloaded when you scroll near it. */
export function Demo({ id, title, intro, patterns, Component }) {
  const [ref, inView] = useInView();
  return (
    <section className="demo" id={id} aria-labelledby={`${id}-title`}>
      <div className="demo-head">
        <h3 id={`${id}-title`}>{title}</h3>
        <p>{intro}</p>
        <ul className="patterns" aria-label="React patterns used">
          {patterns.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
      <div ref={ref} className="demo-stage">
        {inView ? (
          <Suspense fallback={<div className="skeleton" aria-label="Loading demo" />}>
            <Component />
          </Suspense>
        ) : (
          <div className="skeleton" aria-hidden="true" />
        )}
      </div>
    </section>
  );
}
