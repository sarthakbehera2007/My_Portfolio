import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Terminal as TerminalIcon, UserRound, FolderKanban, ShieldCheck, Bot,
  Trophy, BadgeCheck, Images, FileText, Contact, Wifi, BatteryMedium,
  Search, Folder, ExternalLink,
  Send, Cpu, Network, Bug, ScanLine, Code2, Lock, Globe, X,
} from 'lucide-react'
import { achievements, certificates, experience, profile, projects } from './data/profile'
import './index.css'

type AppId = 'terminal' | 'firefox' | 'linkedin' | 'github' | 'tryhackme' | 'about' | 'projects' | 'cyber' | 'robotics' | 'achievements' | 'certificates' | 'gallery' | 'resume' | 'contact' | 'files'
type WindowState = { id: AppId; title: string; minimized: boolean; maximized: boolean; z: number }

const apps: { id: AppId; title: string; icon: typeof TerminalIcon; color: string }[] = [
  { id: 'terminal', title: 'Terminal', icon: TerminalIcon, color: '#39FF88' },
  { id: 'firefox', title: 'Firefox', icon: Globe, color: '#FF9D42' },
  { id: 'linkedin', title: 'LinkedIn', icon: ExternalLink, color: '#58A6FF' },
  { id: 'github', title: 'GitHub', icon: ExternalLink, color: '#F4F7FA' },
  { id: 'tryhackme', title: 'TryHackMe', icon: ShieldCheck, color: '#D43D3D' },
  { id: 'about', title: 'About Me', icon: UserRound, color: '#00D9FF' },
  { id: 'projects', title: 'My Projects', icon: FolderKanban, color: '#925CFF' },
  { id: 'cyber', title: 'Cybersecurity Lab', icon: ShieldCheck, color: '#39FF88' },
  { id: 'robotics', title: 'Robotics Lab', icon: Bot, color: '#00D9FF' },
  { id: 'achievements', title: 'Achievements', icon: Trophy, color: '#F6C85F' },
  { id: 'certificates', title: 'Certificates', icon: BadgeCheck, color: '#925CFF' },
  { id: 'gallery', title: 'Event Gallery', icon: Images, color: '#FF78C4' },
  { id: 'resume', title: 'Resume', icon: FileText, color: '#F4F7FA' },
  { id: 'contact', title: 'Contact', icon: Contact, color: '#39FF88' },
]

function BootScreen({ onEnter }: { onEnter: (app?: AppId) => void }) {
  const [visible, setVisible] = useState(0)
  const lines = [
    'root@sarthak:~$ ./initialize_portfolio.sh',
    '[BOOT] Initializing SARTHAK.OS...',
    '[OK] Loading personal identity...',
    '[OK] Initializing cybersecurity modules...',
    '[OK] Loading robotics environment...',
    '[OK] Mounting project directory...',
    '[OK] Loading achievements...',
    '[OK] Loading certificate vault...',
    '[OK] Establishing secure session...',
    '[SUCCESS] System initialized.',
  ]
  useEffect(() => {
    const timer = window.setInterval(() => setVisible(v => Math.min(v + 1, lines.length)), 180)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <motion.main className="boot-screen" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <div className="boot-noise" />
      <div className="boot-shell">
        <div className="boot-brand"><span>SARTHAK</span>.OS <b>v2.026</b></div>
        {lines.slice(0, visible).map((line, i) => (
          <motion.div key={line} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={i === 0 ? 'boot-command' : line.includes('SUCCESS') ? 'boot-success' : ''}>
            {line}
          </motion.div>
        ))}
        {visible >= lines.length && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="boot-ready">
            <div className="welcome">Welcome to SARTHAK.OS.</div>
            <div className="boot-actions">
              <button onClick={() => onEnter()}>[ ENTER DESKTOP ]</button>
              <button onClick={() => onEnter('terminal')}>[ OPEN TERMINAL ]</button>
            </div>
          </motion.div>
        )}
        <button className="skip" onClick={() => onEnter()}>Skip boot</button>
      </div>
    </motion.main>
  )
}

