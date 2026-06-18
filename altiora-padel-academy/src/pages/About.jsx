import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Trophy, HeartHandshake, Gauge, Zap,
  Target, Quote, MapPin, Star, ArrowUpRight, GraduationCap, Baby,
  ChevronDown,
} from 'lucide-react'
import Layout from '../components/Layout'
import SmartImage from '../components/SmartImage'
import Reveal from '../components/Reveal'
import CoachPhoto from '../components/CoachPhoto'
import { coaches, images } from '../data'

const lucia = coaches.find((c) => c.id === 'lucia-fernandez')

const programs = [
  { icon: GraduationCap, title: 'Iniciación', desc: 'Aprende la técnica base, reglas y posición desde cero, sin presión.', price: 'desde 12€' },
  { icon: Gauge, title: 'Perfeccionamiento', desc: 'Pule tu golpeo, mejora la pared y gana consistencia en partido.', price: 'desde 18€' },
  { icon: Trophy, title: 'Competición', desc: 'Plan intensivo con vídeo, físico y táctica para jugar torneos.', price: 'desde 25€' },
  { icon: Baby, title: 'Pádel Kids', desc: 'Diversión y coordinación para los más pequeños (6-14 años).', price: 'desde 10€' },
]

const galleryFacilities = [
  { label: 'Pistas indoor climatizadas', span: 'sm:col-span-2 sm:row-span-2', w: 800, h: 800, img: images.court2 },
  { label: 'Cristal panorámico', span: '', w: 400, h: 400, img: images.courtRooftop },
  { label: 'Vestuarios premium', span: '', w: 400, h: 400, img: images.sport1 },
  { label: 'Cafetería & lounge', span: '', w: 400, h: 400, img: images.sport2 },
  { label: 'Pro shop', span: '', w: 400, h: 400, img: images.court4 },
]

const testimonials = [
  { name: 'Carlos R.', role: 'Jugador amateur', stars: 5, avatar: 'https://i.pravatar.cc/120?img=12', text: 'En 3 meses pasé de no saber sacar a jugar partidos cerrados. El equipo es brutal.' },
  { name: 'Marta L.', role: 'Categoría 3', stars: 5, avatar: 'https://i.pravatar.cc/120?img=45', text: 'Las pistas indoor son espectaculares y reservar desde la app es facilísimo.' },
  { name: 'Javier P.', role: 'Competición', stars: 5, avatar: 'https://i.pravatar.cc/120?img=33', text: 'El análisis de vídeo me cambió el juego. Por fin entiendo mis errores en pista.' },
]

