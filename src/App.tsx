import { useState } from 'react';

type IconName = 'arrow' | 'github' | 'linkedin' | 'mail' | 'external' | 'check' | 'code' | 'server' | 'shield' | 'layers';

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const };
  switch (name) {
    case 'arrow': return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case 'github': return <svg {...common}><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19 4.1 4.8 4.8 0 0 0 18.9.5S17.7.2 15 2a13.2 13.2 0 0 0-7 0C5.3.2 4.1.5 4.1.5A4.8 4.8 0 0 0 4 4.1a5.2 5.2 0 0 0-1.3 3.6c0 5.2 3.2 6.4 6.2 6.7A3.4 3.4 0 0 0 8 17.1V22" /></svg>;
    case 'linkedin': return <svg {...common}><path d="M4 9v11M4 4.5v.1M9 20v-6.2c0-2.2 1.3-3.5 3.2-3.5s3.1 1.3 3.1 3.5V20M9 10v10M20 20v-6.2c0-3.8-2-5.5-4.8-5.5-1.9 0-3.1 1-3.8 2" /></svg>;
    case 'mail': return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6" /></svg>;
    case 'external': return <svg {...common}><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>;
    case 'check': return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;
    case 'code': return <svg {...common}><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" /></svg>;
    case 'server': return <svg {...common}><rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" /></svg>;
    case 'shield': return <svg {...common}><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4" /></svg>;
    case 'layers': return <svg {...common}><path d="m12 3 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5" /></svg>;
  }
}

const skills = [
  { title: 'Backend engineering', items: ['PHP 8', 'Laravel', 'REST APIs', 'GraphQL', 'WebSockets', 'Node.js', 'Express.js', 'Queues & cron', 'JWT / Sanctum'] },
  { title: 'Payments & security', items: ['Payment integrations', '3-D Secure', 'HMAC', 'Webhooks', 'Tokenisation', 'Fraud scoring', 'Google Pay', 'Apple Pay'] },
  { title: 'Data & frontend', items: ['MySQL', 'MariaDB', 'MongoDB', 'Eloquent ORM', 'Mongoose', 'React', 'TypeScript', 'JavaScript', 'Vue.js', 'Blade'] },
  { title: 'DevOps & quality', items: ['Linux', 'cPanel', 'Apache', 'Production deployments', 'Queue workers', 'Cron', 'SSL / HTTPS', 'Git', 'PHPUnit', 'Vitest', 'Supertest'] },
];

