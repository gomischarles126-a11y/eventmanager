import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Mail, AlertCircle, ArrowLeft, Send, Loader2 } from 'lucide-react';

const ResetPassword: React.FC = () => {
  const [email,   setEmail]   = useState('');
  const [sent,    setSent]    = useState(false);
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email) return setError('Veuillez entrer votre adresse email.');
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">

      {/* LEFT */}
      <div className="hidden md:flex relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1501386761578-eaa54b4ea9b4?w=1400&q=80&auto=format&fit=crop"
          alt="" className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-night-900/85 via-primary-800/75 to-primary-600/60" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl glass flex items-center justify-center border border-white/30">
              <CalendarDays size={19} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg text-white">Event<span className="text-primary-300">Manager</span></span>
          </Link>
          <div className="flex flex-col gap-5">
            <div className="w-16 h-16 rounded-3xl glass-dark flex items-center justify-center">
              <Mail size={28} className="text-white" />
            </div>
            <h2 className="font-display font-black text-4xl text-white leading-tight max-w-xs">
              Récupérez l'accès à votre compte
            </h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Entrez votre email et nous vous enverrons un lien sécurisé pour réinitialiser votre mot de passe.
            </p>
          </div>
          <p className="text-white/20 text-xs">© 2025 EventManager</p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-10 bg-[#f8f7ff]">
        <Link to="/" className="md:hidden flex items-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center">
            <CalendarDays size={19} className="text-white" />
          </div>
          <span className="font-display font-bold text-lg text-gray-900">Event<span className="text-primary-500">Manager</span></span>
        </Link>

        <div className="w-full max-w-[360px]">
          {!sent ? (
            <>
              <div className="mb-8">
                <div className="w-14 h-14 rounded-3xl bg-primary-100 flex items-center justify-center mb-5">
                  <Mail size={26} className="text-primary-600" />
                </div>
                <h1 className="font-display font-black text-3xl text-gray-900 mb-2">Mot de passe oublié</h1>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Entrez votre email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
                </p>
              </div>

              {error && (
                <div className="flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-600 rounded-2xl px-4 py-3 mb-5 text-sm font-medium">
                  <AlertCircle size={16} className="flex-shrink-0" /> {error}
                </div>
              )}

              <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Adresse email</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input type="email" placeholder="vous@exemple.com" value={email}
                      onChange={e => setEmail(e.target.value)} className="input-with-icon shadow-soft" />
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  className="btn-primary-lg w-full disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-glow-sm">
                  {loading
                    ? <><Loader2 size={17} className="animate-spin" /> Envoi…</>
                    : <><Send size={17} /> Envoyer le lien</>}
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center text-center gap-5 animate-scale-in">
              <div className="w-20 h-20 rounded-3xl bg-emerald-100 flex items-center justify-center">
                <span className="text-5xl">✅</span>
              </div>
              <div>
                <h2 className="font-display font-black text-2xl text-gray-900 mb-2">Email envoyé !</h2>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Un lien de réinitialisation a été envoyé à{' '}
                  <strong className="text-gray-800">{email}</strong>.
                  Vérifiez aussi vos spams.
                </p>
              </div>
              <div className="w-full bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 text-xs text-amber-700 font-medium">
                ⏱ Le lien expire dans 30 minutes.
              </div>
              <button
                onClick={() => { setSent(false); setEmail(''); }}
                className="btn-secondary w-full"
              >
                Renvoyer un lien
              </button>
            </div>
          )}

          <Link to="/login"
            className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-primary-600 transition-colors font-medium">
            <ArrowLeft size={16} /> Retour à la connexion
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
