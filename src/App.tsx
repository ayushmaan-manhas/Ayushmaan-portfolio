import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import {
  BANKTECH_REPO, EMAIL, GITHUB, LINKEDIN, PHONE, PHONE_LABEL, RESUME, SHACK_REPO,
  banktech, education, scenarios, sections, shack, stats, strengths, work, workStack,
} from './data';
import type { ScenarioId } from './data';
import { AttendanceDemo } from './components/AttendanceDemo';
import { CheckoutSim } from './components/CheckoutSim';
import type { SimRun } from './components/CheckoutSim';
import { CommandPalette } from './components/CommandPalette';
import type { Action } from './components/CommandPalette';
import { Icon } from './components/Icon';
import { LedgerDemo } from './components/LedgerDemo';
import { SkillExplorer } from './components/SkillExplorer';
import { Terminal } from './components/Terminal';

/** Focus moves too: left behind in a text field, it would pull the page back to that field. */
function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.tabIndex = -1;
  el.focus({ preventScroll: true });
  el.scrollIntoView();
}
const visit = (url: string) => window.open(url, '_blank', 'noopener');
const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent);

/** The section currently under the top bar, for the navigation highlight. */
function useCurrentSection() {
  const [current, setCurrent] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id); }),
      { rootMargin: '-35% 0px -60% 0px' },
    );
    sections.forEach(([, id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return current;
}

function Project({ project, className, children }: { project: typeof banktech; className: string; children: ReactNode }) {
  return (
    <article className={`band project ${className}`}>
      <div className="project-text">
        <h3>{project.name}</h3>
        <p className="project-kind">{project.kind}</p>
        <p>{project.text}</p>
        <ul className="project-details">{project.details.map((d) => <li key={d}><Icon name="check" /><span>{d}</span></li>)}</ul>
        <p className="project-stack">{project.stack.join(', ')}</p>
        <p className="project-note">{project.note}</p>
        <a className="button" href={project.link} target="_blank" rel="noreferrer">See the code <Icon name="external" size={17} /></a>
      </div>
      {children}
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [sim, setSim] = useState<SimRun>({ id: 'race', guarded: true, run: 0 });
  const [tool, setTool] = useState<string | null>(null);
  const [copied, setCopied] = useState<'yes' | 'failed' | null>(null);
  const section = useCurrentSection();

  const changeSim = (next: Partial<SimRun>) => setSim((s) => ({ ...s, ...next, run: s.run + 1 }));
  const play = (id: ScenarioId) => { changeSim({ id, guarded: true }); goTo('checkout'); };

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied('yes');
    } catch {
      setCopied('failed');
    }
  }

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), 3000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const actions: Action[] = [
    ...sections.map(([label, id]) => ({ label, hint: 'Go to section', run: () => goTo(id) })),
    { label: 'Download resume', hint: 'Word document', run: () => document.getElementById('resume-link')?.click() },
    { label: 'Copy email address', hint: EMAIL, run: () => { void copyEmail(); } },
    ...scenarios.map((s) => ({ label: s.name, hint: 'Play in the checkout', run: () => play(s.id) })),
    { label: 'GitHub', hint: 'Open profile', run: () => visit(GITHUB) },
    { label: 'LinkedIn', hint: 'Open profile', run: () => visit(LINKEDIN) },
    { label: 'BankTech code', hint: 'Open repository', run: () => visit(BANKTECH_REPO) },
    { label: 'The Study Shack code', hint: 'Open repository', run: () => visit(SHACK_REPO) },
  ];

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="topbar">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>Ayushmaan Manhas</a>
        <nav id="site-nav" className={menuOpen ? 'nav is-open' : 'nav'} aria-label="Main navigation">
          {sections.slice(1).map(([label, id]) => (
            <a key={id} href={`#${id}`} aria-current={section === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="topbar-actions">
          <button type="button" className="palette-open" aria-label="Open quick actions" onClick={() => setPaletteOpen(true)}><Icon name="search" /><kbd>{isMac ? '⌘ K' : 'Ctrl K'}</kbd></button>
          <a id="resume-link" className="button button-sky" href={RESUME} download>Resume <Icon name="download" size={17} /></a>
          <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
        </div>
      </header>

      <main id="main">
        <section className="band hero" id="top">
          <div className="hero-copy">
            <h1>Building systems you can rely on.</h1>
            <div>
              <p>I’m Ayushmaan, a Senior Backend Engineer focused on secure payment systems, dependable APIs and production engineering. I take features from technical requirements through implementation, testing and deployment.</p>
              <div className="actions">
                <a className="button button-sky" href={`mailto:${EMAIL}`}>Email me <Icon name="arrow" size={17} /></a>
                <a className="button button-ghost" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
                <a className="button button-ghost" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>
          </div>
          <div className="hero-sim" id="checkout">
            <h2>Try to break this checkout</h2>
            <p>These are the failures I design payment systems around. Pick one, then switch its safeguard off.</p>
            <CheckoutSim sim={sim} onChange={changeSim} />
            <p className="demo-note">A simplified simulation. No real payment is made.</p>
          </div>
        </section>

        <section className="band stats" aria-label="Career highlights">
          {stats.map((s) => <a key={s.label} href={s.href}><strong>{s.value}</strong>{s.label}</a>)}
        </section>

        <section className="band strengths" aria-label="What I bring">
          {strengths.map((s) => <div key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>)}
        </section>

        <section className="band experience" id="experience">
          <div className="experience-side">
            <h2>Experience</h2>
            <h3>Senior Backend Engineer (Floating DevOps)</h3>
            <p><b>Connect4Digital (C4D), Mohali</b><br />April 2024 to present</p>
            <p>Core backend modules across a hosted payment gateway, a card-to-crypto on-ramp and a Visa business-card issuance programme.</p>
            <p className="experience-hint">Pick a tool to see where I use it:</p>
            <div className="chips">
              {workStack.map((t) => <button key={t} type="button" className="chip" aria-pressed={tool === t} onClick={() => setTool(tool === t ? null : t)}>{t}</button>)}
            </div>
          </div>
          <div className="experience-list">
            {work.map((w) => {
              const { play: demo } = w;
              const state = !tool ? '' : w.stack.includes(tool) ? ' is-lit' : ' is-off';
              return (
                <article key={w.title} className={`work${state}`}>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                  {demo && <button type="button" className="link" onClick={() => play(demo.id)}><Icon name="play" size={16} />{demo.label}</button>}
                </article>
              );
            })}
          </div>
          <div className="education">
            <h2>Education</h2>
            {education.map((e) => <div key={e.title}><h3>{e.title}</h3><p>{e.place}<br />{e.years}</p></div>)}
          </div>
        </section>

        <section id="projects" aria-label="Projects">
          <Project project={banktech} className="project-bank"><LedgerDemo /></Project>
          <Project project={shack} className="project-shack"><AttendanceDemo /></Project>
        </section>

        <section className="band skills" id="skills">
          <h2>Skills</h2>
          <SkillExplorer />
        </section>

        <section className="band terminal-band" id="terminal">
          <h2>Prefer a command line?</h2>
          <p>The whole resume is in here too. Tab completes, the arrow keys recall.</p>
          <Terminal onPlay={play} />
        </section>

        <section className="band contact" id="contact">
          <h2>Have a backend challenge in mind? Let’s talk.</h2>
          <div>
            <p>Open to Backend Engineer and Senior Backend Engineer opportunities in Chandigarh, Mohali, Panchkula and remote roles across India. I speak English, Hindi and Punjabi.</p>
            <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="actions">
              <button type="button" className="button button-white" onClick={() => { void copyEmail(); }}><Icon name="copy" size={17} />Copy email</button>
              <a className="button button-ghost" href={`tel:${PHONE}`}>{PHONE_LABEL}</a>
              <a className="button button-ghost" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
              <a className="button button-ghost" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="band footer"><span>© {new Date().getFullYear()} Ayushmaan Manhas</span><a href="#top">Back to top</a></footer>

      <div className={copied ? 'toast is-shown' : 'toast'} role="status">{copied === 'yes' && 'Email address copied'}{copied === 'failed' && `Couldn’t copy. It’s ${EMAIL}`}</div>
      <CommandPalette open={paletteOpen} actions={actions} onClose={() => setPaletteOpen(false)} />
    </>
  );
}

export default App;
