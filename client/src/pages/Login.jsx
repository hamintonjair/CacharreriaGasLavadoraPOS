import React, { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || '/api'
const IS_DEMO = import.meta.env.VITE_DEMO_MODE === 'true'

export default function Login({ onSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.error || 'Credenciales inválidas')
      }
      // Guardar token
      localStorage.setItem('auth_token', data.token)
      localStorage.setItem('auth_user', JSON.stringify(data.user))
      onSuccess?.(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-500/80 via-indigo-500/80 to-purple-500/80">
      <div className="w-full max-w-sm bg-white/90 backdrop-blur-md border border-white/30 rounded-2xl shadow-2xl p-6">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4 shadow-lg">
            <span className="text-white text-2xl font-bold">⛽</span>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">CacharreriaGasPOS</h1>
          <p className="text-gray-600 mt-1">Inicia sesión para continuar</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-black" htmlFor="username">Usuario</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 h-12 bg-white/50 backdrop-blur-sm text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Ingresa tu usuario"
              autoComplete="username"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-black" htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 h-12 bg-white/50 backdrop-blur-sm text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">{error}</div>
          )}

          <button
            id="login-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]"
          >
            {loading ? 'Ingresando…' : 'INICIAR SESIÓN'}
          </button>
        </form>

        {IS_DEMO && (
          <div className="mt-5 pt-4 border-t border-gray-200 space-y-2">
            <p className="text-xs font-semibold text-center text-indigo-700 uppercase tracking-wide">
              Acceso Demo Interactivo
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => { setUsername('admin'); setPassword('admin123'); setError('') }}
                className="text-left p-2.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition text-xs"
              >
                <div className="font-bold text-indigo-900">Administrador</div>
                <div className="text-indigo-700 font-mono">admin / admin123</div>
              </button>
              <button
                type="button"
                onClick={() => { setUsername('vendedor'); setPassword('vendedor123'); setError('') }}
                className="text-left p-2.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 transition text-xs"
              >
                <div className="font-bold text-blue-900">Vendedor</div>
                <div className="text-blue-700 font-mono">vendedor / vendedor123</div>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
