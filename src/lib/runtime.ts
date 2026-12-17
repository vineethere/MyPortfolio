// A hand-written trace of how the JavaScript event loop runs a short program.
// Each step is a full snapshot, so the UI can move backwards and forwards freely.
// tests/programs.test.ts runs every program for real and checks the trace's
// final console output against what JavaScript actually prints.

export type Step = {
  /** 1-based line in `code` being executed, or null between turns of the loop. */
  line: number | null;
  stack: string[];
  webApis: string[];
  microtasks: string[];
  tasks: string[];
  console: string[];
  /** One sentence explaining what just happened. */
  note: string;
};

export type Program = {
  id: string;
  label: string;
  code: string;
  steps: Step[];
  /** Where the program comes from, e.g. a quiz in the BFE.dev solutions repo. */
  source?: { label: string; href: string };
  /** Programs with a prediction box ask the visitor to guess the output first. */
  predict: boolean;
};

type Delta = Partial<Omit<Step, 'console'>> & { print?: string; note: string };

/**
 * Builds full snapshots from small deltas: each delta only lists what changed.
 * `print` appends one line to the console; the line pointer resets to null
 * unless the delta sets it.
 */
export function buildSteps(deltas: Delta[]): Step[] {
  const steps: Step[] = [];
  let prev: Step = { line: null, stack: [], webApis: [], microtasks: [], tasks: [], console: [], note: '' };
  for (const { print, ...delta } of deltas) {
    const next: Step = {
      ...prev,
      line: null,
      ...delta,
      console: print === undefined ? prev.console : [...prev.console, print],
    };
    steps.push(next);
    prev = next;
  }
  return steps;
}

export const finalOutput = (program: Program): string[] => program.steps[program.steps.length - 1].console;
