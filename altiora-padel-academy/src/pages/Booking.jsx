import { useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ChevronLeft, ChevronRight, Check, CalendarDays, Clock,
  LayoutGrid, UserX, ArrowRight, ShieldCheck, Star, Zap,
} from 'lucide-react'
import Layout from '../components/Layout'
import CoachPhoto from '../components/CoachPhoto'
import Reveal from '../components/Reveal'
import { courtTypes, timeSlots, bookedSlots, coaches } from '../data'

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

function buildWeek(offset = 0) {
  const base = new Date()
  base.setDate(base.getDate() + offset * 7)
  const monday = new Date(base)
  const day = (base.getDay() + 6) % 7
  monday.setDate(base.getDate() - day)
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    return d
  })
}

function StepLabel({ n, label, icon: Icon }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-sm font-bold text-ink">
        {n}
      </span>
      <span className="flex items-center gap-1.5 text-sm font-bold text-ink">
        <Icon size={15} className="text-ink/40" /> {label}
      </span>
    </div>
  )
}

export default function Booking() {
  const [params] = useSearchParams()
  const preselectedCoach = params.get('coach')

  const [weekOffset, setWeekOffset] = useState(0)
  const week = useMemo(() => buildWeek(weekOffset), [weekOffset])
  const today = new Date().toDateString()

  const [selectedDate, setSelectedDate] = useState(() => buildWeek(0)[0])
  const [selectedTime, setSelectedTime] = useState(null)
  const [selectedCourt, setSelectedCourt] = useState('cristal')
  const [selectedCoach, setSelectedCoach] = useState(preselectedCoach || '')

  const coachObj = coaches.find((c) => c.id === selectedCoach)
  const canConfirm = selectedDate && selectedTime

  return (
    <Layout showFooter={false}>
      <section className="px-6 pb-20 pt-28">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <Reveal className="mb-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
              <Zap size={14} /> Reserva tu pista
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
              Reserva tu próxima partida
            </h1>
            <p className="mt-3 text-white/55">
              Elige entrenador, día y hora. Confirmación al instante.
            </p>
          </Reveal>

          {/* ============ 3-COLUMN LAYOUT ============ */}
          {/* Col B: day/time/court (left)  |  Col A: coaches (middle)  |  Col C: summary (right) */}
          <div className="grid gap-6 lg:grid-cols-[1fr_260px_300px]">

            {/* ── B: DATE / TIME / COURT ── */}
            <Reveal className="bubble space-y-7 p-6 md:p-8">
              {/* DATE */}
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <StepLabel n={2} label="Elige el día" icon={CalendarDays} />
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
                      disabled={weekOffset === 0}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/10 text-ink/60 transition hover:border-ink/30 disabled:opacity-30"
                    >
                      <ChevronLeft size={17} />
                    </button>
                    <button
                      onClick={() => setWeekOffset((w) => w + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/10 text-ink/60 transition hover:border-ink/30"
                    >
                      <ChevronRight size={17} />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {week.map((d, i) => {
                    const active = d.toDateString() === selectedDate?.toDateString()
                    const isToday = d.toDateString() === today
                    return (
                      <button
                        key={i}
                        onClick={() => setSelectedDate(d)}
                        className={`flex flex-col items-center gap-1 rounded-2xl border py-3 transition active:scale-[0.97] ${
                          active
                            ? 'border-accent bg-accent text-ink'
                            : 'border-ink/10 text-ink/70 hover:border-ink/30'
                        }`}
                      >
                        <span className="text-[11px] font-semibold uppercase">{WEEKDAYS[i]}</span>
                        <span className="text-lg font-bold">{d.getDate()}</span>
                        {isToday && (
                          <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-ink' : 'bg-accent'}`} />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* TIME */}
              <div>
                <StepLabel n={3} label="Elige la hora" icon={Clock} />
                <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
                  {timeSlots.map((t) => {
                    const booked = bookedSlots.includes(t)
                    const active = selectedTime === t
                    return (
                      <button
                        key={t}
                        disabled={booked}
                        onClick={() => setSelectedTime(t)}
                        className={`rounded-xl border py-2.5 text-sm font-semibold transition active:scale-[0.97] ${
                          booked
                            ? 'cursor-not-allowed border-ink/5 bg-ink/5 text-ink/25 line-through'
                            : active
                              ? 'border-accent bg-accent text-ink'
                              : 'border-ink/10 text-ink/70 hover:border-ink/40'
                        }`}
                      >
                        {t}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* COURT */}
              <div>
                <StepLabel n={4} label="Tipo de pista" icon={LayoutGrid} />
                <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                  {courtTypes.map((c) => {
                    const active = selectedCourt === c.id
                    return (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCourt(c.id)}
                        className={`rounded-2xl border p-4 text-left transition active:scale-[0.97] ${
                          active ? 'border-accent bg-accent/10' : 'border-ink/10 hover:border-ink/30'
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                            active ? 'bg-accent text-ink' : 'bg-ink/5 text-ink/50'
                          }`}
                        >
                          {active ? <Check size={16} /> : c.label[0]}
                        </span>
                        <p className="mt-3 font-bold text-ink">{c.label}</p>
                        <p className="text-xs leading-tight text-ink/50">{c.desc}</p>
                      </button>
                    )
                  })}
                </div>
              </div>
            </Reveal>

            {/* ── A: COACHES ── */}
            <Reveal delay={60}>
              <div className="bubble p-5 lg:sticky lg:top-28">
                <StepLabel n={1} label="Entrenador" icon={Star} />
                <p className="mt-1 text-xs text-ink/40">Opcional</p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {/* Solo pista */}
                  <button
                    onClick={() => setSelectedCoach('')}
                    className={`flex flex-col items-center gap-2 rounded-2xl border-2 py-4 transition-all duration-200 hover:-translate-y-0.5 ${
                      selectedCoach === '' ? 'border-accent bg-accent/5' : 'border-ink/10 hover:border-ink/25'
                    }`}
                  >
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink/10 bg-ink/5">
                      <UserX size={22} className="text-ink/40" />
                      {selectedCoach === '' && (
                        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-ink">
                          <Check size={11} />
                        </span>
                      )}
                    </span>
                    <p className="text-xs font-bold text-ink">Solo pista</p>
                  </button>

                  {/* Coach circles */}
                  {coaches.map((c) => {
                    const active = selectedCoach === c.id
                    return (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCoach(c.id)}
                        className={`flex flex-col items-center gap-2 rounded-2xl border-2 py-4 transition-all duration-200 hover:-translate-y-0.5 ${
                          active ? 'border-accent bg-accent/5' : 'border-ink/10 hover:border-ink/25'
                        }`}
                      >
                        <span className="relative h-16 w-16 shrink-0">
                          <CoachPhoto coach={c} rounded="rounded-full" className="h-16 w-16" />
                          {active && (
                            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-ink">
                              <Check size={11} />
                            </span>
                          )}
                        </span>
                        <div className="text-center">
                          <p className="text-xs font-bold leading-tight text-ink">{c.name.split(' ')[0]}</p>
                          <p className="text-[10px] font-semibold text-accent">{c.level}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </Reveal>

            {/* ── C: SUMMARY ── */}
            <Reveal delay={100}>
              <aside className="bubble overflow-hidden lg:sticky lg:top-28">
                {coachObj ? (
                  <div className="relative aspect-[4/3] w-full">
                    <CoachPhoto
                      coach={coachObj}
                      rounded="rounded-none"
                      className="absolute inset-0 h-full w-full"
                      imgClassName="object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                    <div className="absolute bottom-3 left-4">
                      <p className="text-[10px] font-medium text-accent">Tu entrenador</p>
                      <p className="text-base font-bold text-white">{coachObj.name}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-20 items-center gap-3 bg-ink px-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/50">
                      <UserX size={18} />
                    </span>
                    <div>
                      <p className="text-[10px] font-medium text-white/50">Modalidad</p>
                      <p className="text-sm font-bold text-white">Solo pista</p>
                    </div>
                  </div>
                )}

                <div className="p-5">
                  <h3 className="font-extrabold text-ink">Resumen</h3>
                  <dl className="mt-4 space-y-3 text-sm">
                    <Row
                      icon={CalendarDays}
                      label="Fecha"
                      value={
                        selectedDate
                          ? selectedDate.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })
                          : '—'
                      }
                    />
                    <Row icon={Clock} label="Hora" value={selectedTime || '—'} />
                    <Row icon={LayoutGrid} label="Pista" value={courtTypes.find((c) => c.id === selectedCourt)?.label} />
                  </dl>

                  <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-4">
                    <span className="text-sm text-ink/50">Total</span>
                    <span className="text-2xl font-extrabold text-ink">{coachObj ? '32€' : '18€'}</span>
                  </div>

                  <button
                    disabled={!canConfirm}
                    className="btn-accent mt-4 w-full disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-ink/40 disabled:shadow-none"
                  >
                    Confirmar <ArrowRight size={16} />
                  </button>
                  {!canConfirm && (
                    <p className="mt-2 text-center text-xs text-ink/40">Selecciona día y hora</p>
                  )}
                  <p className="mt-3 flex items-center justify-center gap-1 text-xs text-ink/40">
                    <ShieldCheck size={13} /> Cancelación gratuita hasta 12h antes
                  </p>
                </div>
              </aside>
            </Reveal>

          </div>
        </div>
      </section>
    </Layout>
  )
}

function Row({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="flex items-center gap-2 text-ink/50">
        <Icon size={15} /> {label}
      </dt>
      <dd className="font-semibold capitalize text-ink">{value || '—'}</dd>
    </div>
  )
}
