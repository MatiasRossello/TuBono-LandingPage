import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  BadgeCheck,
  Check,
  ChevronRight,
  CirclePlay,
  FileCheck2,
  FileText,
  FolderCheck,
  History,
  LockKeyhole,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Plus,
  ShieldCheck,
  X,
  Users,
  PenLine,
  CloudUpload,
} from 'lucide-react'
import Demo from './Demo'
import './style.css'

const links = [
  ['inicio', 'Inicio'],
  ['como-funciona', 'Cómo funciona'],
  ['beneficios', 'Beneficios'],
  ['seguridad', 'Seguridad'],
  ['preguntas', 'Preguntas frecuentes'],
]

function Logo() {
  return (
    <a href="#inicio" className="logo" aria-label="TuBono, inicio">
      <img src="/tubono.webp" alt="TuBono" width="625" height="139" />
    </a>
  )
}

type DemoAction = { openDemo: () => void }

function Header({ openDemo }: DemoAction) {
  const [expanded, setExpanded] = useState(false)
  const [current, setCurrent] = useState('inicio')
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)!).reverse()
    function updateSection() {
      const marker = Math.max(112, window.innerHeight * 0.32)
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      const visible = atBottom
        ? sections[0]
        : sections.find((section) => section.getBoundingClientRect().top <= marker)
      setCurrent(visible?.id ?? 'inicio')
    }
    updateSection()
    window.addEventListener('scroll', updateSection, { passive: true })
    window.addEventListener('resize', updateSection)
    return () => {
      window.removeEventListener('scroll', updateSection)
      window.removeEventListener('resize', updateSection)
    }
  }, [])

  useEffect(() => {
    if (!expanded) return
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setExpanded(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setExpanded(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [expanded])

  return (
    <header
      ref={header}
      onClick={(event) => {
        if ((event.target as Element).closest('a')) setExpanded(false)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false)
      }}
    >
      <div className="topbar">
        <Logo />
        <button
          className="menu"
          ref={toggle}
          aria-label={expanded ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={expanded}
          aria-controls="navigation"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={expanded ? 'expanded' : ''} aria-label="Secciones">
          {links.map(([id, name]) => (
            <a href={'#' + id} key={id} aria-current={current === id ? 'location' : undefined}>
              {name}
              <ChevronRight aria-hidden="true" />
            </a>
          ))}
        </nav>
        <button
          className="btn small"
          onClick={() => {
            setExpanded(false)
            openDemo()
          }}
        >
          Ver demo <ArrowUpRight />
        </button>
      </div>
    </header>
  )
}

function Signature() {
  return (
    <svg
      className="signature"
      viewBox="0 0 194 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        pathLength="1"
        d="M10 40C44 36 75 2 60 5 44 8 21 52 36 48c10-3 35-38 34-30S55 43 59 43c3 1 16-21 18-17s-5 18-1 15c5-3 8-12 10-10l-1 9c7-6 13-14 14-10l-1 8c26-21 43-42 32-34-11 6-32 48-24 43 6-4 16-24 18-20l-2 8 10-7c4-2-3 8 2 6 14-4 23-13 48-10M64 51c21-5 75-11 98-11"
      />
    </svg>
  )
}

function Portrait() {
  return (
    <div className="portrait" aria-hidden="true">
      <svg viewBox="0 0 620 590" fill="none" className="shape">
        <path
          fill="currentColor"
          d="M20 590v-91C20 291 154 140 375 126l220-15v277c0 101-60 174-121 202Z"
        />
        <path
          d="M-12 574c12-57 45-83 92-74 51 10 41 48 11 42-38-8-13-82 72-114M526 450c-16-52 54-64 73-29 34 64-94 34-22-59 16-21 40-34 63-39"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <img
        className="woman"
        src="/portada.webp"
        width="1122"
        height="1402"
        alt=""
        fetchPriority="high"
      />
      <svg
        viewBox="0 0 75 76"
        className="rays"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      >
        <path d="M9 37 15 8M29 44 56 16M43 63 70 56" />
      </svg>
      <div className="float receipt">
        <div className="notification">
          <span className="box">
            <FileText />
          </span>
          <div>
            Recibo de sueldo<small>Noviembre 2026</small>
          </div>
        </div>
        <Signature />
      </div>
      <div className="float signed notification">
        <span className="success">
          <Check />
        </span>
        <div>
          Recibo firmado<small>Hoy, 10:32 h</small>
        </div>
      </div>
    </div>
  )
}

function Hero({ openDemo }: DemoAction) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="intro">
          <div className="label">
            <FileCheck2 /> Recibos de sueldo digitales
          </div>
          <h1>
            Tu trabajo.
            <br />
            <em>Más simple.</em>
          </h1>
          <p>
            Emití, firmá y guardá los recibos de sueldo de tu equipo en un solo lugar, desde cualquier
            dispositivo.
          </p>
          <div className="actions">
            <button className="btn" onClick={openDemo}>
              Probar demo <ArrowRight />
            </button>
            <a href="#como-funciona" className="btn light">
              <CirclePlay /> Cómo funciona
            </a>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  )
}

