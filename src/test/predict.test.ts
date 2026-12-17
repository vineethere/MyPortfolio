import { checkPrediction, parsePrediction } from '../lib/predict';

describe('parsePrediction', () => {
  it('accepts commas, spaces and new lines', () => {
    expect(parsePrediction(' 1, 2\n3  4,')).toEqual(['1', '2', '3', '4']);
  });
});

describe('checkPrediction', () => {
  const actual = ['1', '2', '9', '8'];
  it('reports a correct prediction', () => {
    expect(checkPrediction('1 2 9 8', actual)).toEqual({ kind: 'correct' });
  });
  it('reports the first wrong position', () => {
    expect(checkPrediction('1 2 8 9', actual)).toEqual({ kind: 'wrong', index: 2, expected: '9', got: '8' });
  });
  it('reports a prediction that is too short or too long', () => {
    expect(checkPrediction('1 2 9', actual)).toMatchObject({ kind: 'wrong', index: 3, got: undefined });
    expect(checkPrediction('1 2 9 8 7', actual)).toMatchObject({ kind: 'wrong', index: 4, expected: undefined });
  });
  it('treats an empty prediction as empty', () => {
    expect(checkPrediction('  ', actual)).toEqual({ kind: 'empty' });
  });
});
