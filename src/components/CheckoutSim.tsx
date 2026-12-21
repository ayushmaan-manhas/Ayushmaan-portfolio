import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { scenarios } from '../data';
import type { NodeId, ScenarioId } from '../data';
import { Icon } from './Icon';
import type { IconName } from './Icon';

const STEP_MS = 1300;

/** Node centres, in % of the stage. */
const at: Record<NodeId, [number, number]> = {
  customer: [13, 50],
  gateway: [50, 50],
  merchant: [87, 50],
  threeds: [50, 11],
  provider: [50, 89],
  stranger: [85, 13],
};

const outerNodes: { id: NodeId; label: string; icon: IconName }[] = [
  { id: 'customer', label: 'Customer', icon: 'user' },
  { id: 'threeds', label: '3-D Secure', icon: 'shield' },
  { id: 'provider', label: 'Provider', icon: 'bank' },
  { id: 'merchant', label: 'Merchant', icon: 'store' },
  { id: 'stranger', label: 'Unknown sender', icon: 'warning' },
];

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export type SimRun = { id: ScenarioId; guarded: boolean; run: number };

export function CheckoutSim({ sim, onChange }: { sim: SimRun; onChange: (next: Partial<SimRun>) => void }) {
  const scenario = scenarios.find((s) => s.id === sim.id)!;
  const steps = [...scenario.start, ...(sim.guarded ? scenario.guarded : scenario.unguarded)];
  const runKey = `${sim.id}-${sim.guarded}-${sim.run}`;

  // `shown` is the last step that has happened. Clicking a line in the log pauses on it.
  const [progress, setProgress] = useState({ key: '', shown: 0, playing: true });
  const fresh = progress.key !== runKey;
  const shown = fresh ? 0 : progress.shown;
  const playing = fresh || progress.playing;
  const finished = shown === steps.length - 1;

  useEffect(() => {
    if (fresh) {
      const skip = reducedMotion();
      setProgress({ key: runKey, shown: skip ? steps.length - 1 : 0, playing: !skip });
      return;
    }
    if (!playing || finished) return;
    const timer = window.setTimeout(() => setProgress((p) => ({ ...p, shown: p.shown + 1 })), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [fresh, runKey, playing, finished, shown, steps.length]);

  const state = { status: 'Created', charges: 0, locked: false, merchant: 'Waiting' };
  for (const { status, charges, locked, merchant } of steps.slice(0, shown + 1)) {
    if (status !== undefined) state.status = status;
    if (charges !== undefined) state.charges = charges;
    if (locked !== undefined) state.locked = locked;
    if (merchant !== undefined) state.merchant = merchant;
  }

  const current = steps[shown];
  const moves = current.moves ?? [];
  const busy = new Set(moves.flat());
  const wrong = !sim.guarded && finished;

  return (
    <div className="sim">
      <div className="sim-controls">
        <fieldset className="scenario-list">
          <legend>What goes wrong</legend>
          {scenarios.map((s) => (
            <label key={s.id} className="scenario">
              <input type="radio" name="scenario" value={s.id} checked={s.id === sim.id} onChange={() => onChange({ id: s.id, guarded: true })} />
              <span>{s.name}</span>
            </label>
          ))}
        </fieldset>
        <p className="sim-problem">{scenario.problem}</p>
        <button type="button" role="switch" aria-checked={sim.guarded} className="guard" onClick={() => onChange({ guarded: !sim.guarded })}>
          <span className="guard-track"><span /></span>
          <span><b>{scenario.guard}</b>{sim.guarded ? 'On. Switch it off and see.' : 'Off. Brace yourself.'}</span>
        </button>
      </div>

      <div className={wrong ? 'stage stage-wrong' : 'stage'} aria-hidden="true">
        <svg className="stage-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M13 50H87M50 11V89" />
          {sim.id === 'forged' && <path className="stage-stranger-line" d="M50 50 85 13" />}
        </svg>
        {outerNodes.filter((n) => n.id !== 'stranger' || sim.id === 'forged').map((n) => (
          <div key={n.id} className={`node node-${n.id}${busy.has(n.id) ? ' node-busy' : ''}`} style={{ left: `${at[n.id][0]}%`, top: `${at[n.id][1]}%` }}>
            <Icon name={n.icon} size={20} />
            <span>{n.label}{n.id === 'merchant' && <small>{state.merchant}</small>}</span>
          </div>
        ))}
        <div className="gateway">
          <div className="gateway-top"><span>Gateway</span>{state.locked && <span className="gateway-lock"><Icon name="lock" size={14} />Locked</span>}</div>
          <strong>€49.00</strong>
          <span className="gateway-status">{state.status}</span>
          <span className={state.charges > 1 ? 'gateway-charges is-bad' : 'gateway-charges'}>Charged {state.charges}×</span>
        </div>
        {moves.map(([from, to], i) => {
          const twin = moves.length > 1 && moves[0][0] === moves[1][0];
          const style = {
            '--x0': `${at[from][0]}%`, '--y0': `${at[from][1]}%`,
            '--x1': `${at[to][0]}%`, '--y1': `${at[to][1]}%`,
            '--shift': twin ? `${i === 0 ? -19 : 19}px` : '0px',
          } as CSSProperties;
          return <span key={`${runKey}-${shown}-${i}`} className={current.tone === 'bad' ? 'token token-bad' : 'token'} style={style}>€</span>;
        })}
      </div>

      <div className="sim-log">
        <ol>
          {steps.map((step, i) => (
            <li key={`${sim.id}-${sim.guarded}-${i}`}>
              <button
                type="button"
                className={`log-line${i > shown ? ' is-next' : ''}${step.tone && i <= shown ? ` is-${step.tone}` : ''}`}
                aria-current={i === shown ? 'step' : undefined}
                onClick={() => setProgress({ key: runKey, shown: i, playing: false })}
              >
                {step.log}
              </button>
            </li>
          ))}
        </ol>
        <div className={`sim-result${finished ? ' is-shown' : ''}${sim.guarded ? '' : ' is-bad'}`} role="status">
          {finished && (sim.guarded ? scenario.guardedResult : scenario.unguardedResult)}
        </div>
        <button type="button" className="button button-ghost" onClick={() => onChange({})}><Icon name="replay" size={17} />Replay</button>
      </div>
    </div>
  );
}
