import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Zap, Search, Star, ChevronDown, Play } from 'lucide-react';
import Navbar    from '../components/Navbar';
import Footer    from '../components/Footer';
import EventCard from '../components/EventCard';
import Modal     from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { mockEvents } from '../data/events';
import { Event, EventCategory, Participant } from '../types';

const CATEGORIES: { value: EventCategory | 'all'; label: string; emoji: string }[] = [
  { value: 'all',         label: 'Tous',        emoji: '🌟' },
  { value: 'conference',  label: 'Conférences',  emoji: '🎤' },
  { value: 'concert',     label: 'Concerts',     emoji: '🎵' },
  { value: 'festival',    label: 'Festivals',    emoji: '🎉' },
  { value: 'workshop',    label: 'Ateliers',     emoji: '🛠️' },
  { value: 'sport',       label: 'Sport',        emoji: '🏃' },
  { value: 'networking',  label: 'Networking',   emoji: '🤝' },
];

const FEATURES = [
  {
    icon: Search,
    color: 'text-primary-600',
    bg: 'bg-primary-50',
    title: 'Trouvez facilement',
    desc: 'Recherchez par catégorie, ville ou date. L\'événement parfait est à portée de clic, où que vous soyez.',
  },
  {
    icon: Zap,
    color: 'text-accent-500',
    bg: 'bg-accent-500/10',
    title: 'Inscription express',
    desc: 'Réservez votre place en 30 secondes. Confirmation immédiate et rappels automatiques.',
  },
  {
    icon: Shield,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    title: 'Gérez sereinement',
    desc: 'Dashboard complet : suivi des inscrits, statistiques en temps réel et gestion simplifiée.',
  },
];