function Terminal({ onClose }: { onClose?: () => void }) {
  const [history, setHistory] = useState<string[]>([
    'SARTHAK.OS terminal [secure session]',
    "Type 'help' to list available commands.",
  ])
  const [input, setInput] = useState('')
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)

  const commandOutput: Record<string, ReactNode> = {
    help: <div className="terminal-help"><b>AVAILABLE COMMANDS</b><br />help whoami about journey education experience skills cyber projects robotics ctf achievements certificates gallery mission contact resume github linkedin tryhackme neofetch date pwd ls tree clear exit</div>,
    whoami: <div><b>Sarthak Kumar Behera</b><br />Education: {profile.education}<br />Role: {profile.role}<br />Focus: Cybersecurity, AI Security, IoT Security, Robotics</div>,
    about: <div>{profile.tagline}<br />B.Tech CSE student at SUIIT with interests spanning cybersecurity, artificial intelligence, and embedded robotics.</div>,
    journey: <div>Cybersecurity → AI Security → System Security → Robotics & Embedded Security → Intelligent Autonomous Systems Security</div>,
    education: <div>{profile.education}</div>,
    experience: <div>{experience.map((e, i) => <div key={i}><b>{e.role}</b> — {e.organization}{e.period ? ` (${e.period})` : ''}</div>)}</div>,
    skills: <div>C · C++ · Python · JavaScript · Solidity · Bash · React.js · Node.js · Express.js · FastAPI · MongoDB · MySQL · Firebase · Kali Linux · Burp Suite · Nmap · OSINT · Network Security · Web Security · Cryptography · Digital Forensics · OpenCV · NumPy · Pandas · Arduino · ROS 2 · MQTT · Git</div>,
    cyber: <div><b>Domains:</b> Web Application Security, Penetration Testing, Network Security, Linux Security, Digital Forensics, CTF, Security Automation, AI Security<br /><b>Tools:</b> Python, Kali Linux, Burp Suite, Nmap, Bash, Git</div>,
    projects: <div>{projects.map(p => <div className="terminal-card" key={p.title}><b>{p.title}</b> [{p.category}]<br />{p.description}</div>)}</div>,
    robotics: <div>Arduino · ESP32 · Embedded Systems · Motor Control · Sensors · Wireless Robotics · Autonomous Robotics · Robo Race · Robo Soccer · Robot Sumo</div>,
    ctf: <div>3rd Position — OUTR Hackfest CTF<br />Cybersecurity CTF practice and cryptography problem solving.</div>,
    achievements: <div>{achievements.map((a, i) => <div key={i}><b>{a.title}</b> — {a.event}</div>)}</div>,
    certificates: <div>Certificate vault is available in the desktop application.<br />No credential details are displayed until they are verified.</div>,
    gallery: <div>Event Gallery: CTF Events · Robotics Competitions · Hackathons · Workshops · Team Events · Project Development</div>,
    mission: <div>{profile.tagline}<br />Professional direction: Cybersecurity → AI Security → System Security → Robotics & Embedded Security → Intelligent Autonomous Systems Security.</div>,
    contact: <div>Email: {profile.email}<br />Phone: {profile.phone}<br />GitHub: {profile.github}<br />LinkedIn: {profile.linkedin}<br />TryHackMe: {profile.tryhackme}</div>,
    resume: <div>Resume application is available from the desktop. Add an actual resume PDF to /public/resume.pdf to enable download.</div>,
    github: <div><a href={profile.github} target="_blank" rel="noreferrer">Open GitHub profile</a></div>,
    linkedin: <div><a href={profile.linkedin} target="_blank" rel="noreferrer">Open LinkedIn profile</a></div>,
    tryhackme: <div><a href={profile.tryhackme} target="_blank" rel="noreferrer">Open TryHackMe profile</a></div>,
    neofetch: <div className="neofetch"><pre>{`   /\\_/\\
  ( o.o )  SARTHAK.OS
   > ^ <   ─────────────
User: Sarthak Kumar Behera
Role: Aspiring Robotics & Security Engineer
Education: B.Tech CSE
Interests: Cybersecurity, AI, Robotics
Environment: Kali Linux / Embedded Systems`}</pre></div>,
    date: <div>{new Date().toString()}</div>,
    pwd: <div>/home/sarthak</div>,
    ls: <div>About  Cybersecurity  Projects  Robotics  Achievements  Certificates  Gallery  Resume  Contact</div>,
    tree: <div><pre>{`/home/sarthak/
├── About/
├── Cybersecurity/
├── Projects/
│   ├── Auto_Cryp/
│   ├── Companion_Bot/
│   └── Wild_Eye/
├── Robotics/
├── Achievements/
├── Certificates/
├── Gallery/
├── Resume/
└── Contact/`}</pre></div>,
  }

  const execute = (raw: string) => {
    const command = raw.trim()
    if (!command) return
    setCommandHistory(h => [...h, command])
    setHistoryIndex(-1)
    if (command === 'clear') {
      setHistory([])
    } else if (command === 'exit') {
      setHistory(h => [...h, '$ exit', 'Terminal session closed.'])
      onClose?.()
    } else if (commandOutput[command]) {
      setHistory(h => [...h, `$ ${command}`, commandOutput[command] as unknown as string])
    } else {
      setHistory(h => [...h, `$ ${command}`, `Command not found: ${command}`, "Type 'help' to view available commands."])
    }
    setInput('')
  }

  return (
    <div className="terminal-app" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-toolbar">
        <span>SECURE SHELL</span>
        <button type="button" onClick={onClose} aria-label="Close terminal" title="Close terminal"><X size={14} /></button>
      </div>
      {history.map((line, i) => <div className="terminal-line" key={i}>{typeof line === 'string' ? line : null}</div>)}
      {history.map((line, i) => typeof line !== 'string' ? <div className="terminal-line" key={`node-${i}`}>{line}</div> : null)}
      <div className="terminal-prompt">
        <span>sarthak@kali:~$</span>
        <input ref={inputRef} value={input} aria-label="Terminal command"
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') execute(input)
            if (e.key === 'ArrowUp') {
              e.preventDefault()
              const next = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex
              setHistoryIndex(next)
              setInput(commandHistory[commandHistory.length - 1 - next] || '')
            }
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              const next = historyIndex > 0 ? historyIndex - 1 : -1
              setHistoryIndex(next)
              setInput(next >= 0 ? commandHistory[commandHistory.length - 1 - next] : '')
            }
            if (e.key === 'Tab') {
              e.preventDefault()
              const matches = [...Object.keys(commandOutput), 'clear', 'exit'].filter(c => c.startsWith(input))
              if (matches.length === 1) setInput(matches[0])
            }
          }}
        />
      </div>
    </div>
  )
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <div className="section-title"><span>{eyebrow}</span><h2>{title}</h2></div>
}

