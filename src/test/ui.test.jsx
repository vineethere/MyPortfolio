import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Storefront from '../demos/store/Storefront';
function renderStore() {
  return render(<Storefront />);
}
describe('<Storefront />', () => {
  it('filters by brand', async () => {
    const user = userEvent.setup();
    renderStore();
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(6);
    await user.click(screen.getByRole('checkbox', { name: 'Kite' }));
    const names = screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent);
    expect(names).toEqual(expect.arrayContaining(['Kite Mini', 'Kite Fold']));
    expect(names).toHaveLength(2);
  });
  it('adds to the cart and shows the total in the drawer', async () => {
    const user = userEvent.setup();
    renderStore();
    await user.click(screen.getAllByRole('button', { name: 'Add to cart' })[0]);
    expect(screen.getByLabelText('1 item in cart')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^cart/i }));
    const drawer = screen.getByRole('dialog', { name: 'Cart' });
    expect(within(drawer).getAllByRole('listitem')).toHaveLength(1);
    expect(within(drawer).getByRole('listitem')).toHaveTextContent('Orbit Lite');
  });
});