const highlights = [
  { icon: PenLine, title: 'Firma online', copy: 'Sin imprimir papeles' },
  { icon: ShieldCheck, title: 'Acceso seguro', copy: 'Con clave personal' },
  { icon: MonitorSmartphone, title: 'Multidispositivo', copy: 'Celular o computadora' },
  { icon: MessageCircle, title: 'Canal directo', copy: 'Con Recursos Humanos' },
]

function Highlights() {
  return (
    <div className="highlights">
      <ul className="container">
        {highlights.map(({ icon: Icon, title, copy }) => (
          <li key={title}>
            <span className="box">
              <Icon />
            </span>
            <div>
              {title}
              <small>{copy}</small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

const steps = [
  [
    'Emití o subí los recibos',
    'Conectá tu sistema de sueldos para generar los recibos en TuBono o subí los PDF de tu estudio contable. Cada empleado recibe el suyo.',
  ],
  [
    'Tu equipo revisa y firma',
    'Desde el celular o la computadora, cada persona revisa su recibo y firma con su clave. Si está en desacuerdo, puede dejar el motivo por escrito.',
  ],
  [
    'Consultá el estado de cada firma',
    'Filtrá por estado para saber qué firmas faltan. Los recibos quedan ordenados por período y podés descargar la liquidación completa.',
  ],
]

function Workflow({ openDemo }: DemoAction) {
  const [active, setActive] = useState(0)
  return (
    <section id="como-funciona" className="section container split">
      <div>
        <div className="kicker">Cómo funciona</div>
        <h2>
          Del recibo a la firma
          <br /> en tres pasos.
        </h2>
        <div className="steps">
          {steps.map(([title, body], i) => (
            <div key={title} className={i === active ? 'selected' : ''}>
              <button
                aria-disabled={active === i}
                aria-expanded={active === i}
                aria-controls={'step-' + i}
                onClick={() => setActive(i)}
              >
                <span>0{i + 1}</span>
                {title}
              </button>
              <p id={'step-' + i} hidden={active !== i}>
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="preview">
        <div className="panel">
          <div className="panel-bar">
            <img alt="TuBono" src="/tubono.webp" />
            <span>{active === 1 ? 'Mi portal' : 'Recursos Humanos'}</span>
          </div>
          <div key={active} className="panel-content">
            <h3>{['Nueva liquidación', 'Mis recibos', 'Estado de firmas'][active]}</h3>
            {active === 0 && (
              <div className="upload">
                <CloudUpload />
                <strong>Recibos de noviembre.pdf</strong>
                <span>24 recibos asignados</span>
              </div>
            )}
            {active === 1 && (
              <div className="file">
                <FileText />
                <div>
                  Noviembre 2026<small>Mensual · Pendiente de firma</small>
                </div>
              </div>
            )}
            {active === 2 && (
              <>
                <div className="progress" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                {['18 firmados de conformidad', '4 pendientes de firma', '2 en disconformidad'].map(
                  (line) => (
                    <div className="stat" key={line}>
                      {line}
                    </div>
                  ),
                )}
              </>
            )}
          </div>
          <button
            className="btn small"
            onClick={active === 1 ? openDemo : () => setActive(active === 0 ? 1 : 0)}
          >
            {['Ver como empleado', 'Abrir demo', 'Volver al inicio'][active]} <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  )
}

function Benefits() {
  return (
    <section id="beneficios" className="section benefits">
      <div className="container">
        <div className="kicker">Beneficios</div>
        <h2>Un portal para todo el equipo.</h2>
        <div className="pair">
          <article>
            <Users />
            <h3>Para Recursos Humanos</h3>
            <p>
              Gestioná una liquidación completa o un solo legajo. Encontrá los recibos pendientes y
              respondé consultas con todo el historial a mano.
            </p>
          </article>
          <article>
            <FolderCheck />
            <h3>Para cada empleado</h3>
            <p>
              Firmá desde donde estés, descargá recibos anteriores y enviá certificados a Recursos
              Humanos con una foto desde el celular.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

const protections = [
  {
    icon: LockKeyhole,
    title: 'Acceso personal',
    copy: 'Cada empleado ve solo sus recibos. Los archivos de salud están restringidos a las personas autorizadas.',
  },
  {
    icon: History,
    title: 'Registro de cada firma',
    copy: 'Cada firma guarda la fecha, la hora y el dispositivo utilizado. Si hay disconformidad, también queda el motivo.',
  },
  {
    icon: BadgeCheck,
    title: 'Documentos protegidos',
    copy: 'Una vez firmado, el recibo no se puede modificar ni borrar. Los datos de cada empresa se guardan en una base separada.',
  },
]

const questions = [
  [
    '¿Tengo que cambiar mi sistema de sueldos?',
    'Podés seguir liquidando como hasta ahora. Si tu sistema permite la conexión, TuBono genera los recibos con esos datos. También podés subir los PDF que ya tenés y TuBono los asigna a cada empleado.',
  ],
  [
    '¿Cómo se firma un recibo?',
    'Entrás al portal con tu legajo y contraseña. Revisás los recibos pendientes del más antiguo al más reciente, elegís si estás de acuerdo y confirmás cada firma con tu contraseña personal.',
  ],
  [
    '¿Qué pasa si no estoy de acuerdo con el recibo?',
    'Podés firmar en disconformidad. El portal te pide que escribas el motivo para que Recursos Humanos pueda revisarlo.',
  ],
  [
    '¿Puedo descargar o imprimir los recibos?',
    'Sí. Cada empleado puede descargar sus recibos firmados las veces que necesite. La empresa también puede descargar períodos completos o generar un archivo listo para imprimir.',
  ],
  [
    '¿Cómo empieza mi empresa a usar TuBono?',
    'Primero revisamos cómo liquidan los sueldos. Después configuramos el portal con los datos y el logo de tu empresa, hacemos una prueba con Recursos Humanos y damos de alta al personal.',
  ],
]

function Details() {
  return (
    <>
      <section className="section safety" id="seguridad">
        <div className="container split">
          <div>
            <div className="kicker">Seguridad</div>
            <h2>
              Tu información,
              <br /> <em>bien cuidada.</em>
            </h2>
          </div>
          <div>
            {protections.map(({ icon: Icon, title, copy }) => (
              <article key={title}>
                <Icon />
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="container section split faq" id="preguntas">
        <h2>
          Preguntas
          <br /> frecuentes.
        </h2>
        <div>
          {questions.map(([q, a]) => (
            <details key={q} name="faq">
              <summary>
                {q}
                <Plus />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}

function Footer({ openDemo }: DemoAction) {
  return (
    <footer id="pie">
      <div className="container">
        <section className="closing" aria-labelledby="demo-invite">
          <div className="closing-copy">
            <h2 id="demo-invite">
              Probá TuBono <em>en acción.</em>
            </h2>
            <p>Revisá un recibo de ejemplo y simulá la firma sin crear una cuenta.</p>
            <button className="btn light" onClick={openDemo}>
              Probar demo <ArrowRight />
            </button>
          </div>
          <div className="closing-art" aria-hidden="true">
            <svg viewBox="0 0 490 340" fill="none">
              <path
                fill="var(--coral)"
                d="M25 340C25 151 139 66 316 66h174v119c0 98-80 155-180 155Z"
              />
              <path
                d="M-24 302c16-55 82-104 121-82 36 21 9 56-19 31-31-28 12-108 104-100m147 61c41-34 112-21 120-55 5-25-48-7-31 25 19 36 75-6 97-61"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="paper">
              <FileText />
              <div className="paper-lines">
                <i />
                <i />
                <i />
              </div>
              <Signature />
              <span className="success">
                <Check />
              </span>
            </div>
          </div>
        </section>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>Tu trabajo. Más simple.</p>
          </div>
          <nav aria-label="Pie de página">
            {links.slice(1).map(([id, name]) => (
              <a key={id} href={'#' + id}>
                {name}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-base">
          <small>© {new Date().getFullYear()} TuBono</small>
          <a href="#inicio">
            Volver arriba <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [demo, setDemo] = useState(false)
  const openDemo = () => setDemo(true)
  return (
    <>
      <div id="inicio" />
      <Header openDemo={openDemo} />
      <main>
        <Hero openDemo={openDemo} />
        <Highlights />
        <Workflow openDemo={openDemo} />
        <Benefits />
        <Details />
      </main>
      <Footer openDemo={openDemo} />
      {demo && <Demo onClose={() => setDemo(false)} />}
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