function Application({ id, onClose }: { id: AppId; onClose: () => void }) {
  if (id === 'terminal') return <Terminal onClose={onClose} />
  if (id === 'firefox' || id === 'linkedin' || id === 'github' || id === 'tryhackme') return <BrowserApp id={id} />
  if (id === 'about') return (
    <div className="app-scroll about-app">
      <SectionTitle eyebrow="Identity" title="About Me" />
      <div className="profile-grid">
        <div className="profile-avatar">SK</div>
        <div>
          <h3>{profile.name}</h3>
          <p className="accent-text">{profile.role}</p>
          <p>{profile.education}</p>
          <p>{profile.degreeName} · {profile.degreePeriod}<br />Class XII: {profile.classXii} · Class X: {profile.classX}</p>
          <p>{profile.careerProfile}</p>
          <p>I am interested in building secure systems that connect intelligent software, embedded hardware and autonomous platforms. My engineering philosophy is to learn across boundaries, validate ideas through hands-on projects, and make security part of the design—not an afterthought.</p>
        </div>
      </div>
      <div className="info-cards">
        <article><span>Current direction</span><h4>Cybersecurity → AI Security</h4></article>
        <article><span>Long-term focus</span><h4>Autonomous Systems Security</h4></article>
      </div>
      <div className="experience-list"><h3>Experience & Leadership</h3>{experience.map((e, i) => <div key={i}><span>0{i + 1}</span><b>{e.role}</b><em>{e.organization}{e.period ? ` · ${e.period}` : ''}</em></div>)}</div>
    </div>
  )
  if (id === 'projects') return <ProjectsApp />
  if (id === 'cyber') return <CyberApp />
  if (id === 'robotics') return <RoboticsApp />
  if (id === 'achievements') return <AchievementsApp />
  if (id === 'certificates') return <CertificatesApp />
  if (id === 'gallery') return <GalleryApp />
  if (id === 'resume') return (
    <div className="app-scroll resume-app">
      <SectionTitle eyebrow="Document" title="Resume" />
      <div className="document-card">
        <div className="document-preview"><FileText size={64} /><b>{profile.name}</b><span>{profile.role}</span></div>
        <div><h3>Resume document</h3><p>Place your verified PDF at <code>/public/resume.pdf</code>. The download button will open that file directly.</p><a className="primary-btn" href="/resume.pdf" download>Download Resume</a></div>
      </div>
    </div>
  )
  if (id === 'contact') return <ContactApp />
  if (id === 'files') return <FileManager />
  return null
}