const projects = [
  {
    number: '01',
    name: 'BankTech',
    category: 'FULL-STACK DIGITAL BANKING PLATFORM',
    description: 'A portfolio banking application built around transaction integrity, secure authentication and payment workflows. I independently developed most of the application.',
    details: [
      'Double-entry ledger with transactional balance updates, holds and reversals',
      'RS256 / JWKS authentication, refresh-token rotation and session revocation',
      'Internal transfers plus SEPA, SEPA Instant and SWIFT workflows',
      '97 API endpoints with automated PHPUnit feature and unit tests',
    ],
    stack: ['Laravel 12', 'PHP', 'React 19', 'TypeScript', 'MySQL'],
    link: 'https://github.com/ayushmaan-manhas/Banking-Platform',
    linkLabel: 'Explore repository',
    note: 'Portfolio project — not a licensed bank or live-money service.',
    icon: 'bank',
  },
  {
    number: '02',
    name: 'The Study Shack',
    category: 'ACADEMIC MANAGEMENT PLATFORM',
    description: 'A full-stack platform for a multi-branch tuition academy, bringing public discovery, student services and administration into one application.',
    details: [
      'Public website, branch discovery, appointment booking and student registration',
      'Student and admin portals for attendance, courses, study material and fee workflows',
      'Socket.IO live updates, installable PWA and Web Push notifications',
      'Mobile Lighthouse: 93–100 performance and 100 accessibility on local production build',
    ],
    stack: ['MongoDB', 'Express 5', 'React 19', 'Node.js', 'TypeScript'],
    link: 'https://github.com/ayushmaan-manhas/Academic-Management-Portal',
    linkLabel: 'Explore repository',
    note: 'Lighthouse measurements were taken on the local production build.',
    icon: 'school',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navItems = [['Expertise', '#expertise'], ['Experience', '#experience'], ['Projects', '#projects'], ['Contact', '#contact']];

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Ayushmaan Manhas home"><span className="brand-mark">AM</span><span>AYUSHMAAN<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="/Ayushmaan_Manhas_Resume.docx" download>Resume <Icon name="arrow" size={15}/></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot"/> OPEN TO BACKEND ENGINEERING OPPORTUNITIES</div>
            <p className="eyebrow">SENIOR BACKEND ENGINEER <span>·</span> FINTECH <span>·</span> DEVOPS</p>
            <h1>Building systems<br/><em>you can rely on.</em></h1>
            <p className="hero-lead">I’m Ayushmaan — a backend engineer focused on secure payment systems, dependable APIs and production engineering. I take features from technical requirements through implementation, testing and deployment.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <Icon name="arrow" size={17}/></a>
              <a className="button button-secondary" href="mailto:ayush0183ayush0183@gmail.com"><Icon name="mail" size={16}/> Get in touch</a>
            </div>
            <div className="hero-links">
              <a href="https://github.com/ayushmaan-manhas" target="_blank" rel="noreferrer"><Icon name="github" size={16}/> GitHub</a>
              <a href="https://www.linkedin.com/in/ayushmaan-manhas-327681259/" target="_blank" rel="noreferrer"><Icon name="linkedin" size={16}/> LinkedIn</a>
              <span className="location-label">Punjab, India · Chandigarh / Mohali / Remote</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Backend engineering focus">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="visual-card">
              <div className="visual-top"><span className="window-dots"><i/><i/><i/></span><span>ENGINEERING_FOCUS</span><span className="visual-live">● LIVE</span></div>
              <div className="visual-code"><span className="code-muted">01</span><span><b>const</b> focus = {'{'}</span><span className="code-muted">02</span><span>&nbsp; backend: <i>'Laravel / PHP'</i>,</span><span className="code-muted">03</span><span>&nbsp; domain: <i>'FinTech & Payments'</i>,</span><span className="code-muted">04</span><span>&nbsp; delivery: <i>'Build · Test · Deploy'</i>,</span><span className="code-muted">05</span><span>&nbsp; mindset: <i>'Reliability first'</i></span><span className="code-muted">06</span><span>{'}'};</span></div>
              <div className="visual-footer"><span><Icon name="shield" size={15}/> Security-minded</span><span><Icon name="server" size={15}/> Production-focused</span></div>
            </div>
            <div className="floating-tag tag-top"><span className="tag-icon"><Icon name="code" size={16}/></span><span><b>Backend</b><small>APIs & architecture</small></span></div>
            <div className="floating-tag tag-bottom"><span className="tag-icon tag-icon-blue"><Icon name="layers" size={16}/></span><span><b>DevOps</b><small>Deployments & operations</small></span></div>
          </div>
          <div className="hero-scroll"><span/> SCROLL TO EXPLORE</div>
        </section>

        <section className="stats-band" aria-label="Career highlights">
          <div className="container stats-grid">
            <div className="stat"><strong>29</strong><span>payment provider integrations</span></div>
            <div className="stat"><strong>3</strong><span>FinTech product areas</span></div>
            <div className="stat"><strong>97</strong><span>BankTech API endpoints</span></div>
            <div className="stat stat-caption"><strong>2.5<span>+</span></strong><span>years of full-time experience</span></div>
          </div>
        </section>

        <section className="section container" id="expertise">
          <div className="section-heading"><div><p className="eyebrow">WHAT I BRING</p><h2>Engineering with <em>purpose.</em></h2></div><p className="section-intro">A practical mix of backend depth, payment-domain experience and hands-on production ownership.</p></div>
          <div className="expertise-grid">
            <article className="expertise-card"><span className="expertise-icon"><Icon name="code" size={22}/></span><h3>Backend systems</h3><p>Building APIs and backend modules with a focus on clean workflows, predictable behaviour and maintainable code.</p><span className="card-index">01 / BUILD</span></article>
            <article className="expertise-card"><span className="expertise-icon"><Icon name="shield" size={22}/></span><h3>Payments & security</h3><p>Working with provider integrations, 3-D Secure, webhooks, tokenisation, authentication and transaction recovery.</p><span className="card-index">02 / PROTECT</span></article>
            <article className="expertise-card"><span className="expertise-icon"><Icon name="server" size={22}/></span><h3>Production & DevOps</h3><p>Managing deployments and Linux application operations, including workers, schedulers, HTTPS and production debugging.</p><span className="card-index">03 / OPERATE</span></article>
          </div>
        </section>

        <section className="section section-muted" id="experience">
          <div className="container">
            <div className="section-heading"><div><p className="eyebrow">THE JOURNEY SO FAR</p><h2>Professional <em>experience.</em></h2></div><p className="section-intro">Working across payment infrastructure and financial technology products, from requirements to production support.</p></div>
            <div className="experience-card">
              <div className="experience-meta"><span className="experience-mark">C4D</span><div><h3>Senior Backend Engineer <span>(Floating DevOps)</span></h3><p>Connect4Digital (C4D) · Mohali, India</p></div><div className="experience-date">APR 2024 — PRESENT</div></div>
              <div className="experience-body">
                <div className="experience-summary"><p className="eyebrow">FINTECH & PAYMENT PRODUCTS</p><p>Contribute to core backend modules across a hosted payment gateway, a card-to-crypto on-ramp and a Visa business-card issuance programme.</p></div>
                <div className="experience-points">
                  <div><b>Payment gateway</b><p>Build and maintain a high-volume checkout platform integrating 29 providers across cards, 3-D Secure, open banking, crypto wallets, ACH payouts and subscriptions.</p></div>
                  <div><b>Transaction integrity & security</b><p>Implement HMAC-verified webhooks, callback retries, tokenisation, fraud scoring and OTP authentication; use row-level locking to prevent duplicate charges during 3-D Secure recovery.</p></div>
                  <div><b>Product APIs & integrations</b><p>Develop JWT/Sanctum-secured APIs and merchant/admin/agent portals; build a custom TLS WebSocket, HMAC and RFQ trading integration for card-to-USDT flows.</p></div>
                  <div><b>Production operations & mentoring</b><p>Personally manage Linux/cPanel deployments, queue workers, cron, HTTPS, environment secrets and production debugging. Mentor interns and junior developers through technical guidance and implementation support.</p></div>
                </div>
              </div>
              <div className="experience-stack"><span>Laravel</span><span>PHP</span><span>MySQL</span><span>REST / GraphQL</span><span>WebSockets</span><span>JWT / Sanctum</span><span>Linux</span><span>PHPUnit</span></div>
            </div>
          </div>
        </section>

        <section className="section container" id="projects">
          <div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Projects that show<br/><em>how I build.</em></h2></div><p className="section-intro">A closer look at two full-stack applications that demonstrate system design, backend workflows and product execution.</p></div>
          <div className="project-grid">
            {projects.map((project) => <article className="project-card" key={project.number}>
              <div className="project-topline"><span>PROJECT / {project.number}</span><span className="project-type">{project.category}</span></div>
              <div className={`project-illustration ${project.icon === 'bank' ? 'bank-illustration' : 'school-illustration'}`}>
                {project.icon === 'bank' ? <div className="bank-ui"><div className="bank-ui-head"><span>BANKTECH</span><span>●●●</span></div><div className="bank-balance"><small>AVAILABLE BALANCE</small><b>₹ 2,48,500.00</b><i>ACCOUNT OVERVIEW</i></div><div className="bank-lines"><i/><i/><i/></div></div> : <div className="school-ui"><div className="school-ui-top"><span>THE STUDY SHACK</span><span>HOME&nbsp;&nbsp; COURSES&nbsp;&nbsp; CENTRES</span></div><div className="school-ui-title">Learn. Grow.<br/><em>Move forward.</em></div><div className="school-ui-pills"><i>STUDENT PORTAL</i><i>FIND A CENTRE</i></div></div>}
              </div>
              <div className="project-content"><h3>{project.name}</h3><p className="project-description">{project.description}</p><ul>{project.details.map(detail => <li key={detail}><Icon name="check" size={14}/><span>{detail}</span></li>)}</ul><div className="tech-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div><p className="project-note">{project.note}</p><a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <Icon name="external" size={15}/></a></div>
            </article>)}
          </div>
        </section>

        <section className="section section-muted" id="skills">
          <div className="container">
            <div className="section-heading"><div><p className="eyebrow">TOOLS OF THE TRADE</p><h2>Technical <em>toolkit.</em></h2></div><p className="section-intro">The technologies and engineering practices I use across professional work and personal projects.</p></div>
            <div className="skills-grid">{skills.map((group, index) => <article className="skill-card" key={group.title}><div className="skill-card-top"><span>0{index + 1}</span><h3>{group.title}</h3></div><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
            <p className="learning-note"><span className="learning-dot"/> Currently expanding practical experience with Redis, Docker, Kubernetes and Python.</p>
            <div className="ai-strip"><div><span className="eyebrow">AI-ASSISTED ENGINEERING</span><p>Claude Code · GitHub Copilot · OpenCode · Context engineering · Structured specifications · AI-assisted code and security review</p></div><span className="ai-symbol">AI<span>+</span></span></div>
          </div>
        </section>

        <section className="section container contact-section" id="contact">
          <div className="contact-panel"><div className="contact-orb"/><div className="contact-copy"><p className="eyebrow">LET’S BUILD SOMETHING RELIABLE</p><h2>Have a backend challenge<br/>in mind? <em>Let’s talk.</em></h2><p>Open to Backend Engineer and Senior Backend Engineer opportunities in Chandigarh, Mohali, Panchkula and remote roles across India.</p><div className="contact-actions"><a className="button button-light" href="mailto:ayush0183ayush0183@gmail.com"><Icon name="mail" size={16}/> ayush0183ayush0183@gmail.com</a><a className="button button-outline-light" href="tel:+918968603842">+91 89686 03842</a></div></div><div className="contact-links"><a href="https://github.com/ayushmaan-manhas" target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={19}/></a><a href="https://www.linkedin.com/in/ayushmaan-manhas-327681259/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={19}/></a></div></div>
        </section>
      </main>

      <footer className="footer container"><a className="brand footer-brand" href="#top"><span className="brand-mark">AM</span><span>AYUSHMAAN<span className="brand-dot">.</span></span></a><p>Designed & built with care. © {new Date().getFullYear()} Ayushmaan Manhas.</p><a className="back-top" href="#top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
