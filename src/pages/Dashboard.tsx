import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  CalendarDays, Users, TrendingUp, Clock, PlusCircle, LogOut,
  LayoutDashboard, Settings, Menu, X, Bell, Search,
  Trash2, Pencil, Eye, ChevronRight, BarChart3, Home, Loader2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import StatCard  from '../components/StatCard';
import Modal     from '../components/Modal';
import { mockEvents, mockParticipants } from '../data/events';
import { Event, EventFormData, EventCategory } from '../types';

type Tab = 'events' | 'participants' | 'stats' | 'settings';

const CAT_OPTIONS: { value: EventCategory; label: string }[] = [
  { value: 'conference', label: 'Conférence'  },
  { value: 'concert',    label: 'Concert'     },
  { value: 'sport',      label: 'Sport'       },
  { value: 'festival',   label: 'Festival'    },
  { value: 'workshop',   label: 'Atelier'     },
  { value: 'networking', label: 'Networking'  },
  { value: 'other',      label: 'Autre'       },
];

const EMPTY: EventFormData = {
  title: '', description: '', date: '', time: '',
  location: '', category: 'conference', totalSpots: 100, imageUrl: '', price: 0,
};

const STATUS_MAP: Record<string, { label: string; cls: string }> = {
  upcoming:  { label: 'À venir',  cls: 'bg-primary-50 text-primary-700' },
  ongoing:   { label: 'En cours', cls: 'bg-amber-50 text-amber-700'     },
  past:      { label: 'Passé',    cls: 'bg-gray-100 text-gray-600'      },
  cancelled: { label: 'Annulé',   cls: 'bg-red-50 text-red-600'         },
};

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

const [events, setEvents] = useState<Event[]>(() => {
  const saved = localStorage.getItem('em_events');
  return saved ? JSON.parse(saved) : mockEvents;
});
  const [sidebarOpen,  setSidebarOpen]  = useState(false);
  const [tab,          setTab]          = useState<Tab>('events');
  const [createOpen,   setCreateOpen]   = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [editTarget,   setEditTarget]   = useState<Event | null>(null);
  const [form,         setForm]         = useState<EventFormData>(EMPTY);

