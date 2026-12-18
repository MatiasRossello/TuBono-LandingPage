import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  BadgeCheck,
  Check,
  ChevronRight,
  CirclePlay,
  History,
  LockKeyhole,
  Menu,
  Plus,
  X,
  CloudUpload,
  PenLine,
  ChartNoAxesCombined,
} from 'lucide-react'
import Demo from './Demo'
import Portal from './Portal'
import './style.css'

const links = [
  ['inicio', 'Inicio'],
  ['panel', 'Plataforma'],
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
      <div className="container topbar">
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

function Threads() {
  return (
    <svg className="threads" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: 34 }, (_, i) => (
        <path
          key={i}
          d={`M-50 ${150 + i * 10} C 140 ${620 + i * 3} 340 ${260 + i * 11} 585 760 M1490 ${340 - i * 7} C 1230 ${740 - i * 13} 1130 ${225 + i * 10} 865 760`}
          fill="none"
          stroke="currentColor"
          strokeWidth={i % 9 === 0 ? 1.2 : 0.75}
          opacity={0.15 + 0.6 * Math.sin((i / 34) * Math.PI)}
        />
      ))}
    </svg>
  )
}

function Hero({ openDemo }: DemoAction) {
  return (
    <section className="hero">
      <div className="backdrop">
        <Threads />
      </div>
      <div className="hero-copy container">
        <h1>
          Recibos de sueldo,
          <br />
          <em>del envío a la firma.</em>
        </h1>
        <p>
          Centralizá la emisión, la firma y el archivo de recibos digitales sin cambiar tu sistema de
          liquidación.
        </p>
        <div className="actions">
          <button className="btn" onClick={openDemo}>
            <CirclePlay /> Probar demo
          </button>
          <a className="btn secondary" href="#panel">
            Explorar panel <ArrowDown />
          </a>
        </div>
      </div>
      <Portal />
    </section>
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
  const icons = [CloudUpload, PenLine, ChartNoAxesCombined]
  return (
    <section id="como-funciona" className="section container workflow">
      <div className="kicker">Cómo funciona</div>
      <h2>Una gestión en tres pasos.</h2>
      <div className="steps">
        {steps.map(([title, body], i) => {
          const Icon = icons[i]
          return (
            <article key={title}>
              <div className="step-icon">
                <Icon />
                <span>0{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
              {i === 1 && (
                <button className="inline-action" onClick={openDemo}>
                  Probar firma <ArrowRight />
                </button>
              )}
              {i === 2 && (
                <a className="inline-action" href="#panel">
                  Ver panel <ArrowRight />
                </a>
              )}
              {i === 0 && (
                <a
                  className="inline-action"
                  href="#integracion"
                  onClick={() => {
                    const detail = document.querySelector<HTMLDetailsElement>('#integracion')
                    if (detail) detail.open = true
                  }}
                >
                  Opciones de carga <ArrowRight />
                </a>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}

const audiences = [
  {
    name: 'Recursos Humanos',
    title: 'Visibilidad sobre cada liquidación.',
    benefits: [
      'Emití recibos por empleado, grupo o período.',
      'Identificá las firmas pendientes y revisá los motivos de disconformidad.',
      'Respondé consultas y conservá el historial de cada conversación.',
    ],
  },
  {
    name: 'Empleados',
    title: 'Tus recibos, donde estés.',
    benefits: [
      'Revisá y firmá desde el celular o la computadora.',
      'Descargá una copia de tus recibos cuando la necesites.',
      'Contactá a Recursos Humanos y enviá certificados desde la app.',
    ],
  },
]

function Benefits({ openDemo }: DemoAction) {
  const [active, setActive] = useState(0)
  return (
    <section id="beneficios" className="section benefits">
      <div className="container split">
        <img
          className="team"
          alt="Dos profesionales revisan una liquidación en la oficina"
          src="/equipo.webp"
          width="1254"
          height="1254"
          loading="lazy"
        />
        <div>
          <div className="kicker">Beneficios</div>
          <div className="switch" role="group" aria-label="Beneficios por perfil">
            {audiences.map(({ name }, i) => (
              <button key={name} aria-pressed={active === i} onClick={() => setActive(i)}>
                {name}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <h2>{audiences[active].title}</h2>
            <ul>
              {audiences[active].benefits.map((item) => (
                <li key={item}>
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <button className="btn" onClick={active ? openDemo : () => setActive(1)}>
            {active ? 'Abrir demo' : 'Ver como empleado'} <ArrowRight />
          </button>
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
              Información segura,
              <br /> <em>firmas trazables.</em>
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
            <details key={q} name="faq" id={q === questions[0][0] ? 'integracion' : undefined}>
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
      <div className="closing">
        <Threads />
        <div className="container">
          <h2>Conocé la experiencia de firma.</h2>
          <p>Revisá y firmá un recibo de ejemplo sin crear una cuenta.</p>
          <button className="btn" onClick={openDemo}>
            Probar demo <ArrowUpRight />
          </button>
        </div>
      </div>
      <div className="container">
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

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target instanceof HTMLDetailsElement) target.open = true
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <svg className="filters" width="0" height="0" aria-hidden="true">
        <filter id="negative" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  -1 1 0 0 1  -1 0 1 0 1  0 -1.8 0 1.74 0" />
        </filter>
      </svg>
      <div id="inicio" />
      <Header openDemo={openDemo} />
      <main>
        <Hero openDemo={openDemo} />

        <Workflow openDemo={openDemo} />
        <Benefits openDemo={openDemo} />
        <Details />
      </main>
      <Footer openDemo={openDemo} />
      {demo && <Demo onClose={() => setDemo(false)} />}
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
