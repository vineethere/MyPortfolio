import { useReducer, useState } from 'react';
import { Xray } from '../../xray/Xray';
import { initialSurvey, simulateResults, surveyReducer } from './surveyReducer';
export default function SurveyBuilder() {
  const [survey, dispatch] = useReducer(surveyReducer, initialSurvey);
  const [mode, setMode] = useState('preview');
  return (
    <Xray name="SurveyBuilder">
      <div className="survey">
        <Xray name="Editor">
          <div className="editor">
            <label className="field">
              Survey title
              <input value={survey.title} onChange={(e) => dispatch({ type: 'setTitle', title: e.target.value })} />
            </label>
            <ol className="questions">
              {survey.questions.map((q, i) => (
                <QuestionEditor key={q.id} q={q} index={i} last={i === survey.questions.length - 1} dispatch={dispatch} />
              ))}
            </ol>
            <div className="add-row" role="group" aria-label="Add a question">
              {['rating', 'choice', 'text'].map((t) => (
                <button key={t} type="button" className="button" onClick={() => dispatch({ type: 'add', questionType: t })}>
                  Add {t === 'rating' ? 'rating' : t === 'choice' ? 'multiple choice' : 'text answer'}
                </button>
              ))}
            </div>
          </div>
        </Xray>

        <Xray name="Preview">
          <div className="preview">
            <div className="segmented" role="tablist" aria-label="Preview mode">
              {['preview', 'results'].map((m) => (
                <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => setMode(m)}>
                  {m === 'preview' ? 'What people see' : 'Results (40 sample answers)'}
                </button>
              ))}
            </div>
            <div className="preview-sheet">
              <h4>{survey.title || 'Untitled survey'}</h4>
              {survey.questions.length === 0 && <p className="muted">Add a question on the left to see it here.</p>}
              {survey.questions.map((q, i) =>
                mode === 'preview' ? <PreviewQuestion key={q.id} q={q} n={i + 1} /> : <Results key={q.id} q={q} n={i + 1} />,
              )}
            </div>
          </div>
        </Xray>
      </div>
    </Xray>
  );
}
function QuestionEditor({ q, index, last, dispatch }) {
  return (
    <li className="q-editor">
      <Xray name="QuestionEditor">
        <div className="q-head">
          <span className="q-type">
            {q.type === 'rating' ? 'Rating 1–5' : q.type === 'choice' ? 'Multiple choice' : 'Text answer'}
          </span>
          <span className="q-tools">
            <button
              type="button"
              aria-label={`Move question ${index + 1} up`}
              disabled={index === 0}
              onClick={() => dispatch({ type: 'move', id: q.id, delta: -1 })}
            >
              ↑
            </button>
            <button
              type="button"
              aria-label={`Move question ${index + 1} down`}
              disabled={last}
              onClick={() => dispatch({ type: 'move', id: q.id, delta: 1 })}
            >
              ↓
            </button>
            <button
              type="button"
              aria-label={`Delete question ${index + 1}`}
              onClick={() => dispatch({ type: 'remove', id: q.id })}
            >
              ✕
            </button>
          </span>
        </div>
        <input
          aria-label={`Question ${index + 1}`}
          value={q.title}
          onChange={(e) => dispatch({ type: 'update', id: q.id, title: e.target.value })}
        />
        {q.type === 'choice' && (
          <ul className="options">
            {q.options.map((o, i) => (
              <li key={i}>
                <input
                  aria-label={`Option ${i + 1}`}
                  value={o}
                  onChange={(e) => dispatch({ type: 'setOption', id: q.id, index: i, value: e.target.value })}
                />
                <button
                  type="button"
                  aria-label={`Remove option ${i + 1}`}
                  disabled={q.options.length <= 2}
                  onClick={() => dispatch({ type: 'removeOption', id: q.id, index: i })}
                >
                  ✕
                </button>
              </li>
            ))}
            <li>
              <button type="button" className="link-button" onClick={() => dispatch({ type: 'addOption', id: q.id })}>
                Add option
              </button>
            </li>
          </ul>
        )}
      </Xray>
    </li>
  );
}
function PreviewQuestion({ q, n }) {
  const [rating, setRating] = useState(0);
  const name = `q-${q.id}`;
  return (
    <fieldset className="pq">
      <legend>
        {n}. {q.title || 'Untitled question'}
      </legend>
      {q.type === 'rating' && (
        <div className="stars" role="radiogroup" aria-label={q.title}>
          {[1, 2, 3, 4, 5].map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={rating === v}
              aria-label={`${v} out of 5`}
              className={v <= rating ? 'is-on' : ''}
              onClick={() => setRating(v)}
            >
              ★
            </button>
          ))}
        </div>
      )}
      {q.type === 'choice' &&
        q.options.map((o, i) => (
          <label key={i} className="pq-option">
            <input type="radio" name={name} /> {o || `Option ${i + 1}`}
          </label>
        ))}
      {q.type === 'text' && <textarea aria-label={q.title} rows={2} placeholder="Type your answer" />}
    </fieldset>
  );
}
function Results({ q, n }) {
  if (q.type === 'text') {
    return (
      <div className="pq">
        <p className="pq-title">
          {n}. {q.title}
        </p>
        <p className="muted">Text answers are listed one by one, so there is no chart for them.</p>
      </div>
    );
  }
  const counts = simulateResults(q);
  const labels = q.type === 'rating' ? ['1 ★', '2 ★', '3 ★', '4 ★', '5 ★'] : q.options;
  const max = Math.max(...counts, 1);
  const avg = q.type === 'rating' ? counts.reduce((s, c, i) => s + c * (i + 1), 0) / counts.reduce((a, b) => a + b, 0) : null;
  return (
    <div className="pq">
      <p className="pq-title">
        {n}. {q.title} {avg !== null && <span className="muted">Average {avg.toFixed(1)}</span>}
      </p>
      <ul className="bars">
        {counts.map((c, i) => (
          <li key={i}>
            <span className="bar-label">{labels[i] || `Option ${i + 1}`}</span>
            <span className="bar-track">
              <span className="bar" style={{ width: `${(c / max) * 100}%`, animationDelay: `${i * 60}ms` }} />
            </span>
            <span className="bar-value">{c}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