const TESTIMONIALS = [
  { name: 'Aminata Diallo', role: 'Organisatrice Tech Summit', text: 'EventManager a totalement transformé la façon dont je gère mes conférences. Gain de temps immense !', seed: 'Aminata' },
  { name: 'Ibrahima Fall',  role: 'DJ & Promoteur musical',    text: 'La plateforme est intuitive et mes billets se vendent bien plus vite. Je recommande à 100%.', seed: 'Ibrahima' },
  { name: 'Fatou Ndiaye',   role: 'Coach & Formatrice',        text: 'Mes ateliers sont toujours complets en quelques heures grâce à EventManager. Incroyable !', seed: 'Fatou' },
];
const LandingPage: React.FC = () => {
  const [search,        setSearch]        = useState('');
  const [activeCat,     setActiveCat]     = useState<EventCategory | 'all'>('all');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [registeredIds, setRegisteredIds] = useState<Set<string>>(new Set());
  const [showToast,     setShowToast]     = useState(false);
  const [events,        setEvents]        = useState<Event[]>(() => {
    const saved = localStorage.getItem('em_events');
    return saved ? JSON.parse(saved) : mockEvents;
  });

  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const filtered = events.filter(e => {
    const matchQ = !search ||
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.location.toLowerCase().includes(search.toLowerCase());
    const matchC = activeCat === 'all' || e.category === activeCat;
    return matchQ && matchC;
  });

  const openRegister = (id: string) => {
    if (registeredIds.has(id)) return;
    if (!isAuthenticated) {
      localStorage.setItem('pending_event_id', id);
      navigate('/register');
      return;
    }
    setSelectedEvent(events.find(e => e.id === id) ?? null);
  };

  const confirmReg = () => {
    if (!selectedEvent) return;

    // Créer le participant en "pending"
    const newParticipant: Participant = {
      id:           Date.now().toString(),
      name:         user?.name  ?? 'Visiteur',
      email:        user?.email ?? '',
      eventId:      selectedEvent.id,
      registeredAt: new Date().toISOString().split('T')[0],
      status:       'pending',
      avatar:       user?.avatarUrl ?? `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`,
    };

    // Sauvegarder le participant
    const savedP = localStorage.getItem('em_participants');
    const existingP: Participant[] = savedP ? JSON.parse(savedP) : [];
    localStorage.setItem('em_participants', JSON.stringify([...existingP, newParticipant]));

    // Mettre à jour registeredSpots dans le state ET localStorage
    const updatedEvents = events.map(e =>
      e.id === selectedEvent.id
        ? { ...e, registeredSpots: e.registeredSpots + 1 }
        : e
    );
    setEvents(updatedEvents);
    localStorage.setItem('em_events', JSON.stringify(updatedEvents));

    setRegisteredIds(prev => new Set(prev).add(selectedEvent.id));
    setSelectedEvent(null);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4500);
  };

  return (
    <div className="min-h-screen bg-[#f8f7ff]">
      <Navbar />

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden pt-16 pb-24">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-400/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-500/5 rounded-full translate-y-1/2 -translate-x-1/3 blur-3xl pointer-events-none" />
        {/* Dot pattern */}
        <div className="absolute inset-0 dot-pattern opacity-40 pointer-events-none" />

        <div className="section-wrap relative">
          <div className="flex flex-col items-center text-center gap-7 max-w-4xl mx-auto">

            {/* Pill */}
            <div className="animate-fade-up inline-flex items-center gap-2 bg-white border border-primary-200 text-primary-700 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest shadow-soft">
              <Sparkles size={12} className="text-accent-500" />
              Plateforme Événementielle #1 Afrique de l'Ouest
              <Sparkles size={12} className="text-accent-500" />
            </div>

            {/* Headline */}
            <h1 className="animate-fade-up delay-100 font-display font-black text-5xl sm:text-6xl lg:text-[5rem] text-gray-900 leading-[1.04] tracking-tight">
              Vivez des{' '}
              <span className="relative inline-block">
                <span className="text-gradient">expériences</span>
                <svg className="absolute -bottom-1 left-0 w-full overflow-visible" viewBox="0 0 380 10" fill="none">
                  <path d="M4 7 Q95 1 190 6 Q285 11 376 4" stroke="#FF6584" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.7"/>
                </svg>
              </span>
              <br />inoubliables
            </h1>

            <p className="animate-fade-up delay-200 text-base sm:text-lg text-gray-500 max-w-lg leading-relaxed">
              Concerts, conférences, ateliers, festivals — découvrez les meilleurs événements
              au Sénégal et inscrivez-vous en un clic.
            </p>

            {/* CTAs */}
            <div className="animate-fade-up delay-300 flex flex-col sm:flex-row items-center gap-3">
              <a href="#events" className="btn-primary-lg">
                Explorer les événements <ArrowRight size={18} />
              </a>
              <Link to="/register" className="btn-secondary-lg">
                Devenir organisateur
              </Link>
            </div>

            {/* Social proof row */}
            <div className="animate-fade-up delay-400 flex items-center gap-4 flex-wrap justify-center">
              <div className="flex -space-x-2.5">
                {['Ana','Bob','Carlos','Diana','Eve'].map(s => (
                  <img key={s} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${s}`}
                    className="w-9 h-9 rounded-full border-2 border-white bg-gray-100 shadow-sm" alt="" />
                ))}
              </div>
              <div className="flex flex-col items-start gap-0.5">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_,i) => <Star key={i} size={13} className="text-amber-400 fill-amber-400"/>)}
                </div>
                <p className="text-xs text-gray-500"><strong className="text-gray-800">12 000+</strong> participants satisfaits</p>
              </div>
              <div className="w-px h-8 bg-gray-200 hidden sm:block" />
              <button className="flex items-center gap-2 text-sm text-gray-600 font-medium hover:text-primary-600 transition-colors">
                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                  <Play size={12} className="text-primary-600 ml-0.5" fill="currentColor" />
                </div>
                Voir la démo
              </button>
            </div>

            {/* Stats strip */}
            <div className="animate-fade-up delay-500 w-full max-w-sm mt-2 bg-white rounded-3xl shadow-card border border-gray-100 overflow-hidden">
              <div className="grid grid-cols-3">
                {[['150+','Événements'],['12K+','Participants'],['6','Villes']].map(([val,lbl], i) => (
                  <div key={lbl} className={`py-5 px-4 text-center ${i < 2 ? 'border-r border-gray-100' : ''}`}>
                    <p className="font-display font-black text-2xl text-primary-600 leading-none">{val}</p>
                    <p className="text-2xs text-gray-400 mt-1 font-medium">{lbl}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="flex justify-center mt-12 animate-float">
            <a href="#events" className="flex flex-col items-center gap-1.5 text-gray-400 hover:text-primary-500 transition-colors group">
              <span className="text-2xs font-medium uppercase tracking-widest">Découvrir</span>
              <ChevronDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FEATURES
      ══════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="section-wrap">
          <div className="text-center mb-12">
            <p className="text-xs text-primary-600 font-bold uppercase tracking-widest mb-3">Pourquoi EventManager ?</p>
            <h2 className="font-display font-black text-4xl text-gray-900">Tout ce dont vous avez besoin</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, color, bg, title, desc }) => (
              <div key={title}
                className="group p-7 rounded-4xl border border-gray-100 hover:border-primary-100 hover:shadow-card-hover transition-all duration-300 cursor-default">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${bg} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={26} className={color} />
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          EVENTS SECTION
      ══════════════════════════════════════════ */}
      <section id="events" className="py-20">
        <div className="section-wrap">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div>
              <p className="text-xs text-primary-600 font-bold uppercase tracking-widest mb-1.5">Agenda</p>
              <h2 className="font-display font-black text-4xl text-gray-900">Événements à venir</h2>
            </div>
            <Link to="/register" className="btn-secondary shrink-0">
              Créer un événement <ArrowRight size={15} />
            </Link>
          </div>

          {/* Search + filter */}
          <div className="flex flex-col gap-4 mb-8">
            <div className="relative max-w-lg">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Rechercher un événement, une ville…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm placeholder-gray-400 shadow-soft focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCat(cat.value)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-semibold transition-all duration-200 ${
                    activeCat === cat.value
                      ? 'bg-primary-500 text-white shadow-glow-sm'
                      : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-600 shadow-soft'
                  }`}
                >
                  <span>{cat.emoji}</span> {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Toast */}
          {showToast && (
            <div className="mb-6 flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl px-5 py-3.5 text-sm font-semibold animate-slide-right">
              <span className="text-xl">✅</span>
              Inscription confirmée ! Vérifiez votre email pour la confirmation.
            </div>
          )}

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(event => (
                <EventCard
                  key={event.id}
                  event={event}
                  onRegister={openRegister}
                  variant="public"
                  registered={registeredIds.has(event.id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 py-24 text-center">
              <span className="text-6xl">🔍</span>
              <p className="font-display font-bold text-xl text-gray-700">Aucun événement trouvé</p>
              <p className="text-sm text-gray-400">Essayez d'autres mots-clés ou catégories</p>
              <button
                className="btn-secondary mt-2"
                onClick={() => { setSearch(''); setActiveCat('all'); }}
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════ */}
      <section className="py-20 bg-white" id="about">
        <div className="section-wrap">
          <div className="text-center mb-12">
            <p className="text-xs text-primary-600 font-bold uppercase tracking-widest mb-3">Témoignages</p>
            <h2 className="font-display font-black text-4xl text-gray-900">Ils nous font confiance</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, text, seed }) => (
              <div key={name} className="card-base p-7 flex flex-col gap-5">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_,i) => <Star key={i} size={14} className="text-amber-400 fill-amber-400"/>)}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">"{text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`}
                    className="w-10 h-10 rounded-xl border border-gray-200 bg-gray-100" alt={name} />
                  <div>
                    <p className="text-sm font-bold text-gray-900">{name}</p>
                    <p className="text-2xs text-gray-400">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════ */}
      <section className="py-16">
        <div className="section-wrap">
          <div className="relative overflow-hidden rounded-5xl bg-night-900 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Decorative */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 left-1/3 w-60 h-60 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-0 right-0 w-64 h-64 opacity-5 pointer-events-none dot-pattern" />

            <div className="relative flex flex-col gap-4 max-w-lg">
              <p className="text-xs text-primary-400 font-bold uppercase tracking-widest">Pour les organisateurs</p>
              <h2 className="font-display font-black text-3xl md:text-5xl text-white leading-tight">
                Prêt à créer votre<br />prochain événement ?
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                Rejoignez des centaines d'organisateurs et donnez vie à vos idées. Inscription gratuite, zéro commission sur les premiers 10 événements.
              </p>
            </div>

            <div className="relative flex flex-col gap-3 items-center shrink-0">
              <Link to="/register" className="btn-white px-8 py-4 text-base !rounded-2xl">
                Commencer gratuitement <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
                Déjà un compte ? Se connecter
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* ══════════════════════════════════════════
          MODAL INSCRIPTION
      ══════════════════════════════════════════ */}
      <Modal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)} title="Confirmer votre inscription" size="sm">
        {selectedEvent && (
          <div className="flex flex-col gap-5">
            <img src={selectedEvent.imageUrl} alt={selectedEvent.title}
              className="w-full h-44 object-cover rounded-2xl" />
            <div>
              <h3 className="font-display font-bold text-xl text-gray-900 mb-1">{selectedEvent.title}</h3>
              <p className="text-sm text-gray-500">
                {new Date(selectedEvent.date).toLocaleDateString('fr-FR', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
                {' · '}{selectedEvent.time}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">📍 {selectedEvent.location}</p>
            </div>
            <div className="bg-primary-50 border border-primary-100 rounded-2xl p-4">
              <p className="text-xs text-primary-700 font-medium">
                🎟️ Votre inscription est {selectedEvent.price === 0 ? 'gratuite' : `de ${selectedEvent.price?.toLocaleString('fr-FR')} FCFA`}.
                Un email de confirmation vous sera envoyé.
              </p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setSelectedEvent(null)}
                className="flex-1 py-3 rounded-2xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
                Annuler
              </button>
              <button onClick={confirmReg}
                className="flex-1 btn-primary !rounded-2xl !py-3 !text-sm">
                Confirmer ✓
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default LandingPage;