const faqs = [
  { q: '¿Necesito traer mi propio material?', a: 'No hace falta. Disponemos de palas de préstamo y venta en nuestro pro shop. Solo trae ropa y calzado deportivo.' },
  { q: '¿Puedo cancelar una reserva?', a: 'Sí, la cancelación es gratuita hasta 12 horas antes de tu reserva, directamente desde tu perfil.' },
  { q: '¿Ofrecéis clases para niños?', a: 'Sí, el programa Pádel Kids está diseñado para edades de 6 a 14 años, en grupos reducidos por nivel.' },
  { q: '¿Hay bonos o tarifas mensuales?', a: 'Ofrecemos bonos de 5 y 10 sesiones, además de cuotas mensuales con acceso prioritario a reservas.' },
]

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-3xl border border-white/10 bg-ink-800">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-semibold text-white">{q}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-accent transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid px-6 transition-all duration-300 ${
          open ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'
        }`}
      >
        <p className="min-h-0 overflow-hidden text-sm leading-relaxed text-white/55">{a}</p>
      </div>
    </div>
  )
}

const values = [
  {
    icon: Trophy,
    title: 'Excelencia',
    desc: 'Metodología de competición aplicada a cada nivel. No conformarse es nuestro estándar.',
  },
  {
    icon: HeartHandshake,
    title: 'Comunidad',
    desc: 'Más que socios: una familia que comparte pista, ligas internas y after-padel.',
  },
  {
    icon: Gauge,
    title: 'Progreso medible',
    desc: 'Análisis de vídeo y datos para que veas tu evolución partido a partido.',
  },
  {
    icon: Zap,
    title: 'Pasión por el pádel',
    desc: 'Vivimos este deporte. Esa energía se contagia desde el primer golpeo.',
  },
]

const milestones = [
  { year: '2018', title: 'Nace Altiora', desc: 'Abrimos con 2 pistas y un sueño grande.' },
  { year: '2020', title: '4 pistas indoor', desc: 'Cubrimos y climatizamos para jugar todo el año.' },
  { year: '2022', title: 'Equipo de competición', desc: 'Nuestros jugadores compiten a nivel nacional.' },
  { year: '2024', title: '+2.400 jugadores', desc: 'La comunidad de pádel más activa de la ciudad.' },
]

const facilities = ['Pistas panorámicas', 'Indoor climatizado', 'Vestuarios premium', 'Cafetería & shop']

function SectionHeading({ kicker, title, sub, center }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
        <Zap size={14} /> {kicker}
      </span>
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-4 text-lg leading-relaxed text-white/55">{sub}</p>}
    </div>
  )
}

export default function About() {
  return (
    <Layout>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden px-6 pb-20 pt-36">
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-white/80 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-accent" /> Sobre nosotros
              </span>
              <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight text-white md:text-6xl">
                Elevamos tu juego,<br />
                <span className="text-accent">cada</span> día
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/65">
                Altiora Padel Academy nació para llevar el pádel a otro nivel:
                instalaciones de élite, entrenadores profesionales y una metodología
                que se adapta a ti, juegues por diversión o por competir.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link to="/booking" className="btn-accent text-base">
                  Reserva tu pista <ArrowRight size={18} />
                </Link>
                <a href="#team" className="btn-ghost text-base">
                  Conoce al equipo
                </a>
              </div>
            </Reveal>

            <Reveal delay={120} className="grid grid-cols-2 gap-4">
              <SmartImage src={images.courtRooftop} w={400} h={520} label="Pista Altiora" alt="Pista Altiora" rounded="rounded-4xl" className="row-span-2 h-full w-full animate-float" fill />
              <SmartImage src={images.action} w={400} h={250} label="Entrenamiento" alt="Entrenamiento" rounded="rounded-4xl" className="w-full" />
              <SmartImage src={images.court3} w={400} h={250} label="Comunidad" alt="Comunidad" rounded="rounded-4xl" className="w-full" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ STATS BAND ============ */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="grid grid-cols-2 gap-4 rounded-4xl border border-white/10 bg-ink-800 p-8 md:grid-cols-4 md:p-12">
            {[
              { n: '6', l: 'Años de historia' },
              { n: '8', l: 'Pistas premium' },
              { n: '12', l: 'Entrenadores pro' },
              { n: '2.4k', l: 'Jugadores activos' },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <p className="text-4xl font-black text-accent md:text-5xl">{s.n}</p>
                <p className="mt-1 text-sm text-white/50">{s.l}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ============ MISSION (bubble) ============ */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="bubble overflow-hidden p-8 md:p-14">
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
              <SmartImage src={images.court3} w={560} h={460} label="Nuestra misión" alt="Instalaciones Altiora" rounded="rounded-4xl" className="w-full" />
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                  <Target size={14} /> Nuestra misión
                </span>
                <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                  Hacer que cada jugador sea mejor que ayer
                </h2>
                <p className="mt-5 text-base leading-relaxed text-ink/60">
                  Creemos que el pádel es para todos. Por eso combinamos tecnología
                  de análisis, planes personalizados y un ambiente cercano donde
                  progresar es tan divertido como competir.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {facilities.map((f) => (
                    <span
                      key={f}
                      className="rounded-full bg-ink/5 px-4 py-2 text-sm font-medium text-ink/70"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ VALUES ============ */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              center
              kicker="Lo que nos mueve"
              title="Nuestros valores"
              sub="Cuatro principios que guían cada clase, cada reserva y cada torneo."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80} className="bubble card-lift p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-ink">
                  <v.icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{v.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TIMELINE ============ */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading kicker="Nuestra historia" title="De 2 pistas a una comunidad" />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 90} className="relative rounded-4xl border border-white/10 bg-ink-800 p-7">
                <span className="text-3xl font-black text-accent">{m.year}</span>
                <span className="mt-4 block h-px w-full bg-white/10" />
                <h3 className="mt-4 font-bold text-white">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{m.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QUOTE ============ */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl">
          <Reveal className="relative overflow-hidden rounded-4xl bg-accent p-10 md:p-16">
            <Quote className="absolute right-8 top-8 text-ink/10" size={120} />
            <div className="relative">
              <p className="text-2xl font-bold leading-snug text-ink md:text-3xl">
                "No vendemos pistas, construimos jugadores. Cada persona que cruza
                nuestra puerta sale con algo nuevo: una técnica, un amigo o una
                victoria."
              </p>
              <div className="mt-8 flex items-center gap-4">
                <CoachPhoto coach={lucia} rounded="rounded-full" className="h-14 w-14 shrink-0" />
                <div>
                  <p className="font-bold text-ink">Lucía Fernández</p>
                  <p className="text-sm text-ink/60">Head Coach &amp; Co-fundadora</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ TEAM PREVIEW ============ */}
      <section id="team" className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading kicker="El equipo" title="Entrenadores que marcan la diferencia" />
            <Link to="/booking" className="btn-ghost shrink-0">
              Reservar clase <ArrowRight size={18} />
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coaches.map((coach, i) => (
              <Reveal
                key={coach.id}
                delay={i * 80}
                as="article"
                className="bubble card-lift group overflow-hidden p-4"
              >
                <div className="relative">
                  <CoachPhoto coach={coach} className="aspect-[10/11]" />
                  <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">
                    {coach.level}
                  </span>
                </div>
                <div className="px-2 pt-5">
                  <h3 className="text-lg font-bold text-ink">{coach.name}</h3>
                  <p className="text-sm font-medium text-ink/50">{coach.role}</p>
                  <Link
                    to={`/booking?coach=${coach.id}`}
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-accent group-hover:text-ink"
                  >
                    Reservar <ArrowRight size={16} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROGRAMS ============ */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              center
              kicker="Programas"
              title="Clases para cada nivel"
              sub="Elige el camino que mejor encaja contigo, desde tu primer golpeo hasta la competición."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p, i) => (
              <Reveal key={p.title} delay={i * 80} className="bubble card-lift flex flex-col p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-accent">
                  <p.icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{p.desc}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm font-bold text-ink">{p.price}</span>
                  <Link
                    to="/booking"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-accent hover:text-ink"
                  >
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FACILITIES GALLERY ============ */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading kicker="Instalaciones" title="Un club hecho para jugar" />
          </Reveal>
          <Reveal className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {galleryFacilities.map((f) => (
              <div
                key={f.label}
                className={`group relative overflow-hidden rounded-3xl ${f.span} ${
                  f.span ? 'aspect-square sm:aspect-auto' : 'aspect-square'
                }`}
              >
                <SmartImage
                  src={f.img}
                  w={f.w}
                  h={f.h}
                  label={f.label}
                  alt={f.label}
                  rounded="rounded-none"
                  className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                  fill
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <span className="pointer-events-none absolute bottom-4 left-4 right-4 text-sm font-bold text-white">
                  {f.label}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              center
              kicker="Testimonios"
              title="Lo que dicen nuestros jugadores"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 90} className="bubble flex flex-col p-7">
                <div className="flex gap-1 text-accent-dark">
                  {Array.from({ length: t.stars }).map((_, s) => (
                    <Star key={s} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-base leading-relaxed text-ink/70">"{t.text}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <SmartImage src={t.avatar} w={80} h={80} label={t.name[0]} alt={t.name} rounded="rounded-full" className="h-11 w-11" fill />
                  <div>
                    <p className="text-sm font-bold text-ink">{t.name}</p>
                    <p className="text-xs text-ink/50">{t.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading center kicker="FAQ" title="Preguntas frecuentes" />
          </Reveal>
          <div className="mt-12 space-y-4">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 70}>
                <FaqItem q={f.q} a={f.a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col items-center gap-6 rounded-4xl border border-white/10 bg-gradient-to-b from-ink-800 to-ink px-8 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-ink">
              <Star size={26} />
            </span>
            <h2 className="max-w-2xl text-3xl font-extrabold text-white md:text-4xl">
              Únete a la academia que vive el pádel
            </h2>
            <p className="max-w-md text-white/55">
              Reserva tu primera pista hoy y descubre por qué somos diferentes.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/auth" className="btn-accent">Crear cuenta gratis</Link>
              <Link
                to="/booking"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-ink transition-transform hover:scale-[1.03]"
              >
                Reservar pista
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-ink transition-transform group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
