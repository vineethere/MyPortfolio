import { useReducer, useState, type FormEvent } from 'react';
import { Xray } from '../../xray/Xray';
import { isSlotFull, nextDays, SLOTS } from './api';
import { usePincode } from './usePincode';

type State = {
  step: 0 | 1 | 2 | 3;
  direction: 'forward' | 'back';
  pincode: string;
  address: string;
  city: string;
  dayIndex: number | null;
  slotIndex: number | null;
  reference: string;
};

type Action =
  | { type: 'field'; name: 'pincode' | 'address'; value: string }
  | { type: 'confirmArea'; city: string }
  | { type: 'pick'; dayIndex: number; slotIndex: number | null }
  | { type: 'go'; step: State['step'] }
  | { type: 'booked'; reference: string }
  | { type: 'restart' };

const initial: State = { step: 0, direction: 'forward', pincode: '', address: '', city: '', dayIndex: null, slotIndex: null, reference: '' };

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'field':
      return { ...state, [action.name]: action.value };
    case 'confirmArea':
      return { ...state, city: action.city, step: 1, direction: 'forward' };
    case 'pick':
      return { ...state, dayIndex: action.dayIndex, slotIndex: action.slotIndex };
    case 'go':
      return { ...state, step: action.step, direction: action.step < state.step ? 'back' : 'forward' };
    case 'booked':
      return { ...state, reference: action.reference, step: 3, direction: 'forward' };
    case 'restart':
      return initial;
  }
}

const STEPS = ['Address', 'Time slot', 'Review'];
const fmtDay = (d: Date) => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

export default function Booking() {
  const [state, dispatch] = useReducer(reducer, initial);
  const days = nextDays();

  return (
    <Xray name="BookingFlow">
      <div className="booking">
        <Progress step={state.step} />
        <div key={state.step} className={`booking-step slide-${state.direction}`}>
          {state.step === 0 && <AddressStep state={state} dispatch={dispatch} />}
          {state.step === 1 && <SlotStep state={state} dispatch={dispatch} days={days} />}
          {state.step === 2 && <ReviewStep state={state} dispatch={dispatch} days={days} />}
          {state.step === 3 && <Done state={state} dispatch={dispatch} days={days} />}
        </div>
      </div>
    </Xray>
  );
}

function Progress({ step }: { step: number }) {
  return (
    <Xray name="Progress">
      <ol className="progress" aria-label="Booking progress">
        {STEPS.map((label, i) => (
          <li key={label} className={i < step ? 'is-done' : i === step ? 'is-current' : ''} aria-current={i === step ? 'step' : undefined}>
            <span className="progress-dot" aria-hidden="true">
              {i < step ? '✓' : i + 1}
            </span>
            {label}
          </li>
        ))}
      </ol>
    </Xray>
  );
}

type StepProps = { state: State; dispatch: React.Dispatch<Action> };

function AddressStep({ state, dispatch }: StepProps) {
  const { state: check, retry } = usePincode(state.pincode);
  const [touched, setTouched] = useState(false);
  const serviceable = check.status === 'done' && check.result.serviceable;
  const addressError = touched && state.address.trim().length < 5 ? 'Enter your flat, building and street.' : '';

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (serviceable && state.address.trim().length >= 5) dispatch({ type: 'confirmArea', city: check.result.city });
  };

  return (
    <Xray name="AddressStep">
      <form className="form" onSubmit={submit} noValidate>
        <h4>Where are you moving to?</h4>
        <label className="field">
          New pincode
          <input
            inputMode="numeric"
            maxLength={6}
            value={state.pincode}
            onChange={(e) => dispatch({ type: 'field', name: 'pincode', value: e.target.value.replace(/\D/g, '') })}
            aria-describedby="pin-status"
            placeholder="e.g. 400050"
          />
        </label>
        <p id="pin-status" className={`pin-status pin-${check.status === 'done' ? (serviceable ? 'yes' : 'no') : check.status}`} aria-live="polite">
          {check.status === 'idle' && 'Try 400050 (Mumbai), 411001 (Pune) or 560034 (Bengaluru).'}
          {check.status === 'invalid' && 'A pincode has 6 digits and does not start with 0.'}
          {check.status === 'checking' && 'Checking service in this area…'}
          {check.status === 'done' && (serviceable ? `We serve ${check.result.city}.` : 'We don’t serve this pincode yet. Try a Mumbai, Pune or Bengaluru pincode.')}
          {check.status === 'error' && (
            <>
              {check.message}{' '}
              <button type="button" className="link-button" onClick={retry}>
                Try again
              </button>
            </>
          )}
        </p>
        <label className="field">
          Flat, building and street
          <input
            value={state.address}
            onChange={(e) => dispatch({ type: 'field', name: 'address', value: e.target.value })}
            onBlur={() => setTouched(true)}
            aria-invalid={Boolean(addressError)}
            aria-describedby="address-error"
          />
        </label>
        <p id="address-error" className="field-error">
          {addressError}
        </p>
        <button type="submit" className="button button-primary" disabled={!serviceable}>
          Choose a time slot
        </button>
      </form>
    </Xray>
  );
}

