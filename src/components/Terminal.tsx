import { useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent, ReactNode } from 'react';
import { BANKTECH_REPO, EMAIL, GITHUB, LINKEDIN, PHONE_LABEL, RESUME, SHACK_REPO, banktech, education, learning, scenarios, shack, skillGroups, work } from '../data';
import type { ScenarioId } from '../data';

const links: Record<string, string> = { github: GITHUB, linkedin: LINKEDIN, banktech: BANKTECH_REPO, 'study-shack': SHACK_REPO };

const help: [string, string][] = [
  ['about', 'who I am'],
  ['experience', 'what I do at work'],
  ['projects', 'what I have built'],
  ['skills', 'the toolkit'],
  ['education', 'degrees'],
  ['contact', 'how to reach me'],
  ['resume', 'download the resume'],
  ['open <name>', Object.keys(links).join(', ')],
  ['play <name>', scenarios.map((s) => s.id).join(', ')],
  ['clear', 'empty the screen'],
];

const completions = [
  ...help.map(([c]) => c).filter((c) => !c.includes('<')),
  ...Object.keys(links).map((l) => `open ${l}`),
  ...scenarios.map((s) => `play ${s.id}`),
  'help',
  'sudo hire ayushmaan',
];

const quick = ['help', 'experience', 'projects', 'skills', 'contact', 'sudo hire ayushmaan'];

function download() {
  const a = document.createElement('a');
  a.href = RESUME;
  a.download = '';
  a.click();
}

const about = (
  <p>Ayushmaan Manhas, Senior Backend Engineer. I build secure payment systems, dependable APIs and the production setup they run on.{'\n'}Punjab, India. Open to Chandigarh, Mohali, Panchkula and remote roles across India.{'\n'}I speak English, Hindi and Punjabi.</p>
);

const helpList = <dl>{help.map(([c, d]) => <div key={c}><dt>{c}</dt><dd>{d}</dd></div>)}</dl>;

type Line = { id: number; command: string; output: ReactNode };

export function Terminal({ onPlay }: { onPlay: (id: ScenarioId) => void }) {
  const [lines, setLines] = useState<Line[]>([{ id: 0, command: 'about', output: about }, { id: 1, command: 'help', output: helpList }]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (lines.length > 2) screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [lines]);

  function answer(command: string): ReactNode {
    const [name, ...rest] = command.toLowerCase().split(/\s+/);
    const arg = rest.join(' ');
    switch (name) {
      case 'help': return helpList;
      case 'about':
      case 'whoami': return about;
      case 'experience': return <><p><b>Senior Backend Engineer (Floating DevOps), Connect4Digital</b>{'\n'}April 2024 to present, Mohali</p>{work.map((w) => <p key={w.title}><b>{w.title}</b>{'\n'}{w.text}</p>)}</>;
      case 'projects': return <>{[banktech, shack].map((p) => <p key={p.name}><b>{p.name}</b>{'\n'}{p.text}{'\n'}<a href={p.link} target="_blank" rel="noreferrer">{p.link.replace('https://', '')}</a></p>)}</>;
      case 'skills': return <dl>{skillGroups.map((g) => <div key={g.title}><dt>{g.title}</dt><dd>{g.items.map(([s]) => s).join(', ')}</dd></div>)}<div><dt>Learning now</dt><dd>{learning.join(', ')}</dd></div></dl>;
      case 'education': return <>{education.map((e) => <p key={e.title}><b>{e.title}</b>, {e.years}{'\n'}{e.place}</p>)}</>;
      case 'contact': return <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a>{'\n'}{PHONE_LABEL}{'\n'}<a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>, <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a></p>;
      case 'resume': download(); return <p>Downloading Ayushmaan_Manhas_Resume.docx</p>;
      case 'open':
        if (!Object.hasOwn(links, arg)) return <p className="is-bad">Try open {Object.keys(links).join(', open ')}</p>;
        window.open(links[arg], '_blank', 'noopener');
        return <p>Opening {arg}</p>;
      case 'play': {
        const scenario = scenarios.find((s) => s.id === arg);
        if (!scenario) return <p className="is-bad">Try play {scenarios.map((s) => s.id).join(', play ')}</p>;
        onPlay(scenario.id);
        return <p>Playing “{scenario.name}” at the top of the page</p>;
      }
      case 'sudo':
        return arg.startsWith('hire')
          ? <p>Permission granted. Next step: <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Backend engineering role')}`}>write to {EMAIL}</a></p>
          : <p className="is-bad">The only thing sudo does here is hire ayushmaan</p>;
      default: return <p className="is-bad">{name}: command not found. Type help for the list.</p>;
    }
  }

  function run(raw: string) {
    const command = raw.trim();
    if (!command) return;
    const nextHistory = [...history, command];
    setHistory(nextHistory);
    setCursor(nextHistory.length);
    setValue('');
    if (command.toLowerCase() === 'clear') return setLines([]);
    const output = answer(command);
    setLines((l) => [...l, { id: (l.at(-1)?.id ?? 0) + 1, command, output }]);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.min(history.length, Math.max(0, cursor + (e.key === 'ArrowUp' ? -1 : 1)));
      setCursor(next);
      setValue(history[next] ?? '');
    } else if (e.key === 'Tab' && !e.shiftKey && value) {
      // Only take Tab when there is something to complete, so it can still leave the field.
      const hit = completions.find((c) => c.startsWith(value.toLowerCase()) && c !== value);
      if (hit) {
        e.preventDefault();
        setValue(hit);
      }
    }
  }

  return (
    <div className="terminal">
      <div className="terminal-quick">
        {quick.map((c) => <button key={c} type="button" onClick={() => run(c)}>{c}</button>)}
      </div>
      <div className="terminal-window" onClick={() => { if (!window.getSelection()?.toString()) input.current?.focus({ preventScroll: true }); }}>
        <div className="terminal-screen" ref={screen} role="log" aria-label="Terminal output" tabIndex={0}>
          {lines.map((l) => (
            <div key={l.id} className="terminal-entry">
              <p className="terminal-command">{l.command}</p>
              {l.output}
            </div>
          ))}
        </div>
        <form className="terminal-input" onSubmit={(e: FormEvent) => { e.preventDefault(); run(value); }}>
          <label htmlFor="terminal-command">$</label>
          <input id="terminal-command" ref={input} value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={onKeyDown} placeholder="Type help, then Enter" aria-label="Command" autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} />
        </form>
      </div>
    </div>
  );
}
