import { useState, useRef } from 'react'
import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CircleAlert,
  Clock3,
  Files,
  Search,
  X,
} from 'lucide-react'

const states = [
  { label: 'Total emitidos', icon: Files, tone: 'all' },
  { label: 'Conformes', icon: CircleCheck, tone: 'ok' },
  { label: 'Pendientes', icon: Clock3, tone: 'pending' },
  { label: 'En disconformidad', icon: CircleAlert, tone: 'review' },
]
const periods = ['Noviembre 2026', 'Octubre 2026', 'Septiembre 2026']
const people = [
  'Lucía Pérez',
  'Mateo Rodríguez',
  'Valentina Díaz',
  'Santiago Ruiz',
  'Sofía Molina',
  'Martín Ibarra',
  'Paula López',
  'Gabriel Costa',
  'Tomás Medina',
  'Clara Serrano',
  'Gonzalo Torres',
  'Francisca Soto',
  'Marcos Sosa',
  'Natalia Gil',
  'Pablo Vázquez',
  'Andrea López',
  'Joaquín Funes',
  'Carolina Rojas',
  'Victoria Luna',
  'Juan Giménez',
  'Matías Martínez',
  'Camila García',
  'Daniel Castro',
  'Julia Gómez',
]
const labels = ['', 'Conforme', 'Pendiente', 'En disconformidad']
const pageSize = 4
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

function sampleReceipts(period: number) {
  return people.map((name, i) => {
    const pending = period === 0 && [0, 6, 11, 15].includes(i)
    const review = [[3, 13], [8], [4, 14, 16]][period].includes(i)
    return {
      name,
      id: String(24 + i).padStart(3, '0'),
      status: pending ? 2 : review ? 3 : 1,
      date: pending ? '—' : String((i % 4) + 1).padStart(2, '0') + '/' + (12 - period) + '/2026',
    }
  })
}

export default function Portal() {
  const [period, setPeriod] = useState(0)
  const [status, setStatus] = useState(0)
  const search = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(0)
  const rows = sampleReceipts(period)
  const term = normalize(query.trim())
  const results = rows.filter(
    (row) => (!status || row.status === status) && normalize(row.name + ' ' + row.id).includes(term),
  )
  const start = page * pageSize

  return (
    <section className="portal" id="panel" aria-label="Ejemplo interactivo de gestión de recibos">
      <div className="portal-nav">
        <img src="/tubono.webp" alt="TuBono" width="625" height="139" />
        <span>Portal de Recursos Humanos</span>
        <small>Datos de ejemplo</small>
      </div>
      <div className="portal-body">
        <div className="portal-title">
          <h2>Recibos de sueldo</h2>
          <label className="month">
            <CalendarDays />
            <select
              aria-label="Período"
              value={period}
              onChange={(e) => {
                setPeriod(Number(e.target.value))
                setStatus(0)
                setPage(0)
                setQuery('')
              }}
            >
              {periods.map((month, i) => (
                <option value={i} key={month}>
                  {month}
                </option>
              ))}
            </select>
            <ChevronDown />
          </label>
        </div>
        <div className="metrics" role="group" aria-label="Filtrar por estado">
          {states.map(({ label, icon: Icon, tone }, i) => (
            <button
              key={tone}
              className={tone}
              aria-pressed={status === i}
              onClick={() => {
                setStatus(i === status ? 0 : i)
                setPage(0)
              }}
            >
              <span>
                <Icon />
              </span>
              <span>
                {label}
                <strong>{i === 0 ? rows.length : rows.filter((row) => row.status === i).length}</strong>
              </span>
            </button>
          ))}
        </div>
        <div className="records">
          <div className="search">
            <Search />
            <input
              ref={search}
              type="text"
              placeholder="Buscar por nombre o legajo"
              aria-label="Buscar por nombre o legajo"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(0)
              }}
            />
            {query && (
              <button
                aria-label="Borrar búsqueda"
                onClick={() => {
                  setQuery('')
                  setPage(0)
                  search.current?.focus()
                }}
              >
                <X />
              </button>
            )}
          </div>
          <table>
            <thead>
              <tr>
                <th>Empleado</th>
                <th>Legajo</th>
                <th>Estado de firma</th>
                <th>Fecha de firma</th>
              </tr>
            </thead>
            <tbody>
              {results.slice(start, start + pageSize).map(({ name, id, status: state, date }) => (
                <tr key={id}>
                  <td>
                    <span className="initials" aria-hidden="true">
                      {name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')}
                    </span>
                    {name}
                    <small>Legajo {id}</small>
                  </td>
                  <td>{id}</td>
                  <td>
                    <span className={'badge ' + states[state].tone}>{labels[state]}</span>
                    {date !== '—' && <small>{date}</small>}
                  </td>
                  <td>{date}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!results.length && <p className="empty">No hay recibos que coincidan con la búsqueda.</p>}
          <div className="pager">
            <span aria-live="polite">
              {results.length
                ? start + 1 + '–' + Math.min(start + pageSize, results.length) + ' de '
                : ''}
              {results.length} {results.length === 1 ? 'recibo' : 'recibos'}
            </span>
            <button aria-label="Página anterior" disabled={!page} onClick={() => setPage(page - 1)}>
              <ChevronLeft />
            </button>
            <button
              aria-label="Página siguiente"
              disabled={start + pageSize >= results.length}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
