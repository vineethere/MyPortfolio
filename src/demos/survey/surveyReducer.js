const DEFAULT_TITLES = {
  rating: 'How would you rate this?',
  choice: 'Which one do you prefer?',
  text: 'Anything else you would like to tell us?',
};
export const initialSurvey = {
  title: 'Team offsite feedback',
  nextId: 4,
  questions: [
    { id: 1, type: 'rating', title: 'How useful was the offsite?', options: [] },
    { id: 2, type: 'choice', title: 'Which session did you like most?', options: ['Roadmap', 'Hack day', 'Team lunch'] },
    { id: 3, type: 'text', title: 'What should we change next time?', options: [] },
  ],
};
const mapQ = (s, id, fn) => ({ ...s, questions: s.questions.map((q) => (q.id === id ? fn(q) : q)) });
export function surveyReducer(state, action) {
  switch (action.type) {
    case 'setTitle':
      return { ...state, title: action.title };
    case 'add': {
      const q = {
        id: state.nextId,
        type: action.questionType,
        title: DEFAULT_TITLES[action.questionType],
        options: action.questionType === 'choice' ? ['Option 1', 'Option 2'] : [],
      };
      return { ...state, nextId: state.nextId + 1, questions: [...state.questions, q] };
    }
    case 'update':
      return mapQ(state, action.id, (q) => ({ ...q, title: action.title }));
    case 'setOption':
      return mapQ(state, action.id, (q) => ({ ...q, options: q.options.map((o, i) => (i === action.index ? action.value : o)) }));
    case 'addOption':
      return mapQ(state, action.id, (q) => ({ ...q, options: [...q.options, `Option ${q.options.length + 1}`] }));
    case 'removeOption':
      return mapQ(state, action.id, (q) =>
        q.options.length <= 2 ? q : { ...q, options: q.options.filter((_, i) => i !== action.index) },
      );
    case 'move': {
      const i = state.questions.findIndex((q) => q.id === action.id);
      const j = i + action.delta;
      if (i < 0 || j < 0 || j >= state.questions.length) return state;
      const questions = [...state.questions];
      [questions[i], questions[j]] = [questions[j], questions[i]];
      return { ...state, questions };
    }
    case 'remove':
      return { ...state, questions: state.questions.filter((q) => q.id !== action.id) };
  }
}
/** Fake responses with a fixed seed, so results look the same each time. */
export function simulateResults(q, count = 40) {
  const buckets = q.type === 'rating' ? 5 : q.options.length;
  const counts = Array(buckets).fill(0);
  let seed = q.id * 9301 + q.title.length * 49297;
  for (let n = 0; n < count; n++) {
    seed = (seed * 9301 + 49297) % 233280;
    const r = seed / 233280;
    // Skew ratings towards 4 and 5 so it reads like real feedback.
    const idx = q.type === 'rating' ? Math.min(4, Math.floor(Math.sqrt(r) * 5)) : Math.floor(r * buckets);
    counts[idx] += 1;
  }
  return counts;
}
