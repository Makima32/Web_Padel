import { Link } from 'react-router-dom'
import {
  Mail, Phone, MapPin, Pencil, Trophy, Target, CreditCard, Plus,
  CalendarDays, Clock, X, Star, Settings, LogOut, ChevronRight, Check,
} from 'lucide-react'
import Layout from '../components/Layout'
import SmartImage from '../components/SmartImage'
import { upcomingBookings, pastBookings, paymentMethods } from '../data'

function BubbleCard({ title, icon: Icon, action, children, className = '' }) {
  return (
    <section className={`bubble p-6 md:p-7 ${className}`}>
      <div className="mb-5 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-base font-bold text-ink">
          {Icon && <Icon size={18} className="text-ink/40" />} {title}
        </h3>
        {action}
      </div>
      {children}
    </section>
  )
}

const PLAYER_LEVEL = 4 // de 1 a 6

export default function Profile() {
  return (
    <Layout showFooter={false}>
      <section className="px-6 pb-24 pt-32">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                Mi Perfil
              </h1>
              <p className="mt-2 text-white/50">
                Gestiona tu cuenta, tus datos de jugador y tus reservas.
              </p>
            </div>
            <div className="flex gap-3">
              <button className="btn-ghost py-2.5 text-sm">
                <Settings size={16} /> Ajustes
              </button>
              <button className="btn-ghost py-2.5 text-sm hover:border-red-400 hover:text-red-400">
                <LogOut size={16} /> Salir
              </button>
            </div>
          </div>

          {/* Dashboard grid */}
          <div className="grid gap-5 lg:grid-cols-3">
            {/* PERSONAL INFO */}
            <BubbleCard
              title="Información personal"
              action={
                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-ink/5 text-ink/50 transition hover:bg-accent hover:text-ink">
                  <Pencil size={15} />
                </button>
              }
            >
              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <SmartImage src="https://i.pravatar.cc/200?img=68" w={120} h={120} label="Foto" alt="Omar Torres" rounded="rounded-full" className="h-28 w-28" fill />
                  <span className="absolute bottom-1 right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-accent text-ink">
                    <Pencil size={12} />
                  </span>
                </div>
                <h4 className="mt-4 text-lg font-bold text-ink">Omar Torres</h4>
                <p className="text-sm text-ink/50">Miembro desde 2024</p>
              </div>
              <dl className="mt-6 space-y-3 text-sm">
                <InfoRow icon={Mail} value="omartorresyuste@gmail.com" />
                <InfoRow icon={Phone} value="+34 600 123 456" />
                <InfoRow icon={MapPin} value="Madrid, España" />
              </dl>
            </BubbleCard>

            {/* PLAYER INFO */}
            <BubbleCard
              title="Perfil de jugador"
              icon={Trophy}
              action={
                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-ink/5 text-ink/50 transition hover:bg-accent hover:text-ink">
                  <Pencil size={15} />
                </button>
              }
            >
              {/* Level */}
              <div className="rounded-2xl bg-ink p-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/60">Nivel de juego</span>
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">
                    Categoría {PLAYER_LEVEL}
                  </span>
                </div>
                <div className="mt-4 flex gap-1.5">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-2 flex-1 rounded-full ${
                        i < PLAYER_LEVEL ? 'bg-accent' : 'bg-white/15'
                      }`}
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[11px] text-white/40">
                  <span>Iniciación</span>
                  <span>Pro</span>
                </div>
              </div>

              {/* Position */}
              <div className="mt-5">
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink/70">
                  <Target size={15} className="text-ink/40" /> Posición preferida
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-center gap-2 rounded-2xl border border-accent bg-accent/10 py-3 text-sm font-bold text-ink">
                    <Check size={16} /> Drive
                  </div>
                  <div className="flex items-center justify-center gap-2 rounded-2xl border border-ink/10 py-3 text-sm font-semibold text-ink/40">
                    Revés
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[
                  { n: '47', l: 'Partidos' },
                  { n: '28', l: 'Victorias' },
                  { n: '4.8', l: 'Rating' },
                ].map((s) => (
                  <div key={s.l} className="rounded-2xl bg-ink/5 py-3">
                    <p className="text-xl font-extrabold text-ink">{s.n}</p>
                    <p className="text-[11px] text-ink/50">{s.l}</p>
                  </div>
                ))}
              </div>
            </BubbleCard>

            {/* PAYMENTS */}
            <BubbleCard
              title="Métodos de pago"
              icon={CreditCard}
              action={
                <button className="flex items-center gap-1 rounded-full bg-ink/5 px-3 py-1.5 text-xs font-semibold text-ink/60 transition hover:bg-accent hover:text-ink">
                  <Plus size={14} /> Añadir
                </button>
              }
            >
              <div className="space-y-3">
                {paymentMethods.map((pm) => (
                  <div
                    key={pm.id}
                    className="flex items-center gap-3 rounded-2xl border border-ink/10 p-4"
                  >
                    <span className="flex h-10 w-14 items-center justify-center rounded-lg bg-ink text-xs font-bold text-white">
                      {pm.brand === 'Visa' ? 'VISA' : 'MC'}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-ink">
                        •••• {pm.last4}
                      </p>
                      <p className="text-xs text-ink/40">Caduca {pm.exp}</p>
                    </div>
                    {pm.primary && (
                      <span className="rounded-full bg-accent/20 px-2.5 py-1 text-[11px] font-bold text-ink/70">
                        Principal
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-ink/20 py-3 text-sm font-semibold text-ink/50 transition hover:border-accent hover:text-ink">
                <Plus size={16} /> Añadir nuevo método
              </button>
            </BubbleCard>

            {/* UPCOMING BOOKINGS (wide) */}
            <BubbleCard
              title="Próximas reservas"
              icon={CalendarDays}
              className="lg:col-span-2"
              action={
                <Link to="/booking" className="btn-accent py-2 text-xs">
                  <Plus size={14} /> Nueva reserva
                </Link>
              }
            >
              {upcomingBookings.length === 0 ? (
                <EmptyState />
              ) : (
                <div className="space-y-3">
                  {upcomingBookings.map((b) => (
                    <div
                      key={b.id}
                      className="flex flex-col gap-4 rounded-2xl border border-ink/10 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl bg-accent text-ink">
                        <span className="text-[10px] font-bold uppercase">
                          {b.date.split(' ')[0]}
                        </span>
                        <span className="text-lg font-extrabold leading-none">
                          {b.date.split(' ')[1]}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-ink">{b.court}</p>
                        <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink/50">
                          <span className="flex items-center gap-1">
                            <Clock size={14} /> {b.time}
                          </span>
                          {b.coach && (
                            <span className="flex items-center gap-1">
                              <Star size={14} className="text-accent-dark" /> {b.coach}
                            </span>
                          )}
                        </p>
                      </div>
                      <button className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-sm font-semibold text-ink/60 transition hover:border-red-400 hover:bg-red-50 hover:text-red-500">
                        <X size={15} /> Cancelar
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </BubbleCard>

            {/* PAST BOOKINGS */}
            <BubbleCard title="Historial" icon={Clock}>
              <ul className="divide-y divide-ink/5">
                {pastBookings.map((b) => (
                  <li key={b.id} className="flex items-center gap-3 py-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/5 text-ink/40">
                      <Check size={15} />
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-ink">{b.court}</p>
                      <p className="text-xs text-ink/40">
                        {b.date} · {b.time}
                      </p>
                    </div>
                    <ChevronRight size={16} className="text-ink/30" />
                  </li>
                ))}
              </ul>
              <button className="mt-3 w-full rounded-2xl bg-ink/5 py-3 text-sm font-semibold text-ink/60 transition hover:bg-ink/10">
                Ver historial completo
              </button>
            </BubbleCard>
          </div>
        </div>
      </section>
    </Layout>
  )
}

function InfoRow({ icon: Icon, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-ink/[0.03] px-3 py-2.5">
      <Icon size={15} className="text-ink/40" />
      <span className="truncate text-ink/70">{value}</span>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-3 py-8 text-center">
      <CalendarDays size={32} className="text-ink/20" />
      <p className="text-sm text-ink/50">No tienes reservas próximas</p>
      <Link to="/booking" className="btn-accent py-2 text-sm">
        Reservar pista
      </Link>
    </div>
  )
}