function ProjectsApp() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? projects : projects.filter(p => p.category === filter)
  return <div className="app-scroll">
    <SectionTitle eyebrow="File Explorer" title="Project Directory" />
    <div className="filters">{['All', 'Cybersecurity', 'Robotics', 'Development', 'AI'].map(f => <button className={filter === f ? 'active' : ''} onClick={() => setFilter(f)} key={f}>{f}</button>)}</div>
    <div className="project-grid">{shown.map((p, i) => <article className="project-card" key={p.title}><div className="project-index">0{i + 1}</div><div className="project-status">{p.status}</div><h3>{p.title}</h3><p>{p.description}</p><div className="data-line"><span>Problem</span><p>{p.problem}</p></div><div className="data-line"><span>Contribution</span><p>{p.contribution}</p></div><div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div></article>)}</div>
  </div>
}

function CyberApp() {
  const modules = [
    ['Web Security', Bug, 'Application review simulation'], ['Network Security', Network, 'Traffic analysis simulation'],
    ['Penetration Testing', ScanLine, 'Assessment workflow simulation'], ['CTF', Lock, 'Challenge analysis simulation'],
    ['Digital Forensics', Search, 'Evidence inspection simulation'], ['Security Automation', Code2, 'Script planning simulation'],
    ['AI Security', Cpu, 'Model threat simulation'],
  ] as const
  return <div className="app-scroll">
    <SectionTitle eyebrow="Security workstation" title="Cybersecurity Lab" />
    <div className="simulation-banner"><ScanLine size={18} /><span>SIMULATION MODE</span> No real systems or networks are being scanned.</div>
    <div className="lab-grid">{modules.map(([name, Icon, detail]) => <article className="lab-card" key={name}><Icon size={22} /><h3>{name}</h3><p>{detail}</p><div className="meter"><span /></div></article>)}</div>
  </div>
}

function RoboticsApp() {
  return <div className="app-scroll">
    <SectionTitle eyebrow="Hardware interface" title="Robotics Lab" />
    <div className="robot-stage"><div className="robot-grid"><Cpu size={56} /><h3>COMPANION BOT</h3><span>Bluetooth · Voice Command · Motor Control</span></div></div>
    <div className="robot-details">
      <article><span>Controller</span><h3>Arduino</h3><p>Wireless robot control and sensor logic.</p></article>
      <article><span>Microcontroller</span><h3>ESP32</h3><p>Embedded and wireless system exploration.</p></article>
      <article><span>Competitions</span><h3>Race · Soccer · Sumo</h3><p>Participated in robotics challenges and competitions.</p></article>
    </div>
  </div>
}

