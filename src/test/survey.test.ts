import { initialSurvey, simulateResults, surveyReducer } from '../demos/survey/surveyReducer';

describe('survey reducer', () => {
  it('adds a choice question with two starter options', () => {
    const s = surveyReducer(initialSurvey, { type: 'add', questionType: 'choice' });
    const q = s.questions.at(-1)!;
    expect(s.questions).toHaveLength(4);
    expect(q.options.length).toBeGreaterThanOrEqual(2);
    expect(q.id).toBe(initialSurvey.nextId);
  });

  it('never drops a choice question below two options', () => {
    let s = surveyReducer(initialSurvey, { type: 'removeOption', id: 2, index: 0 });
    expect(s.questions[1].options).toHaveLength(2);
    s = surveyReducer(s, { type: 'removeOption', id: 2, index: 0 });
    expect(s.questions[1].options).toHaveLength(2);
  });

  it('moves questions and ignores moves past the ends', () => {
    const s = surveyReducer(initialSurvey, { type: 'move', id: 3, delta: -1 });
    expect(s.questions.map((q) => q.id)).toEqual([1, 3, 2]);
    expect(surveyReducer(initialSurvey, { type: 'move', id: 1, delta: -1 }).questions.map((q) => q.id)).toEqual([1, 2, 3]);
  });

  it('does not mutate the previous state', () => {
    const before = JSON.stringify(initialSurvey);
    surveyReducer(initialSurvey, { type: 'setOption', id: 2, index: 0, value: 'Talks' });
    expect(JSON.stringify(initialSurvey)).toBe(before);
  });

  it('produces the same sample results every time', () => {
    const q = initialSurvey.questions[1];
    const a = simulateResults(q);
    expect(a).toEqual(simulateResults(q));
    expect(a.reduce((x, y) => x + y, 0)).toBe(40);
  });
});
