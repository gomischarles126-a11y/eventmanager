import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CalendarDays, Mail, Lock, Eye, EyeOff, User, AlertCircle, ArrowRight, Loader2, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const PERKS = [
  'Créez des événements illimités gratuitement',
  'Tableau de bord avec statistiques en temps réel',
  'Gestion des participants simplifiée',
  'Notifications automatiques par email',
];

const Register: React.FC = () => {
  const [name,    setName]    = useState('');
  const [email,   setEmail]   = useState('');
  const [pwd,     setPwd]     = useState('');
  const [pwdC,    setPwdC]    = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !pwd || !pwdC) return setError('Veuillez remplir tous les champs.');
    if (pwd.length < 6)  return setError('Mot de passe : 6 caractères minimum.');
    if (pwd !== pwdC)    return setError('Les mots de passe ne correspondent pas.');
    setLoading(true);
    const ok = await register(name, email, pwd);
    setLoading(false);
    ok ? navigate('/dashboard') : setError('Une erreur est survenue. Réessayez.');
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">

      {/* ── LEFT – Visual ── */}
      <div className="hidden md:flex relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1400&q=80&auto=format&fit=crop"
          alt="" className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-night-900/80 via-primary-900/70 to-accent-600/50" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl glass flex items-center justify-center border border-white/30">
              <CalendarDays size={19} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg text-white">Event<span className="text-primary-300">Manager</span></span>
          </Link>

          <div className="flex flex-col gap-6">
            <h2 className="font-display font-black text-4xl text-white leading-tight max-w-sm">
              Rejoignez des milliers d'organisateurs
            </h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Créez votre compte gratuitement et commencez à organiser vos événements dès aujourd'hui.
            </p>
            <ul className="flex flex-col gap-3 mt-2">
              {PERKS.map(p => (
                <li key={p} className="flex items-center gap-3 text-sm text-white/80">
                  <span className="w-5 h-5 rounded-full bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={11} className="text-emerald-400" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-white/20 text-xs">© 2025 EventManager • Inscription 100% gratuite</p>
        </div>
      </div>

      {/* ── RIGHT – Form ── */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-10 bg-[#f8f7ff] overflow-y-auto">
        <Link to="/" className="md:hidden flex items-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center">
            <CalendarDays size={19} className="text-white" />
          </div>
          <span className="font-display font-bold text-lg text-gray-900">Event<span className="text-primary-500">Manager</span></span>
        </Link>

        <div className="w-full max-w-[360px]">
          <div className="mb-8">
            <h1 className="font-display font-black text-3xl text-gray-900 mb-2">Créer un compte</h1>
            <p className="text-sm text-gray-500">Commencez à organiser gratuitement</p>
          </div>

          {error && (
            <div className="flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-600 rounded-2xl px-4 py-3 mb-5 text-sm font-medium">
              <AlertCircle size={16} className="flex-shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
            {/* Nom */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Nom complet</label>
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input type="text" placeholder="Prénom Nom" value={name}
                  onChange={e => setName(e.target.value)} className="input-with-icon shadow-soft" />
              </div>
            </div>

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

            {/* Mot de passe */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Mot de passe</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input type={showPwd ? 'text' : 'password'} placeholder="Min. 6 caractères" value={pwd}
                  onChange={e => setPwd(e.target.value)}
                  className="input-with-icon !pr-11 shadow-soft" />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors">
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Confirmer */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Confirmer</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input type={showPwd ? 'text' : 'password'} placeholder="Répéter le mot de passe" value={pwdC}
                  onChange={e => setPwdC(e.target.value)} className="input-with-icon shadow-soft" />
                {pwdC && (
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2">
                    {pwdC === pwd
                      ? <CheckCircle size={15} className="text-emerald-500" />
                      : <AlertCircle size={15} className="text-red-400" />}
                  </span>
                )}
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary-lg w-full mt-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-glow-sm">
              {loading
                ? <><Loader2 size={17} className="animate-spin" /> Création…</>
                : <>Créer mon compte <ArrowRight size={17} /></>}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Déjà un compte ?{' '}
            <Link to="/login" className="text-primary-600 font-bold hover:underline">Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
