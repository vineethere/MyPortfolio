import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Runtime } from '../components/Runtime';
import { programs } from '../data/programs';

const setup = () => {
  render(<Runtime programs={programs} autoplay={false} />);
  return userEvent.setup();
};

describe('Runtime', () => {
  it('steps forward and back through the intro', async () => {
    const user = setup();
    expect(screen.getByText(/Step 1 of/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Next step' }));
    const consoleOut = screen.getByRole('list', { name: 'Console output' });
    expect(within(consoleOut).getByText('Vineet Arora')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(within(consoleOut).queryByText('Vineet Arora')).not.toBeInTheDocument();
  });

  it('switches programs with tabs and resets to the first step', async () => {
    const user = setup();
    await user.click(screen.getByRole('button', { name: 'Next step' }));
    await user.click(screen.getByRole('tab', { name: 'Quiz 1: Promise order' }));
    expect(screen.getByRole('tab', { name: 'Quiz 1: Promise order' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/Step 1 of/)).toBeInTheDocument();
    expect(screen.getByLabelText(/What will it print/)).toBeInTheDocument();
  });

  it('checks a prediction after the run finishes', async () => {
    window.matchMedia = ((q: string) => ({ matches: q.includes('reduce'), media: q })) as unknown as typeof window.matchMedia;
    const user = setup();
    await user.click(screen.getByRole('tab', { name: 'Quiz 1: Promise order' }));
    await user.type(screen.getByLabelText(/What will it print/), '1 2 3 4 7 5 6 8 9');
    await user.click(screen.getByRole('button', { name: 'Run and check' }));
    expect(await screen.findByRole('status')).toHaveTextContent('Output 8 is 9, you wrote 8');
  });
});