function AchievementsApp() {
  const [category, setCategory] = useState('All')
  const shown = category === 'All' ? achievements : achievements.filter(a => a.category === category)
  return <div className="app-scroll">
    <SectionTitle eyebrow="Achievement wall" title="Competition Record" />
    <div className="filters">{['All', 'Cybersecurity', 'Robotics', 'Hackathons', 'Leadership', 'Workshops'].map(c => <button className={category === c ? 'active' : ''} onClick={() => setCategory(c)} key={c}>{c}</button>)}</div>
    <div className="achievement-grid">{shown.map(a => <article key={a.title + a.event}><Trophy size={26} /><span>{a.category}</span><h3>{a.title}</h3><p>{a.event}</p><em>VERIFIED</em></article>)}</div>
  </div>
}

function CertificatesApp() {
  return <div className="app-scroll">
    <SectionTitle eyebrow="Digital vault" title="Certificates" />
    <div className="vault-grid">
      {certificates.map(certificate => (
        <article className="certificate-card" key={certificate.credentialId || certificate.title}>
          <a className="certificate-image" href={certificate.image} target="_blank" rel="noreferrer" aria-label={`Open certificate image: ${certificate.title}`}>
            <img src={certificate.image} alt={`${certificate.title} certificate`} loading="lazy" />
          </a>
          <div className="certificate-details">
            <span className="certificate-issuer">{certificate.issuer}</span>
            <h3>{certificate.title}</h3>
            <p>{certificate.description}</p>
            {certificate.issueDate && <dl><dt>Date</dt><dd>{certificate.issueDate}</dd></dl>}
            {certificate.credentialId && <dl><dt>Credential ID</dt><dd>{certificate.credentialId}</dd></dl>}
            <a className="primary-btn" href={certificate.verificationUrl || certificate.image} target="_blank" rel="noreferrer">
              {certificate.verificationUrl ? 'Verify on Credly' : 'View certificate'} <ExternalLink size={14} />
            </a>
          </div>
        </article>
      ))}
    </div>
  </div>
}

function GalleryApp() {
  const [category, setCategory] = useState('All')
  const categories = ['All', 'CTF Events', 'Robotics Competitions', 'Hackathons', 'Workshops', 'Team Events', 'Project Development']
  return <div className="app-scroll">
    <SectionTitle eyebrow="Event archive" title="Gallery" />
    <div className="filters">{categories.map(c => <button className={category === c ? 'active' : ''} onClick={() => setCategory(c)} key={c}>{c}</button>)}</div>
    <div className="gallery-empty"><Images size={42} /><h3>No personal event photographs uploaded</h3><p>This archive intentionally uses no AI-generated or stock images as personal event photographs.</p></div>
  </div>
}

