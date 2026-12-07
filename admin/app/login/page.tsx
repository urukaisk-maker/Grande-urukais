'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { AlertCircle, Eye, EyeOff, Loader2, Lock, Mail, Zap } from 'lucide-react';
import { api } from '@/lib/api';
import type { AuthResponse } from '@/lib/types';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await api.post<AuthResponse>('/auth/login', {
        email: email.trim().toLowerCase(),
        password,
      });
      const { accessToken, refreshToken, user } = response.data;

      if (user.role !== 'ADMIN') {
        setError('Esta cuenta no tiene permisos de administrador.');
        setLoading(false);
        return;
      }

      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('user', JSON.stringify(user));

      toast.success(`Bienvenido, ${user.firstName}!`);
      router.push('/dashboard');
    } catch (err: any) {
      // Distinguish "API unreachable" (backend down / wrong URL / CORS)
      // from a plain wrong-password 401 so the fix is obvious.
      if (!err.response) {
        setError(
          'No se puede conectar con la API. Comprueba que el backend está en marcha ' +
            '(en tu despliegue local: http://localhost:3000/api/v1/health) y de que abres el panel desde http://localhost:3001.',
        );
      } else if (err.response.status === 401) {
        setError('Email o contraseña incorrectos. En producción la contraseña del admin es SEED_ADMIN_PASSWORD de tu .env.production.');
      } else {
        setError(err.response?.data?.message || 'Error al iniciar sesión. Inténtalo de nuevo.');
      }
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 flex items-center justify-center px-4 py-10">
      {/* Futuristic city backdrop */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-futuristic.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/50 to-slate-950/90" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-violet-600/25 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="rounded-3xl border border-cyan-300/20 bg-slate-900/70 p-8 shadow-[0_0_60px_rgba(34,211,238,0.15)] backdrop-blur-xl">
          {/* Brand */}
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="mb-4 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-600 p-3 shadow-lg shadow-violet-600/40">
              <Zap className="h-7 w-7 text-white" fill="currentColor" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Urukais{' '}
              <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
                Klick
              </span>
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">Panel de Administración</p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm leading-relaxed text-rose-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
                Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-500" />
                <input
                  id="email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/70 py-3 pl-11 pr-4 text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40"
                  placeholder="admin@urukaisklick.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-300">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-500" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/70 py-3 pl-11 pr-11 text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-cyan-300"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 py-3 font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:shadow-cyan-400/40 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Iniciando sesión...
                </>
              ) : (
                'Iniciar sesión'
              )}
            </button>
          </form>
        </div>

        <p className="mt-5 text-center text-xs tracking-wide text-slate-500">
          URUKAIS KLICK · ACCESO RESTRINGIDO
        </p>
      </div>
    </div>
  );
}
