import { useEffect, useId, useState, type FormEvent } from 'react';
import type { Program, Step } from '../lib/runtime';
import { finalOutput } from '../lib/runtime';
import { checkPrediction, type Verdict } from '../lib/predict';
import { prefersReducedMotion, usePlayer } from '../lib/usePlayer';

type Props = { programs: Program[]; autoplay?: boolean };

export function Runtime({ programs, autoplay = true }: Props) {
  const [programId, setProgramId] = useState(programs[0].id);
  const program = programs.find((p) => p.id === programId) ?? programs[0];
  const player = usePlayer(program.steps.length, program.id);
  const step = program.steps[player.index];

  // Play the intro once on load. With reduced motion, show the finished state instead.
  // No once-only ref: StrictMode runs this twice in development, and the cleanup
  // cancels the first timer, so exactly one run starts.
  useEffect(() => {
    if (!autoplay) return;
    if (prefersReducedMotion()) {
      player.jumpToEnd();
      return;
    }
    const t = window.setTimeout(player.play, 700);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [prediction, setPrediction] = useState('');
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [checking, setChecking] = useState(false);
  useEffect(() => {
    setPrediction('');
    setVerdict(null);
    setChecking(false);
  }, [program.id]);

  const runWithPrediction = (e: FormEvent) => {
    e.preventDefault();
    setVerdict(null);
    setChecking(true);
    if (prefersReducedMotion()) player.jumpToEnd();
    else player.play();
  };

  // Show the verdict once a checked run reaches the end.
  useEffect(() => {
    if (checking && player.atEnd) {
      setVerdict(checkPrediction(prediction, finalOutput(program)));
      setChecking(false);
    }
  }, [checking, player.atEnd, program, prediction]);

  const tabsId = useId();

  return (
    <section className="runtime" aria-label="Event loop runtime">
      <div className="runtime-tabs" role="tablist" aria-label="Programs">
        {programs.map((p) => (
          <button
            key={p.id}
            role="tab"
            id={`${tabsId}-${p.id}`}
            aria-selected={p.id === program.id}
            aria-controls={`${tabsId}-panel`}
            className="runtime-tab"
            onClick={() => setProgramId(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="runtime-body" role="tabpanel" id={`${tabsId}-panel`} aria-labelledby={`${tabsId}-${program.id}`}>
        <Code code={program.code} line={step.line} />

        <div className="runtime-machine">
          <Lane kind="stack" title="Call stack" items={[...step.stack].reverse()} empty="Empty" />
          <Lane kind="micro" title="Microtask queue" items={step.microtasks} empty="Empty" />
          <Lane kind="task" title="Task queue" items={step.tasks} empty="Empty" />
          <Lane kind="web" title="Timers (Web APIs)" items={step.webApis} empty="None running" />
        </div>

        <Console lines={step.console} />

        <p className="runtime-note" aria-live="polite">
          <span className="runtime-count">
            Step {player.index + 1} of {program.steps.length}
          </span>
          {step.note}
        </p>

        {program.predict && (
          <form className="predict" onSubmit={runWithPrediction}>
            <label htmlFor={`${tabsId}-guess`}>What will it print? Type the values in order.</label>
            <div className="predict-row">
              <input
                id={`${tabsId}-guess`}
                value={prediction}
                onChange={(e) => setPrediction(e.target.value)}
                placeholder="e.g. 1, 2, 3"
                autoComplete="off"
                spellCheck={false}
              />
              <button type="submit" className="button button-primary">
                Run and check
              </button>
            </div>
            {verdict && <VerdictMessage verdict={verdict} actual={finalOutput(program)} />}
            {program.source && (
              <a className="predict-source" href={program.source.href} target="_blank" rel="noreferrer">
                {program.source.label}
              </a>
            )}
          </form>
        )}

        <Controls player={player} />
      </div>
    </section>
  );
}

function Code({ code, line }: { code: string; line: Step['line'] }) {
  return (
    <pre className="code" aria-label="Program source">
      <code>
        {code.split('\n').map((text, i) => (
          <span key={i} className={`code-line${line === i + 1 ? ' is-current' : ''}`} aria-current={line === i + 1 ? 'step' : undefined}>
            <span className="code-gutter" aria-hidden="true">
              {i + 1}
            </span>
            {text || ' '}
          </span>
        ))}
      </code>
    </pre>
  );
}

function Lane({ kind, title, items, empty }: { kind: string; title: string; items: string[]; empty: string }) {
  return (
    <div className={`lane lane-${kind}`}>
      <h3 className="lane-title">{title}</h3>
      <ul className="lane-items" aria-label={title}>
        {items.length === 0 ? (
          <li className="lane-empty">{empty}</li>
        ) : (
          items.map((item, i) => (
            <li key={`${item}-${i}`} className="lane-item">
              {item}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

function Console({ lines }: { lines: string[] }) {
  return (
    <div className="console">
      <h3 className="lane-title">Console</h3>
      <ol className="console-lines" aria-label="Console output">
        {lines.length === 0 ? <li className="lane-empty">Nothing printed yet</li> : lines.map((l, i) => <li key={i}>{l}</li>)}
      </ol>
    </div>
  );
}

function VerdictMessage({ verdict, actual }: { verdict: Verdict; actual: string[] }) {
  if (verdict.kind === 'empty') return null;
  if (verdict.kind === 'correct') {
    return (
      <p className="verdict verdict-right" role="status">
        Correct: {actual.join(', ')}. You read the event loop the way the engine does.
      </p>
    );
  }
  const position = verdict.index + 1;
  return (
    <p className="verdict verdict-wrong" role="status">
      Not quite. Output {position} is {verdict.expected ?? 'nothing (the output ends there)'}, you wrote{' '}
      {verdict.got ?? 'nothing'}. Step back through the run to see why. The full output is {actual.join(', ')}.
    </p>
  );
}

function Controls({ player }: { player: ReturnType<typeof usePlayer> }) {
  return (
    <div className="controls">
      <button className="button" onClick={player.prev} disabled={player.atStart}>
        Back
      </button>
      {player.playing ? (
        <button className="button button-primary" onClick={player.pause}>
          Pause
        </button>
      ) : (
        <button className="button button-primary" onClick={player.play}>
          {player.atEnd ? 'Run again' : player.atStart ? 'Run' : 'Resume'}
        </button>
      )}
      <button className="button" onClick={player.next} disabled={player.atEnd}>
        Next step
      </button>
    </div>
  );
}