function SlotStep({ state, dispatch, days }: StepProps & { days: Date[] }) {
  const day = state.dayIndex ?? 0;
  return (
    <Xray name="SlotStep">
      <div className="form">
        <h4>When should our technician visit?</h4>
        <div className="days" role="radiogroup" aria-label="Day">
          {days.map((d, i) => (
            <button key={i} type="button" role="radio" aria-checked={i === day} className={i === day ? 'is-on' : ''} onClick={() => dispatch({ type: 'pick', dayIndex: i, slotIndex: null })}>
              {fmtDay(d)}
            </button>
          ))}
        </div>
        <div className="slots" role="radiogroup" aria-label="Time slot">
          {SLOTS.map((s, i) => {
            const full = isSlotFull(days[day], i);
            const on = state.dayIndex === day && state.slotIndex === i;
            return (
              <button key={s} type="button" role="radio" aria-checked={on} disabled={full} className={on ? 'is-on' : ''} onClick={() => dispatch({ type: 'pick', dayIndex: day, slotIndex: i })}>
                {s}
                <span className="slot-note">{full ? 'Full' : 'Available'}</span>
              </button>
            );
          })}
        </div>
        <div className="form-actions">
          <button type="button" className="button" onClick={() => dispatch({ type: 'go', step: 0 })}>
            Back
          </button>
          <button type="button" className="button button-primary" disabled={state.slotIndex === null} onClick={() => dispatch({ type: 'go', step: 2 })}>
            Review booking
          </button>
        </div>
      </div>
    </Xray>
  );
}

function ReviewStep({ state, dispatch, days }: StepProps & { days: Date[] }) {
  const [booking, setBooking] = useState(false);
  const confirm = () => {
    setBooking(true);
    window.setTimeout(() => dispatch({ type: 'booked', reference: `MV-${Math.floor(100000 + Math.random() * 900000)}` }), 900);
  };
  return (
    <Xray name="ReviewStep">
      <div className="form">
        <h4>Check your booking</h4>
        <dl className="summary">
          <dt>Address</dt>
          <dd>
            {state.address}, {state.city} {state.pincode}
          </dd>
          <dt>Visit</dt>
          <dd>
            {fmtDay(days[state.dayIndex!])}, {SLOTS[state.slotIndex!]}
          </dd>
        </dl>
        <div className="form-actions">
          <button type="button" className="button" onClick={() => dispatch({ type: 'go', step: 1 })} disabled={booking}>
            Change slot
          </button>
          <button type="button" className="button button-primary" onClick={confirm} disabled={booking} aria-busy={booking}>
            {booking ? 'Booking…' : 'Confirm booking'}
          </button>
        </div>
      </div>
    </Xray>
  );
}

function Done({ state, dispatch, days }: StepProps & { days: Date[] }) {
  return (
    <Xray name="Confirmation">
      <div className="form done" role="status">
        <span className="done-mark" aria-hidden="true">
          ✓
        </span>
        <h4>Booked</h4>
        <p>
          Reference <strong>{state.reference}</strong>. A technician will visit on {fmtDay(days[state.dayIndex!])}, {SLOTS[state.slotIndex!]}.
        </p>
        <button type="button" className="button" onClick={() => dispatch({ type: 'restart' })}>
          Book another move
        </button>
      </div>
    </Xray>
  );
}
