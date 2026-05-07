'use client';
import React, { useState } from 'react';
import { ChevronDown, Zap, TrendingUp, Users } from 'lucide-react';
export default function Home() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setEmail('');
      setLoading(false);
      setTimeout(() => setSubmitted(false), 3000);
    }, 1000);
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <nav className="relative z-10 flex justify-between items-center px-6 md:px-12 py-6">
        <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">NutriSport</div>
        <a href="https://github.com/evasionvilanova-cell/nutrition-app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
</svg>
          <span className="hidden sm:inline">GitHub</span>
        </a>
      </nav>
      <section className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">Nutrición <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Inteligente</span> para Deportistas</h1>
            <p className="text-xl text-slate-300">Conecta con Strava. Calcula automáticamente tus macros. Sin nutricionista. Desde €4.99/mes.</p>
            <div className="space-y-3 py-8">
              <div className="flex gap-3"><span className="text-red-400">✗</span><p className="text-slate-300">Pagas €20-50/mes por nutricionista</p></div>
              <div className="flex gap-3"><span className="text-red-400">✗</span><p className="text-slate-300">Cambios manuales cada semana</p></div>
              <div className="flex gap-3"><span className="text-red-400">✗</span><p className="text-slate-300">Tu plan no se ajusta a entrenamientos</p></div>
            </div>
            <div className="space-y-2 py-6 border-t border-slate-800">
              <div className="flex gap-3"><span className="text-green-400">✓</span><p className="text-slate-200">Integración automática Strava</p></div>
              <div className="flex gap-3"><span className="text-green-400">✓</span><p className="text-slate-200">TDEE y macros recalculados diariamente</p></div>
              <div className="flex gap-3"><span className="text-green-400">✓</span><p className="text-slate-200">Sin necesidad de nutricionista</p></div>
            </div>
            <button onClick={() => document.getElementById('signup')?.scrollIntoView({ behavior: 'smooth' })} className="mt-8 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-lg font-semibold text-lg transition-all transform hover:scale-105">Únete a la Beta</button>
          </div>
          <div className="relative hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl opacity-20 blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-2xl">
              <div className="space-y-4">
                <div className="h-3 bg-slate-700 rounded w-24"></div>
                <div className="h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded w-full opacity-20"></div>
                <div className="space-y-2 py-4">
                  <div className="h-2 bg-slate-700 rounded w-full"></div>
                  <div className="h-2 bg-slate-700 rounded w-5/6"></div>
                  <div className="h-2 bg-slate-700 rounded w-4/5"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-16 animate-bounce">
          <ChevronDown className="text-cyan-400" size={28} />
        </div>
      </section>
      <section className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">¿Por qué NutriSport?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-cyan-500 transition-all">
            <Zap size={32} className="text-cyan-400 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Automático</h3>
            <p className="text-slate-400">Se conecta con Strava. Tus macros se recalculan automáticamente cada día.</p>
          </div>
          <div className="p-8 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-cyan-500 transition-all">
            <TrendingUp size={32} className="text-cyan-400 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Inteligente</h3>
            <p className="text-slate-400">Algoritmo profesional basado en ciencia: Mifflin-St Jeor, METs específicos por deporte.</p>
          </div>
          <div className="p-8 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-cyan-500 transition-all">
            <Users size={32} className="text-cyan-400 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Asequible</h3>
            <p className="text-slate-400">€4.99/mes. 70% más barato que la competencia.</p>
          </div>
        </div>
      </section>
      <section className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Planes Simples</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-xl bg-slate-800/50 border border-slate-700">
            <h3 className="text-2xl font-bold mb-2">Free</h3>
            <p className="text-slate-400 mb-6">Para empezar</p>
            <div className="text-3xl font-bold mb-8">€0</div>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>✓ Strava básico</li>
              <li>✓ Plan genérico</li>
            </ul>
          </div>
          <div className="p-8 rounded-xl bg-gradient-to-br from-blue-900 to-slate-800 border-2 border-cyan-500 relative">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-cyan-500 text-slate-900 px-4 py-1 rounded-full font-semibold text-sm">POPULAR</div>
            <h3 className="text-2xl font-bold mb-2">Basic</h3>
            <p className="text-slate-300 mb-6">Para deportistas</p>
            <div className="text-3xl font-bold mb-8">€4.99</div>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>✓ Strava + TrainingPeaks</li>
              <li>✓ TDEE automático</li>
              <li>✓ Macros inteligentes</li>
            </ul>
          </div>
          <div className="p-8 rounded-xl bg-slate-800/50 border border-slate-700">
            <h3 className="text-2xl font-bold mb-2">Pro</h3>
            <p className="text-slate-400 mb-6">Profesionales</p>
            <div className="text-3xl font-bold mb-8">€9.99</div>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>✓ Todo de Basic</li>
              <li>✓ Chat nutricionista</li>
              <li>✓ Análisis IA</li>
            </ul>
          </div>
        </div>
      </section>
      <section id="signup" className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-20">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-12 rounded-2xl border border-slate-700">
          <h2 className="text-3xl font-bold mb-4 text-center">Únete a la Beta</h2>
          <p className="text-center text-slate-400 mb-8">Sé de los primeros. Acceso gratis + feedback directo.</p>
          {submitted ? (
            <div className="p-6 bg-green-500/20 border border-green-500 rounded-lg text-center">
              <p className="text-green-400 font-semibold">¡Gracias! Te hemos añadido a la beta. 🎉</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="email" placeholder="tu.email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-6 py-3 rounded-lg bg-slate-700 border border-slate-600 focus:border-cyan-500 focus:outline-none text-white placeholder-slate-400" />
              <button type="submit" disabled={loading} className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-lg font-semibold">
                {loading ? 'Registrando...' : 'Regístrate Ahora'}
              </button>
            </form>
          )}
        </div>
      </section>
      <footer className="relative z-10 border-t border-slate-800 mt-20">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 text-center text-slate-500 text-sm">
          <p>© 2026 NutriSport. Made for athletes.</p>
        </div>
      </footer>
    </div>
  );
}