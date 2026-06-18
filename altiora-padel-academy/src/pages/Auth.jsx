import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Check } from 'lucide-react'
import Logo from '../components/Logo'
import { GoogleIcon, AppleIcon } from '../components/BrandIcons'

function Field({ icon: Icon, ...props }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink/70">
        {props['data-label']}
      </span>
      <div className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-ink/[0.03] px-4 transition focus-within:border-accent focus-within:bg-white">
        <Icon size={18} className="text-ink/40" />
        <input
          {...props}
          className="w-full bg-transparent py-3.5 text-ink placeholder-ink/30 outline-none"
        />
        {props['data-suffix']}
      </div>
    </label>
  )
}

export default function Auth() {
  const [mode, setMode] = useState('register') // 'register' | 'login'
  const [showPw, setShowPw] = useState(false)
  const isRegister = mode === 'register'

  return (
    <div className="relative min-h-screen overflow-hidden bg-ink">
      {/* Ambient accent glows */}
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />

      <div className="relative flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Logo above the bubble */}
          <div className="mb-8 flex justify-center">
            <Logo className="h-20" />
          </div>

          {/* The big white bubble */}
          <div className="bubble p-8 md:p-10 animate-fade-up">
            {/* Mode toggle */}
            <div className="mb-8 flex rounded-full bg-ink/5 p-1">
              {[
                { id: 'register', label: 'Crear cuenta' },
                { id: 'login', label: 'Iniciar sesión' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setMode(t.id)}
                  className={`flex-1 rounded-full py-2.5 text-sm font-semibold transition ${
                    mode === t.id
                      ? 'bg-accent text-ink shadow'
                      : 'text-ink/50 hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-ink">
              {isRegister ? 'Bienvenido a Altiora' : 'Hola de nuevo'}
            </h1>
            <p className="mt-1 text-sm text-ink/50">
              {isRegister
                ? 'Crea tu cuenta y reserva tu primera pista.'
                : 'Inicia sesión para gestionar tus reservas.'}
            </p>

            <form className="mt-7 space-y-4" onSubmit={(e) => e.preventDefault()}>
              {isRegister && (
                <Field
                  icon={User}
                  data-label="Nombre completo"
                  type="text"
                  placeholder="Omar Torres"
                  autoComplete="name"
                />
              )}
              <Field
                icon={Mail}
                data-label="Email"
                type="email"
                placeholder="tu@email.com"
                autoComplete="email"
              />
              <Field
                icon={Lock}
                data-label="Contraseña"
                type={showPw ? 'text' : 'password'}
                placeholder="••••••••"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                data-suffix={
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    className="text-ink/40 hover:text-ink"
                    aria-label="Mostrar contraseña"
                  >
                    {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              {isRegister ? (
                <label className="flex items-start gap-3 pt-1 text-sm text-ink/60">
                  <input type="checkbox" className="peer sr-only" />
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-ink/20 peer-checked:border-accent peer-checked:bg-accent">
                    <Check size={14} className="text-ink opacity-0 peer-checked:opacity-100" />
                  </span>
                  Acepto los términos y la política de privacidad.
                </label>
              ) : (
                <div className="flex justify-end">
                  <a href="#" className="text-sm font-medium text-ink/60 hover:text-ink">
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
              )}

              <button type="submit" className="btn-accent w-full text-base">
                {isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
                <ArrowRight size={18} />
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-4">
              <span className="h-px flex-1 bg-ink/10" />
              <span className="text-xs font-medium uppercase text-ink/30">o continúa con</span>
              <span className="h-px flex-1 bg-ink/10" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 rounded-2xl border border-ink/10 py-3 text-sm font-semibold text-ink/70 transition hover:border-ink/30">
                <GoogleIcon size={18} /> Google
              </button>
              <button className="flex items-center justify-center gap-2 rounded-2xl border border-ink/10 py-3 text-sm font-semibold text-ink/70 transition hover:border-ink/30">
                <AppleIcon size={18} className="text-ink" /> Apple
              </button>
            </div>

            {/* Toggle text */}
            <p className="mt-7 text-center text-sm text-ink/50">
              {isRegister ? '¿Ya tienes cuenta?' : '¿Aún no tienes cuenta?'}{' '}
              <button
                onClick={() => setMode(isRegister ? 'login' : 'register')}
                className="font-bold text-ink underline-offset-2 hover:underline"
              >
                {isRegister ? 'Inicia sesión aquí' : 'Regístrate aquí'}
              </button>
            </p>
          </div>

          <Link
            to="/"
            className="mt-6 block text-center text-sm text-white/40 hover:text-accent"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
