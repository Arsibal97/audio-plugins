import React, { useMemo, useState } from 'react'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// Min 8 chars, at least one uppercase letter and one number
const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/

export default function Auth() {
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [form, setForm] = useState({ email: '', password: '' })
  const [touched, setTouched] = useState({ email: false, password: false })
  const [submitting, setSubmitting] = useState(false)

  const errors = useMemo(() => {
    const errs = {}
    if (!emailRegex.test(form.email)) {
      errs.email = 'Ingresa un email válido.'
    }
    if (!passwordRegex.test(form.password)) {
      errs.password = 'Mínimo 8 caracteres, al menos una mayúscula y un número.'
    }
    return errs
  }, [form])

  const hasErrors = Object.keys(errors).length > 0

  function onChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function onBlur(e) {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setTouched({ email: true, password: true })
    if (hasErrors) return
    setSubmitting(true)
    // Simular petición
    await new Promise((res) => setTimeout(res, 900))
    setSubmitting(false)
    alert(`${mode === 'login' ? 'Inicio de sesión' : 'Registro'} simulado para: ${form.email}`)
  }

  async function signInWithGoogle() {
    setSubmitting(true)
    await new Promise((res) => setTimeout(res, 700))
    setSubmitting(false)
    alert('Autenticación con Google simulada')
  }

  const isRegister = mode === 'register'

  return (
    <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark px-4 py-10">
      <div className="w-full max-w-md">
        <div className="relative">
          <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-tr from-primary/40 to-primary/0 blur opacity-60" aria-hidden="true" />
          <div className="relative rounded-2xl border border-gray-200/60 dark:border-gray-800/60 bg-white/70 dark:bg-white/5 shadow-xl overflow-hidden">
            {/* Header */}
            <div className="px-6 pt-6 pb-3 text-center">
              <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                {isRegister ? 'Crear cuenta' : 'Bienvenido de nuevo'}
              </h1>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {isRegister ? 'Regístrate para empezar a usar los plugins' : 'Inicia sesión para continuar'}
              </p>
            </div>

            {/* Toggle */}
            <div className="px-6 flex items-center justify-center gap-2">
              <button
                className={`text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${
                  !isRegister
                    ? 'bg-primary text-white shadow'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10'
                }`}
                onClick={() => setMode('login')}
              >
                Login
              </button>
              <button
                className={`text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${
                  isRegister
                    ? 'bg-primary text-white shadow'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10'
                }`}
                onClick={() => setMode('register')}
              >
                Registro
              </button>
            </div>

            {/* Google */}
            <div className="px-6 mt-6">
              <button
                type="button"
                onClick={signInWithGoogle}
                className="group w-full inline-flex items-center justify-center gap-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-white/5 px-4 py-2.5 text-sm font-semibold text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-5 w-5">
                  <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.957 3.043l5.657-5.657C33.64 6.053 29.084 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
                  <path fill="#FF3D00" d="M6.306 14.691l6.571 4.815C14.655 16.108 18.961 14 24 14c3.059 0 5.842 1.154 7.957 3.043l5.657-5.657C33.64 6.053 29.084 4 24 4c-7.837 0-14.511 4.447-17.694 10.691z"/>
                  <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.197-5.238C29.137 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.281-7.946l-6.54 5.036C9.325 39.556 16.133 44 24 44z"/>
                  <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-3.997 5.57l6.197 5.238C39.318 36.644 44 31.333 44 24c0-1.341-.138-2.65-.389-3.917z"/>
                </svg>
                {submitting ? 'Procesando...' : `${isRegister ? 'Registrarse' : 'Iniciar sesión'} con Google`}
              </button>
            </div>

            {/* Divider */}
            <div className="px-6 mt-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
              <span className="text-xs text-gray-500 dark:text-gray-400">o {isRegister ? 'registrarse con email' : 'continuar con email'}</span>
              <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
            </div>

            {/* Form */}
            <form onSubmit={onSubmit} className="px-6 py-6">
              <div className="space-y-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={onChange}
                    onBlur={onBlur}
                    className="mt-1 block w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white/90 dark:bg-white/10 px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                  />
                  {touched.email && errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Contraseña
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete={isRegister ? 'new-password' : 'current-password'}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={onChange}
                    onBlur={onBlur}
                    className="mt-1 block w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white/90 dark:bg-white/10 px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                  />
                  {touched.password && errors.password && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.password}</p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center rounded-lg bg-primary text-white font-semibold h-11 px-6 hover:bg-primary/90 disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                >
                  {submitting ? 'Procesando…' : isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
                </button>
              </div>

              {/* Footer */}
              <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
                {isRegister ? (
                  <span>
                    ¿Ya tienes cuenta?{' '}
                    <button
                      type="button"
                      className="text-primary hover:underline"
                      onClick={() => setMode('login')}
                    >
                      Inicia sesión
                    </button>
                  </span>
                ) : (
                  <span>
                    ¿Aún no tienes cuenta?{' '}
                    <button
                      type="button"
                      className="text-primary hover:underline"
                      onClick={() => setMode('register')}
                    >
                      Regístrate
                    </button>
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