function BrowserApp({ id }: { id: 'firefox' | 'linkedin' | 'github' | 'tryhackme' }) {
  const links = [
    { name: 'LinkedIn', url: profile.linkedin, description: 'Professional profile and experience' },
    { name: 'GitHub', url: profile.github, description: 'Projects and source code' },
    { name: 'TryHackMe', url: profile.tryhackme, description: 'Cybersecurity labs and CTF progress' },
  ]
  const selected = id === 'linkedin' ? links[0] : id === 'github' ? links[1] : id === 'tryhackme' ? links[2] : null
  const shown = selected ? [selected] : links

  return (
    <div className="browser-app">
      <div className="browser-toolbar">
        <span className="browser-status">●</span>
        <div className="browser-address">{selected ? selected.url : 'sarthak://profiles'}</div>
      </div>
      <div className="app-scroll browser-content">
        <SectionTitle eyebrow={selected ? selected.name : 'Firefox'} title={selected ? selected.name : 'Professional Profiles'} />
        <div className="browser-cards">
          {shown.map(link => (
            <article key={link.name}>
              <Globe size={28} />
              <h3>{link.name}</h3>
              <p>{link.description}</p>
              <a className="primary-btn" href={link.url} target="_blank" rel="noreferrer">Open in Firefox <ExternalLink size={14} /></a>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

function ContactApp() {
  const [status, setStatus] = useState('')
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim()
    const message = String(form.get('message') || '').trim()
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus(`Your email application should open with this message addressed to ${profile.email}.`)
  }
  return <div className="app-scroll">
    <SectionTitle eyebrow="Secure channel" title="Contact Center" />
    <div className="contact-grid">
      <div className="contact-links">
        <a href={`mailto:${profile.email}`}><Send /> {profile.email} <ExternalLink /></a>
        <a href="tel:+919861788233"><Contact /> {profile.phone} <ExternalLink /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink /> LinkedIn <ExternalLink /></a>
        <a href={profile.github} target="_blank" rel="noreferrer"><ExternalLink /> GitHub <ExternalLink /></a>
        <a href={profile.tryhackme} target="_blank" rel="noreferrer"><ShieldCheck /> TryHackMe <ExternalLink /></a>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <label>Name<input name="name" required /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Message<textarea name="message" required /></label>
        <button className="primary-btn" type="submit"><Send size={16} /> Send Inquiry</button>
        {status && <p className="form-status">{status}</p>}
      </form>
    </div>
  </div>
}

function FileManager() {
  const dirs = ['About', 'Cybersecurity', 'Projects', 'Robotics', 'Achievements', 'Certificates', 'Gallery', 'Resume', 'Contact']
  return <div className="app-scroll file-manager">
    <SectionTitle eyebrow="/home/sarthak" title="File Manager" />
    <div className="file-grid">{dirs.map(d => <div className="file-item" key={d}><Folder /><span>{d}</span></div>)}</div>
  </div>
}

function DesktopWindow({ windowState, onClose, onMinimize, onMaximize, onFocus, children }: {
  windowState: WindowState; onClose: () => void; onMinimize: () => void; onMaximize: () => void; onFocus: () => void; children: ReactNode
}) {
  const [position, setPosition] = useState({ x: 180 + (windowState.z % 6) * 20, y: 90 + (windowState.z % 5) * 18 })
  const drag = useRef<{ x: number; y: number } | null>(null)
  if (windowState.minimized) return null
  const startDrag = (e: React.PointerEvent) => {
    if (windowState.maximized || (e.target instanceof Element && e.target.closest('button'))) return
    drag.current = { x: e.clientX - position.x, y: e.clientY - position.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const moveDrag = (e: React.PointerEvent) => {
    if (!drag.current) return
    setPosition({ x: Math.max(0, e.clientX - drag.current.x), y: Math.max(38, e.clientY - drag.current.y) })
  }
  return <motion.section
    className={`desktop-window ${windowState.maximized ? 'maximized' : ''}`}
    style={{ left: position.x, top: position.y, zIndex: windowState.z }}
    initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }}
    onPointerDown={onFocus}
  >
    <header className="window-bar" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={() => { drag.current = null }}>
      <div className="window-dots">
        <button type="button" onClick={onClose} aria-label={`Close ${windowState.title}`} title="Close" className="close" />
        <button type="button" onClick={onMinimize} aria-label={`Minimize ${windowState.title}`} title="Minimize" className="min" />
        <button type="button" onClick={onMaximize} aria-label={`${windowState.maximized ? 'Restore' : 'Maximize'} ${windowState.title}`} title={windowState.maximized ? 'Restore' : 'Maximize'} className="max" />
      </div>
      <span>{windowState.title}</span><div />
    </header>
    <div className="window-content">{children}</div>
  </motion.section>
}

function App() {
  const [booted, setBooted] = useState(false)
  const [windows, setWindows] = useState<WindowState[]>([])
  const [topZ, setTopZ] = useState(10)
  const [clock, setClock] = useState(new Date())
  const [context, setContext] = useState<{ x: number; y: number } | null>(null)
  const [wallpaper, setWallpaper] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const openApp = (id: AppId) => {
    setContext(null)
    setTopZ(z => z + 1)
    setWindows(current => {
      const existing = current.find(w => w.id === id)
      if (existing) return current.map(w => w.id === id ? { ...w, minimized: false, z: topZ + 1 } : w)
      const app = apps.find(a => a.id === id)
      return [...current, { id, title: app?.title || 'File Manager', minimized: false, maximized: false, z: topZ + 1 }]
    })
  }
  const updateWindow = (id: AppId, patch: Partial<WindowState>) => setWindows(w => w.map(item => item.id === id ? { ...item, ...patch } : item))
  const enter = (app?: AppId) => { setBooted(true); if (app) window.setTimeout(() => openApp(app), 100) }

  return (
    <AnimatePresence mode="wait">
      {!booted ? <BootScreen key="boot" onEnter={enter} /> : (
        <motion.main key="desktop" className={`desktop wallpaper-${wallpaper}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="cyber-grid" />
          <div className="particles">{Array.from({ length: 18 }).map((_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 92}%`, animationDelay: `${i * -0.7}s` }} />)}</div>
          <header className="top-panel">
            <button className="activities" onClick={() => openApp('files')}>Activities</button>
            <div className="panel-center">{clock.toLocaleDateString()}</div>
            <div className="panel-status"><Wifi size={15} /><BatteryMedium size={18} /><span>{clock.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span></div>
          </header>
          <section className="desktop-icons" onContextMenu={e => { e.preventDefault(); setContext({ x: e.clientX, y: e.clientY }) }}>
            {apps.map(app => <div className="desktop-icon-wrap" key={app.id}>
              <button className="desktop-icon" onClick={() => {
              if (app.id === 'linkedin') {
                window.open(profile.linkedin, '_blank', 'noopener,noreferrer')
              } else if (app.id === 'github') {
                window.open(profile.github, '_blank', 'noopener,noreferrer')
              } else if (app.id === 'tryhackme') {
                window.open(profile.tryhackme, '_blank', 'noopener,noreferrer')
              } else {
                openApp(app.id)
              }
            }}>
              <span className="icon-box" style={{ '--icon-color': app.color } as React.CSSProperties}><app.icon /></span>
              <b>{app.title}</b>
              </button>
              {windows.some(item => item.id === app.id) && <button className="desktop-icon-close" aria-label={`Close ${app.title}`} title={`Close ${app.title}`} onClick={() => setWindows(current => current.filter(item => item.id !== app.id))}><X size={11} /></button>}
            </div>)}
          </section>
          {windows.map(w => <DesktopWindow key={w.id} windowState={w}
            onClose={() => setWindows(current => current.filter(x => x.id !== w.id))}
            onMinimize={() => updateWindow(w.id, { minimized: true })}
            onMaximize={() => updateWindow(w.id, { maximized: !w.maximized })}
            onFocus={() => { setTopZ(z => z + 1); updateWindow(w.id, { z: topZ + 1 }) }}
          ><Application id={w.id} onClose={() => setWindows(current => current.filter(x => x.id !== w.id))} /></DesktopWindow>)}
          {context && <div className="context-menu" style={{ left: context.x, top: context.y }} onPointerLeave={() => setContext(null)}>
            <button onClick={() => setWallpaper(v => (v + 1) % 3)}>Change wallpaper</button>
            <button onClick={() => openApp('terminal')}>Open terminal</button>
            <button onClick={() => setWindows([])}>Close all windows</button>
          </div>}
          <footer className="taskbar">
            <button className="launcher" onClick={() => openApp('files')}>S</button>
            {windows.map(w => <button key={w.id} className={w.minimized ? '' : 'active'} onClick={() => { setTopZ(z => z + 1); updateWindow(w.id, { minimized: false, z: topZ + 1 }) }}>{apps.find(a => a.id === w.id)?.title || w.title}</button>)}
          </footer>
        </motion.main>
      )}
    </AnimatePresence>
  )
}

export default App
