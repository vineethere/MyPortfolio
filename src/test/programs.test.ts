import vm from 'node:vm';
import { programs } from '../data/programs';
import { finalOutput } from '../lib/runtime';

// Runs a program for real with a captured console and returns what it printed.
async function execute(code: string): Promise<string[]> {
  const out: string[] = [];
  // Like the real console.log, this must return undefined (quiz 47 depends on it).
  const log = (...args: unknown[]): void => {
    out.push(args.map(String).join(' '));
  };
  vm.runInNewContext(code, { console: { log }, setTimeout, Promise });
  await new Promise((r) => setTimeout(r, 60));
  return out;
}

describe.each(programs)('$label trace', (program) => {
  it('ends with exactly what JavaScript prints', async () => {
    expect(finalOutput(program)).toEqual(await execute(program.code));
  });

  it('only points at lines that exist', () => {
    const lines = program.code.split('\n').length;
    for (const step of program.steps) {
      if (step.line !== null) expect(step.line).toBeGreaterThanOrEqual(1);
      if (step.line !== null) expect(step.line).toBeLessThanOrEqual(lines);
    }
  });

  it('never removes console output once printed', () => {
    program.steps.forEach((step, i) => {
      if (i === 0) return;
      expect(step.console.slice(0, program.steps[i - 1].console.length)).toEqual(program.steps[i - 1].console);
    });
  });
});
