import { createContext, useContext, useRef, useState, type ReactNode } from 'react';

type XrayState = { on: boolean; toggle: () => void };

const XrayContext = createContext<XrayState>({ on: false, toggle: () => {} });

export function XrayProvider({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  return <XrayContext.Provider value={{ on, toggle: () => setOn((v) => !v) }}>{children}</XrayContext.Provider>;
}

export const useXray = () => useContext(XrayContext);

/**
 * Wraps a component. In X-ray mode it draws an outline with the component's
 * name and how many times it has rendered, so visitors can see memoisation
 * working: a memoised card keeps its count while its siblings re-render.
 */
export function Xray({ name, children, block = true }: { name: string; children: ReactNode; block?: boolean }) {
  const { on } = useXray();
  const renders = useRef(0);
  renders.current += 1;
  const Tag = block ? 'div' : 'span';
  return (
    <Tag className={on ? 'xray is-on' : 'xray'} data-component={name}>
      {on && (
        <span className="xray-tag" aria-hidden="true">
          &lt;{name}&gt; <span className="xray-renders">×{renders.current}</span>
        </span>
      )}
      {children}
    </Tag>
  );
}

export function XrayToggle() {
  const { on, toggle } = useXray();
  return (
    <button type="button" className={`xray-toggle${on ? ' is-on' : ''}`} aria-pressed={on} onClick={toggle}>
      <span className="xray-toggle-track" aria-hidden="true">
        <span className="xray-toggle-thumb" />
      </span>
      X-ray<span className="xray-toggle-more">: show components</span>
    </button>
  );
}
