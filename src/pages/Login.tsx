import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CalendarDays, Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [email,        setEmail]       = useState('');
  const [password,     setPassword]    = useState('');
  const [showPwd,      setShowPwd]     = useState(false);
  const [error,        setError]       = useState('');
  const [loading,      setLoading]     = useState(false);
  const { login } = useAuth();
  const navigate  = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) return setError('Veuillez remplir tous les champs.');
    if (password.length < 6)  return setError('Le mot de passe doit contenir au moins 6 caractères.');
    setLoading(true);
    const ok = await login(email, password);
    setLoading(false);
    ok ? navigate('/dashboard') : setError('Email ou mot de passe incorrect.');
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">

      {/* ── LEFT – Visual panel ── */}
      <div className="hidden md:flex relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&q=80&auto=format&fit=crop"
          alt="" className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-dark" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl glass flex items-center justify-center border border-white/30">
              <CalendarDays size={19} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg text-white">
              Event<span className="text-primary-300">Manager</span>
            </span>
          </Link>

          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 w-fit">
              <span className="text-2xs text-primary-200 font-bold uppercase tracking-widest">Espace organisateur</span>
            </div>
            <h2 className="font-display font-black text-4xl text-white leading-tight max-w-sm">
              Gérez vos événements en toute simplicité
            </h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Accédez à votre tableau de bord pour créer, suivre et analyser tous vos événements en temps réel.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-8 mt-2">
              {[['150+','Événements actifs'],['12K+','Participants'],['98%','Satisfaction']].map(([v,l]) => (
                <div key={l}>
                  <p className="font-display font-black text-2xl text-white">{v}</p>
                  <p className="text-2xs text-primary-300 mt-0.5">{l}</p>
                </div>
              ))}
            </div>

            {/* Testimonial card */}
            <div className="glass-dark rounded-3xl p-5 mt-2">
              <p className="text-white/75 text-xs leading-relaxed italic mb-3">
                "EventManager a révolutionné ma façon d'organiser des conférences. Je gagne 10h par événement !"
              </p>
              <div className="flex items-center gap-2.5">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aminata" className="w-8 h-8 rounded-lg bg-white/10" alt="" />
                <div>
                  <p className="text-white text-xs font-semibold">Aminata Diallo</p>
                  <p className="text-white/40 text-2xs">Organisatrice, Tech Summit Dakar</p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-white/20 text-xs">© 2025 EventManager</p>
        </div>
      </div>

      {/* ── RIGHT – Form ── */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-10 bg-[#f8f7ff] overflow-y-auto">
        {/* Mobile logo */}
        <Link to="/" className="md:hidden flex items-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center">
            <CalendarDays size={19} className="text-white" />
          </div>
          <span className="font-display font-bold text-lg text-gray-900">Event<span className="text-primary-500">Manager</span></span>
        </Link>

        <div className="w-full max-w-[360px]">
          <div className="mb-8">
            <h1 className="font-display font-black text-3xl text-gray-900 mb-2">Bon retour 👋</h1>
            <p className="text-sm text-gray-500">Connectez-vous à votre espace organisateur</p>
          </div>

          {error && (
            <div className="flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-600 rounded-2xl px-4 py-3 mb-5 text-sm font-medium">
              <AlertCircle size={16} className="flex-shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input type="email" placeholder="vous@exemple.com" value={email}
                  onChange={e => setEmail(e.target.value)} autoComplete="email"
                  className="input-with-icon shadow-soft" />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Mot de passe</label>
                <Link to="/reset-password" className="text-xs text-primary-600 font-semibold hover:underline">Oublié ?</Link>
              </div>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input type={showPwd ? 'text' : 'password'} placeholder="••••••••" value={password}
                  onChange={e => setPassword(e.target.value)} autoComplete="current-password"
                  className="input-with-icon !pr-11 shadow-soft" />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors">
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary-lg w-full mt-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-glow-sm">
              {loading
                ? <><Loader2 size={17} className="animate-spin" /> Connexion…</>
                : <>Se connecter <ArrowRight size={17} /></>}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Pas encore de compte ?{' '}
            <Link to="/register" className="text-primary-600 font-bold hover:underline">Créer un compte</Link>
          </p>

          {/* Demo hint */}
          <div className="mt-6 bg-primary-50 border border-primary-100 rounded-2xl p-4 text-center">
            <p className="text-xs text-primary-700 font-semibold">
              💡 Démo : tout email + mot de passe ≥ 6 caractères
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
