import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, CalendarCheck, MapPin, Navigation,
  Trophy, Users, Zap, Clock,
} from 'lucide-react'
import Layout from '../components/Layout'
import SmartImage from '../components/SmartImage'
import Reveal from '../components/Reveal'
import AcademyParticles from '../components/AcademyParticles'
import CoachPhoto from '../components/CoachPhoto'
import { coaches, images, location } from '../data'

function SectionHeading({ kicker, title, className = '' }) {
  return (
    <div className={className}>
      {kicker && (
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
          <Zap size={14} /> {kicker}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()

  return (
    <Layout>
      {/* ============ HERO ============ */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        {/* Darkened court background */}
        <div className="absolute inset-0 -z-10">
          <SmartImage
            src={images.heroCourt}
            alt="Pista de pádel Altiora"
            w={1600}
            h={900}
            dark
            fill
            rounded="rounded-none"
            label="Pista de pádel · imagen de fondo"
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-6 pt-28">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-white/80 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-accent" /> Academia de pádel premium
            </span>
            <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
              Altiora <span className="text-accent">Padel</span>
            </h1>
            {/* "Academy" is formed by a bouncing padel-ball particle animation */}
            <AcademyParticles className="-mt-1 h-[78px] w-full max-w-xl sm:h-[96px] md:h-[120px]" />
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
              Eleva tu nivel en pistas de primera con entrenadores profesionales.
              Reserva en segundos, juega cuando quieras y forma parte de la
              comunidad de pádel más exigente de la ciudad.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button onClick={() => navigate('/booking')} className="btn-accent text-base">
                Reserva tu pista <ArrowRight size={18} />
              </button>
              <a href="#about" className="btn-ghost text-base">
                Conócenos
              </a>
            </div>

            {/* Stats */}
            <div className="mt-14 grid max-w-md grid-cols-3 gap-6">
              {[
                { n: '8', l: 'Pistas premium' },
                { n: '12', l: 'Entrenadores' },
                { n: '2.4k', l: 'Jugadores' },
              ].map((s) => (
                <div key={s.l}>
                  <p className="text-3xl font-extrabold text-white">{s.n}</p>
                  <p className="text-sm text-white/50">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ ABOUT SNIPPET ============ */}
      <section id="about" className="relative px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="bubble overflow-hidden p-8 md:p-12 lg:p-16">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                  <Trophy size={14} /> Sobre nosotros
                </span>
                <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                  Más que pistas: una academia que te hace mejor jugador
                </h2>
                <p className="mt-5 text-base leading-relaxed text-ink/60">
                  En Altiora combinamos instalaciones de élite con una metodología
                  de entrenamiento personalizada. Desde tu primer golpeo hasta la
                  competición, te acompañamos en cada fase con un plan a tu medida.
                </p>
                <p className="mt-3 text-base leading-relaxed text-ink/60">
                  Tecnología de análisis de juego, vídeo, físico específico y una
                  comunidad activa: todo en un mismo lugar.
                </p>
                <a href="#coaches" className="btn-dark mt-8">
                  Leer más <ArrowRight size={18} />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <SmartImage src={images.court1} w={400} h={500} label="Pista 1" alt="Pista panorámica" className="row-span-2 h-full w-full" fill />
                <SmartImage src={images.action} w={400} h={240} label="Entreno" alt="Entrenamiento" className="w-full" />
                <SmartImage src={images.court2} w={400} h={240} label="Comunidad" alt="Comunidad Altiora" className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ QUICK BOOKING ============ */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-4xl bg-accent p-8 md:p-14">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-ink/10" />
            <div className="absolute -bottom-20 right-32 h-48 w-48 rounded-full bg-ink/5" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-ink/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                  <Clock size={14} /> Reserva rápida
                </span>
                <h2 className="mt-5 text-3xl font-black tracking-tight text-ink md:text-5xl">
                  ¿Listo para jugar hoy?
                </h2>
                <p className="mt-4 text-lg font-medium text-ink/70">
                  Comprueba la disponibilidad y reserva tu pista en menos de un
                  minuto. Sin llamadas, sin esperas.
                </p>
              </div>
              <Link
                to="/booking"
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-8 py-5 text-lg font-bold text-white transition-transform hover:scale-[1.03]"
              >
                Reservar ahora
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-ink transition-transform group-hover:rotate-45">
                  <ArrowUpRight size={20} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ COACHES ============ */}
      <section id="coaches" className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading kicker="Nuestros entrenadores" title="Aprende de los mejores" />
            <p className="max-w-sm text-white/50">
              Profesionales certificados que adaptan cada sesión a tu nivel y tus
              objetivos. Reserva directamente con tu entrenador favorito.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coaches.map((coach, i) => (
              <Reveal
                key={coach.id}
                delay={i * 80}
                as="article"
                className="bubble card-lift group flex flex-col overflow-hidden p-4"
              >
                <div className="relative">
                  <CoachPhoto coach={coach} className="aspect-[10/11]" />
                  <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">
                    {coach.level}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-2 pt-5">
                  <h3 className="text-lg font-bold text-ink">{coach.name}</h3>
                  <p className="text-sm font-medium text-ink/50">{coach.role}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/60">
                    {coach.bio}
                  </p>
                  <Link
                    to={`/booking?coach=${coach.id}`}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white transition-colors group-hover:bg-accent group-hover:text-ink"
                  >
                    Reservar con {coach.name.split(' ')[0]} <ArrowRight size={16} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LOCATION ============ */}
      <section id="location" className="px-6 pb-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading kicker="Ubicación" title="Ven a vernos" className="mb-10" />
          <div className="bubble grid gap-0 overflow-hidden lg:grid-cols-[1fr_1.3fr]">
            <div className="p-8 md:p-12">
              <h3 className="text-2xl font-extrabold text-ink">Altiora Padel Academy</h3>
              <div className="mt-6 space-y-5">
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">Dirección</p>
                    <p className="text-ink/60">{location.address}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-accent">
                    <Clock size={20} />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">Horario</p>
                    <p className="text-ink/60">Lun – Dom · 08:00 a 23:00</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-accent">
                    <Users size={20} />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">Parking & vestuarios</p>
                    <p className="text-ink/60">Aparcamiento gratuito y vestuarios premium</p>
                  </div>
                </div>
              </div>
              <a
                href={location.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent mt-8"
              >
                <Navigation size={18} /> Cómo llegar
              </a>
            </div>

            {/* Real Google Maps embed (no API key) */}
            <div className="relative min-h-[320px]">
              <iframe
                title="Mapa · Altiora Padel Academy"
                src={location.mapEmbed}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-6 rounded-4xl border border-white/10 bg-ink-800 px-8 py-16 text-center">
            <CalendarCheck className="text-accent" size={40} />
            <h2 className="max-w-2xl text-3xl font-extrabold text-white md:text-4xl">
              Tu próxima pista te está esperando
            </h2>
            <p className="max-w-md text-white/50">
              Únete a Altiora y empieza a jugar hoy mismo.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/auth" className="btn-accent">Crear cuenta gratis</Link>
              <Link to="/booking" className="btn-ghost">Ver disponibilidad</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