useEffect(() => {
  localStorage.setItem('em_events', JSON.stringify(events));
}, [events]);
  const [formErr,      setFormErr]      = useState('');
  const [query,        setQuery]        = useState('');
  const [saving,       setSaving]       = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  /* Stats */
  const totalInscrits  = events.reduce((a, e) => a + e.registeredSpots, 0);
  const upcoming       = events.filter(e => e.status === 'upcoming').length;
  const past           = events.filter(e => e.status === 'past').length;

  /* Create */
  const handleCreate = async () => {
    setFormErr('');
    if (!form.title || !form.date || !form.time || !form.location) {
      return setFormErr('Veuillez remplir les champs obligatoires (*).');
    }
    setSaving(true);
    await new Promise(r => setTimeout(r, 600));
    const newEv: Event = {
      id: Date.now().toString(), ...form, registeredSpots: 0,
      organizerId: user?.id ?? 'u1', status: 'upcoming',
      createdAt: new Date().toISOString().split('T')[0],
      imageUrl: form.imageUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop',
    };
    setEvents(p => [newEv, ...p]);
    setForm(EMPTY);
    setCreateOpen(false);
    setSaving(false);
  };

  const confirmDelete = () => {
  const handleEdit = () => {
  if (!editTarget) return;
  setEvents(prev =>
    prev.map(e => e.id === editTarget.id ? { ...editTarget } : e)
  );
  setEditTarget(null);
};
    if (deleteTarget) { setEvents(p => p.filter(e => e.id !== deleteTarget)); setDeleteTarget(null); }
  };
  const handleEdit = () => {
  if (!editTarget) return;
  setEvents(prev =>
    prev.map(e => e.id === editTarget.id ? { ...editTarget } : e)
  );
  setEditTarget(null);
};

  const filtered = events.filter(e =>
    e.title.toLowerCase().includes(query.toLowerCase()) ||
    e.location.toLowerCase().includes(query.toLowerCase())
  );

  const fmt = (d: string) => new Date(d).toLocaleDateString('fr-FR', { day:'numeric', month:'short', year:'numeric' });

  /* Nav items */
  const navItems: { id?: Tab; icon: React.ElementType; label: string }[] = [
    { id: 'events',       icon: LayoutDashboard, label: 'Mes Événements'  },
    { id: 'participants', icon: Users,            label: 'Participants'    },
    { id: 'stats',        icon: BarChart3,        label: 'Statistiques'   },
    { id: 'settings' as Tab,  icon: Settings,       label: 'Paramètres'     },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-body">

      {/* ════════════════════════════════
          SIDEBAR
      ════════════════════════════════ */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-100 flex flex-col
        transition-transform duration-300 ease-spring
        lg:static lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-gray-100 flex-shrink-0">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-glow-sm">
              <CalendarDays size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-[0.95rem] text-gray-900">Event<span className="text-primary-500">Mgr</span></span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-500 transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="px-3 mb-3 text-2xs font-bold text-gray-400 uppercase tracking-widest">Menu principal</p>
          {navItems.map(({ id, icon: Icon, label }) => (
            <button key={label}
              onClick={() => { if (id) setTab(id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200 text-left group ${
                tab === id && id
                  ? 'bg-primary-500 text-white shadow-glow-sm'
                  : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Icon size={17} className={tab === id && id ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'} />
              <span className="flex-1">{label}</span>
              {tab === id && id && <ChevronRight size={14} className="text-white/60" />}
            </button>
          ))}

          <div className="pt-4 mt-4 border-t border-gray-100">
            <p className="px-3 mb-3 text-2xs font-bold text-gray-400 uppercase tracking-widest">Liens</p>
            <Link to="/"
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200">
              <Home size={17} className="text-gray-400" /> Retour au site
            </Link>
          </div>
        </nav>

        {/* User footer */}
        <div className="flex-shrink-0 px-3 py-4 border-t border-gray-100">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-gray-50 mb-2">
            <img src={user?.avatarUrl ?? `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`}
              className="w-9 h-9 rounded-xl border border-gray-200 bg-white flex-shrink-0" alt="" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-gray-900 truncate">{user?.name}</p>
              <p className="text-2xs text-gray-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-all duration-200">
            <LogOut size={16} /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-night-900/40 z-30 lg:hidden animate-fade-in" onClick={() => setSidebarOpen(false)} />
      )}

      {/* ════════════════════════════════
          MAIN
      ════════════════════════════════ */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">

        {/* Top bar */}
        <header className="h-16 bg-white border-b border-gray-100 px-4 sm:px-6 flex items-center justify-between gap-4 flex-shrink-0">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors flex-shrink-0">
              <Menu size={18} />
            </button>
            <div className="relative max-w-xs flex-1 hidden sm:block">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <input type="text" placeholder="Rechercher…" value={query} onChange={e => setQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all" />
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors">
              <Bell size={17} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-500 rounded-full ring-2 ring-white" />
            </button>
            <div className="hidden sm:flex items-center gap-2.5 pl-2 border-l border-gray-200">
              <img src={user?.avatarUrl ?? `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`}
                className="w-8 h-8 rounded-xl border border-gray-200 bg-gray-100" alt="" />
              <div className="hidden md:block">
                <p className="text-xs font-bold text-gray-900 leading-none">{user?.name}</p>
                <p className="text-2xs text-gray-400 mt-0.5">Organisateur</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">

          {/* Page header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="font-display font-black text-2xl sm:text-3xl text-gray-900">
                {tab === 'events' ? '📅 Mes Événements' : tab === 'participants' ? '👥 Participants' : '📊 Statistiques'}
              </h1>
              <p className="text-sm text-gray-400 mt-0.5">
                {new Date().toLocaleDateString('fr-FR', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
              </p>
            </div>
            {tab === 'events' && (
              <button onClick={() => setCreateOpen(true)} className="btn-primary shrink-0">
                <PlusCircle size={16} /> Créer un événement
              </button>
            )}
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
            <StatCard label="Total événements" value={events.length}   icon={<CalendarDays size={20}/>} color="#6C63FF" bgColor="#EEF2FF" trend="+2 ce mois"         trendUp={true} />
            <StatCard label="Total inscrits"   value={totalInscrits}   icon={<Users size={20}/>}        color="#FF6584" bgColor="#FFF0F3" trend="+124 cette semaine"  trendUp={true} />
            <StatCard label="À venir"          value={upcoming}        icon={<Clock size={20}/>}        color="#F59E0B" bgColor="#FFFBEB" />
            <StatCard label="Passés"           value={past}            icon={<TrendingUp size={20}/>}   color="#10B981" bgColor="#F0FDF4" />
          </div>

          {/* ── TAB: EVENTS ── */}
          {tab === 'events' && (
            <div className="card-base overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-display font-bold text-gray-900">Tous les événements <span className="ml-2 text-xs text-gray-400 font-normal">({filtered.length})</span></h2>
                <div className="sm:hidden">
                  <div className="relative">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Chercher…"
                      className="pl-8 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-primary-400 transition-all" />
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50/80 border-b border-gray-100">
                      {['Événement','Date','Lieu','Inscrits','Statut','Actions'].map(h => (
                        <th key={h} className="tbl-head">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filtered.map(ev => (
                      <tr key={ev.id} className="hover:bg-gray-50/60 transition-colors">
                        {/* Événement */}
                        <td className="tbl-cell">
                          <div className="flex items-center gap-3">
                            <img src={ev.imageUrl} alt={ev.title}
                              className="w-10 h-10 rounded-xl object-cover flex-shrink-0 border border-gray-100" />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-gray-900 truncate max-w-[140px]">{ev.title}</p>
                              <p className={`text-2xs mt-0.5 capitalize badge-${ev.category} inline-flex px-1.5 py-0.5 rounded-md`}>
                                {ev.category}
                              </p>
                            </div>
                          </div>
                        </td>
                        {/* Date */}
                        <td className="tbl-cell whitespace-nowrap text-gray-500 text-xs">{fmt(ev.date)}</td>
                        {/* Lieu */}
                        <td className="tbl-cell text-gray-500 max-w-[140px]">
                          <span className="truncate block text-xs">{ev.location}</span>
                        </td>
                        {/* Inscrits */}
                        <td className="tbl-cell">
                          <div className="min-w-[90px]">
                            <div className="flex justify-between text-2xs text-gray-500 mb-1">
                              <span>{ev.registeredSpots}</span>
                              <span>/{ev.totalSpots}</span>
                            </div>
                            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-500"
                                style={{ width: `${(ev.registeredSpots / ev.totalSpots) * 100}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        {/* Statut */}
                        <td className="tbl-cell">
                          <span className={`px-2.5 py-1 rounded-full text-2xs font-bold ${STATUS_MAP[ev.status].cls}`}>
                            {STATUS_MAP[ev.status].label}
                          </span>
                        </td>
                        {/* Actions */}
                        <td className="tbl-cell">
                          <div className="flex items-center gap-1.5">
                            <button
  className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-100 text-gray-500 hover:bg-primary-500 hover:text-white transition-all duration-200">
  <Eye size={13} />
</button>
<button
  onClick={() => setEditTarget({ ...ev })}
  className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-100 text-gray-500 hover:bg-amber-500 hover:text-white transition-all duration-200">
  <Pencil size={13} />
</button>
                            <button onClick={() => setDeleteTarget(ev.id)}
                              className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-100 text-gray-500 hover:bg-red-500 hover:text-white transition-all duration-200">
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtered.length === 0 && (
                  <div className="flex flex-col items-center py-20 text-center">
                    <span className="text-5xl mb-3">📭</span>
                    <p className="font-display font-bold text-gray-700 mb-1">Aucun événement trouvé</p>
                    <p className="text-sm text-gray-400">Modifiez la recherche ou créez un nouvel événement</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── TAB: PARTICIPANTS ── */}
          {tab === 'participants' && (
            <div className="card-base overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h2 className="font-display font-bold text-gray-900">Tous les participants</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50/80 border-b border-gray-100">
                      {['Participant','Email','Événement','Date d\'inscription','Statut'].map(h => (
                        <th key={h} className="tbl-head">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {mockParticipants.map(p => {
                      const ev = events.find(e => e.id === p.eventId);
                      const { cls, label } = p.status === 'confirmed'
                        ? { cls: 'bg-emerald-50 text-emerald-700', label: 'Confirmé' }
                        : p.status === 'pending'
                        ? { cls: 'bg-amber-50 text-amber-700',   label: 'En attente' }
                        : { cls: 'bg-red-50 text-red-600',       label: 'Annulé' };
                      return (
                        <tr key={p.id} className="hover:bg-gray-50/60 transition-colors">
                          <td className="tbl-cell">
                            <div className="flex items-center gap-2.5">
                              <img src={p.avatar} className="w-8 h-8 rounded-xl bg-gray-100 border border-gray-100" alt="" />
                              <span className="text-sm font-semibold text-gray-900">{p.name}</span>
                            </div>
                          </td>
                          <td className="tbl-cell text-gray-500 text-xs">{p.email}</td>
                          <td className="tbl-cell text-gray-500 max-w-[160px]">
                            <span className="truncate block text-xs">{ev?.title ?? '—'}</span>
                          </td>
                          <td className="tbl-cell text-gray-500 text-xs whitespace-nowrap">{fmt(p.registeredAt)}</td>
                          <td className="tbl-cell">
                            <span className={`px-2.5 py-1 rounded-full text-2xs font-bold ${cls}`}>{label}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── TAB: STATS ── */}
          {tab === 'stats' && (
            <div className="card-base p-6">
              <h2 className="font-display font-bold text-gray-900 mb-6">Taux de remplissage par événement</h2>
              <div className="flex flex-col gap-5">
                {events.map(ev => {
                  const pct = Math.round((ev.registeredSpots / ev.totalSpots) * 100);
                  return (
                    <div key={ev.id} className="flex items-center gap-4 group">
                      <img src={ev.imageUrl} alt="" className="w-10 h-10 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm font-semibold text-gray-800 truncate mr-2">{ev.title}</span>
                          <span className={`text-xs font-black flex-shrink-0 ${pct >= 90 ? 'text-red-500' : pct >= 70 ? 'text-amber-500' : 'text-primary-600'}`}>
                            {pct}%
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-700 ease-spring ${
                              pct >= 90 ? 'bg-gradient-to-r from-red-400 to-red-500'
                            : pct >= 70 ? 'bg-gradient-to-r from-amber-400 to-orange-400'
                            : 'bg-gradient-to-r from-primary-500 to-accent-500'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-xs text-gray-400 flex-shrink-0 w-20 text-right">
                        {ev.registeredSpots}/{ev.totalSpots}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Summary */}
              <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Taux moyen', value: `${Math.round(events.reduce((a, e) => a + (e.registeredSpots / e.totalSpots) * 100, 0) / events.length)}%` },
                  { label: 'Événements complets', value: events.filter(e => e.registeredSpots === e.totalSpots).length },
                  { label: 'Places disponibles', value: events.reduce((a, e) => a + (e.totalSpots - e.registeredSpots), 0) },
                  { label: 'Capacité totale', value: events.reduce((a, e) => a + e.totalSpots, 0) },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-gray-50 rounded-2xl p-4 text-center">
                    <p className="font-display font-black text-2xl text-gray-900">{value}</p>
                    <p className="text-2xs text-gray-500 mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* ── TAB: PARAMÈTRES ── */}
          {tab === 'settings' && (
            <div className="flex flex-col gap-6">

              {/* Profil */}
              <div className="card-base p-6">
                <h2 className="font-display font-bold text-gray-900 mb-5">Mon profil</h2>
                <div className="flex flex-col sm:flex-row items-start gap-5 mb-6">
                  <img
                    src={user?.avatarUrl}
                    className="w-20 h-20 rounded-3xl border-2 border-primary-100 bg-gray-100"
                    alt=""
                  />
                  <div className="flex-1 flex flex-col gap-4 w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Nom complet</label>
                        <input type="text" defaultValue={user?.name} className="input-field shadow-soft" />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Email</label>
                        <input type="email" defaultValue={user?.email} className="input-field shadow-soft" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Organisation</label>
                      <input type="text" placeholder="Ex : EventPro Dakar" className="input-field shadow-soft" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button className="btn-primary !text-sm">Sauvegarder</button>
                </div>
              </div>

              {/* Mot de passe */}
              <div className="card-base p-6">
                <h2 className="font-display font-bold text-gray-900 mb-5">Changer le mot de passe</h2>
                <div className="flex flex-col gap-4 max-w-md">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Mot de passe actuel</label>
                    <input type="password" placeholder="••••••••" className="input-field shadow-soft" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Nouveau mot de passe</label>
                    <input type="password" placeholder="••••••••" className="input-field shadow-soft" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Confirmer</label>
                    <input type="password" placeholder="••••••••" className="input-field shadow-soft" />
                  </div>
                  <div className="flex justify-end">
                    <button className="btn-primary !text-sm">Mettre à jour</button>
                  </div>
                </div>
              </div>

              {/* Notifications */}
              <div className="card-base p-6">
                <h2 className="font-display font-bold text-gray-900 mb-5">Notifications</h2>
                <div className="flex flex-col gap-1">
                  {[
                    { label: 'Nouvelle inscription',  desc: 'Email à chaque nouvelle demande d\'inscription' },
                    { label: 'Rappel avant événement', desc: 'Rappel automatique 24h avant chaque événement' },
                    { label: 'Résumé hebdomadaire',   desc: 'Rapport des inscriptions chaque lundi matin' },
                  ].map(({ label, desc }) => (
                    <div key={label} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{label}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-10 h-5 bg-gray-200 rounded-full peer peer-checked:bg-primary-500
                                        after:content-[''] after:absolute after:top-0.5 after:left-0.5
                                        after:bg-white after:rounded-full after:h-4 after:w-4
                                        after:transition-all peer-checked:after:translate-x-5" />
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Zone dangereuse */}
              <div className="card-base p-6 border border-red-100">
                <h2 className="font-display font-bold text-red-600 mb-2">Zone dangereuse</h2>
                <p className="text-sm text-gray-500 mb-4">Ces actions sont irréversibles.</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => { localStorage.removeItem('em_events'); setEvents(mockEvents); }}
                    className="px-4 py-2.5 rounded-xl border border-amber-200 text-amber-600 text-sm font-semibold hover:bg-amber-50 transition-colors"
                  >
                    Réinitialiser les événements
                  </button>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2.5 rounded-xl border border-red-200 text-red-500 text-sm font-semibold hover:bg-red-50 transition-colors flex items-center gap-2"
                  >
                    <LogOut size={15} /> Déconnexion
                  </button>
                </div>
              </div>

            </div>
          )}

        </main>
      </div>

      {/* ════════════════════════════════
          MODAL – CRÉER ÉVÉNEMENT
      ════════════════════════════════ */}
      <Modal isOpen={createOpen} onClose={() => { setCreateOpen(false); setForm(EMPTY); setFormErr(''); }} title="✨ Créer un événement" size="lg">
        <div className="flex flex-col gap-4">
          {formErr && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-2xl px-4 py-3 text-sm font-medium flex items-center gap-2">
              <span>⚠️</span>{formErr}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Titre */}
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Titre *</label>
              <input type="text" placeholder="Nom de l'événement" value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                className="input-field shadow-soft" />
            </div>

            {/* Description */}
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Description</label>
              <textarea rows={3} placeholder="Décrivez votre événement…" value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                className="input-field shadow-soft resize-none" />
            </div>

            {/* Date */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Date *</label>
              <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                className="input-field shadow-soft" />
            </div>

            {/* Heure */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Heure *</label>
              <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })}
                className="input-field shadow-soft" />
            </div>

            {/* Lieu */}
            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Lieu *</label>
              <input type="text" placeholder="Adresse complète" value={form.location}
                onChange={e => setForm({ ...form, location: e.target.value })}
                className="input-field shadow-soft" />
            </div>

            {/* Catégorie */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Catégorie</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value as EventCategory })}
                className="input-field shadow-soft bg-white">
                {CAT_OPTIONS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>

            {/* Spots */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Nombre de places</label>
              <input type="number" min={1} value={form.totalSpots}
                onChange={e => setForm({ ...form, totalSpots: parseInt(e.target.value) || 1 })}
                className="input-field shadow-soft" />
            </div>

            {/* Prix */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Prix (FCFA) — 0 = Gratuit</label>
              <input type="number" min={0} value={form.price}
                onChange={e => setForm({ ...form, price: parseInt(e.target.value) || 0 })}
                className="input-field shadow-soft" />
            </div>

            {/* Image */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">URL Image <span className="text-gray-400 font-normal normal-case">(optionnel)</span></label>
              <input type="url" placeholder="https://images.unsplash.com/…" value={form.imageUrl}
                onChange={e => setForm({ ...form, imageUrl: e.target.value })}
                className="input-field shadow-soft" />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-3 border-t border-gray-100">
            <button onClick={() => { setCreateOpen(false); setForm(EMPTY); setFormErr(''); }}
              className="flex-1 py-3 rounded-2xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
              Annuler
            </button>
            <button onClick={handleCreate} disabled={saving}
              className="flex-1 btn-primary !rounded-2xl !py-3 !text-sm disabled:opacity-60">
              {saving
                ? <><Loader2 size={15} className="animate-spin" /> Création…</>
                : <><PlusCircle size={15} /> Créer l'événement</>}
            </button>
          </div>
        </div>
      </Modal>

      {/* ════════════════════════════════
          MODAL – SUPPRIMER
      ════════════════════════════════ */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Supprimer l'événement" size="sm">
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="w-16 h-16 rounded-3xl bg-red-100 flex items-center justify-center">
            <Trash2 size={28} className="text-red-500" />
          </div>
          <div>
            <p className="font-display font-bold text-lg text-gray-900 mb-1">Êtes-vous certain ?</p>
            <p className="text-sm text-gray-500 leading-relaxed">
              Cette action est <strong>irréversible</strong>. L'événement et toutes les inscriptions associées seront définitivement supprimés.
            </p>
          </div>
          <div className="flex gap-3 w-full">
            <button onClick={() => setDeleteTarget(null)}
              className="flex-1 py-3 rounded-2xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
              Annuler
            </button>
            <button onClick={confirmDelete} className="flex-1 btn-danger !rounded-2xl !py-3 !text-sm">
              Supprimer
            </button>
          </div>
        </div>
      </Modal>
      {/* ════════════════════════════════
    MODAL – MODIFIER ÉVÉNEMENT
════════════════════════════════ */}
<Modal
  isOpen={!!editTarget}
  onClose={() => setEditTarget(null)}
  title="✏️ Modifier l'événement"
  size="lg"
>
  {editTarget && (
    <div className="flex flex-col gap-4">

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        {/* Titre */}
        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Titre *</label>
          <input
            type="text"
            value={editTarget.title}
            onChange={e => setEditTarget({ ...editTarget, title: e.target.value })}
            className="input-field shadow-soft"
          />
        </div>

        {/* Description */}
        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Description</label>
          <textarea
            rows={3}
            value={editTarget.description}
            onChange={e => setEditTarget({ ...editTarget, description: e.target.value })}
            className="input-field shadow-soft resize-none"
          />
        </div>

        {/* Date */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Date *</label>
          <input
            type="date"
            value={editTarget.date}
            onChange={e => setEditTarget({ ...editTarget, date: e.target.value })}
            className="input-field shadow-soft"
          />
        </div>

        {/* Heure */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Heure *</label>
          <input
            type="time"
            value={editTarget.time}
            onChange={e => setEditTarget({ ...editTarget, time: e.target.value })}
            className="input-field shadow-soft"
          />
        </div>

        {/* Lieu */}
        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Lieu *</label>
          <input
            type="text"
            value={editTarget.location}
            onChange={e => setEditTarget({ ...editTarget, location: e.target.value })}
            className="input-field shadow-soft"
          />
        </div>

        {/* Catégorie */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Catégorie</label>
          <select
            value={editTarget.category}
            onChange={e => setEditTarget({ ...editTarget, category: e.target.value as EventCategory })}
            className="input-field shadow-soft bg-white"
          >
            {CAT_OPTIONS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>

        {/* Places */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Nombre de places</label>
          <input
            type="number"
            min={1}
            value={editTarget.totalSpots}
            onChange={e => setEditTarget({ ...editTarget, totalSpots: parseInt(e.target.value) || 1 })}
            className="input-field shadow-soft"
          />
        </div>

        {/* Prix */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Prix (FCFA) — 0 = Gratuit</label>
          <input
            type="number"
            min={0}
            value={editTarget.price ?? 0}
            onChange={e => setEditTarget({ ...editTarget, price: parseInt(e.target.value) || 0 })}
            className="input-field shadow-soft"
          />
        </div>

        {/* Image */}
        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
            URL Image <span className="text-gray-400 font-normal normal-case">(optionnel)</span>
          </label>
          <input
            type="url"
            placeholder="https://images.unsplash.com/…"
            value={editTarget.imageUrl}
            onChange={e => setEditTarget({ ...editTarget, imageUrl: e.target.value })}
            className="input-field shadow-soft"
          />
        </div>

      </div>

      {/* Boutons */}
      <div className="flex gap-3 pt-3 border-t border-gray-100">
        <button
          onClick={() => setEditTarget(null)}
          className="flex-1 py-3 rounded-2xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Annuler
        </button>
        <button
          onClick={handleEdit}
          className="flex-1 btn-primary !rounded-2xl !py-3 !text-sm"
        >
          <Pencil size={15} /> Sauvegarder
        </button>
      </div>

    </div>
  )}
</Modal>
</div>
  );
};

export default Dashboard;
