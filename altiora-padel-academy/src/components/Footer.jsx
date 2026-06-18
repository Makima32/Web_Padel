import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react'
import Logo from './Logo'

const columns = [
  {
    title: 'Academia',
    links: ['Sobre nosotros', 'Nuestros entrenadores', 'Clases', 'Precios'],
  },
  {
    title: 'Reservas',
    links: ['Reservar pista', 'Clases particulares', 'Torneos', 'Bonos'],
  },
  {
    title: 'Legal',
    links: ['Aviso legal', 'Privacidad', 'Cookies', 'Términos'],
  },
]

const socials = [Instagram, Facebook, Twitter, Youtube]

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo className="h-16" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Altiora Padel Academy. Eleva tu juego en las mejores pistas, con
              entrenadores profesionales y una comunidad que vive el pádel.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-accent hover:text-accent"
                  aria-label="Red social"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/50 transition-colors hover:text-accent"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/5 pt-8 text-sm text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Altiora Padel Academy. Todos los derechos reservados.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span className="flex items-center gap-2"><MapPin size={14} /> C. Paraná 5, Las Palmas de GC</span>
            <span className="flex items-center gap-2"><Phone size={14} /> +34 910 000 000</span>
            <span className="flex items-center gap-2"><Mail size={14} /> hola@altiorapadel.com</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
