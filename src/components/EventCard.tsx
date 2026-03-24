import React from 'react';
import { Calendar, MapPin, Users, ArrowRight, Tag, CheckCircle } from 'lucide-react';
import { EventCardProps } from '../types';

const CAT_LABELS: Record<string, string> = {
  conference: 'Conférence', concert: 'Concert', sport: 'Sport',
  festival: 'Festival', workshop: 'Atelier', networking: 'Networking', other: 'Autre',
};

const EventCard: React.FC<EventCardProps> = ({ event, onRegister, variant = 'public', registered = false }) => {
  const spotsLeft  = event.totalSpots - event.registeredSpots;
  const isFull     = spotsLeft === 0;
  const fillPct    = Math.min(100, Math.round((event.registeredSpots / event.totalSpots) * 100));
  const isCritical = fillPct >= 80;

  const fmtDate = (d: string) =>
    new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });

  const fmtPrice = (p?: number) =>
    p === 0 || p == null ? 'Gratuit' : `${p.toLocaleString('fr-FR')} FCFA`;

  return (
    <article className="card-hover flex flex-col group overflow-hidden">
      {/* ── Image ── */}
      <div className="relative h-48 overflow-hidden flex-shrink-0">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-spring group-hover:scale-105"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

        {/* Category badge */}
        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-2xs font-bold uppercase tracking-wider badge-${event.category}`}>
          {CAT_LABELS[event.category]}
        </span>

        {/* Price badge */}
        <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-2xs font-bold flex items-center gap-1 ${event.price === 0 ? 'bg-emerald-500 text-white' : 'bg-white/90 text-gray-800'}`}>
          <Tag size={9} />
          {fmtPrice(event.price)}
        </span>

        {/* Full overlay */}
        {isFull && (
          <div className="absolute inset-0 bg-night-900/60 flex items-center justify-center">
            <span className="font-display font-black text-white text-2xl tracking-[0.15em] uppercase">Complet</span>
          </div>
        )}

        {/* Already registered */}
        {registered && !isFull && (
          <div className="absolute bottom-3 right-3 bg-emerald-500 text-white text-2xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
            <CheckCircle size={10} /> Inscrit
          </div>
        )}

        {/* Spots left chip */}
        {!isFull && !registered && (
          <div className="absolute bottom-3 right-3 glass rounded-full px-2.5 py-1 flex items-center gap-1.5">
            <Users size={11} className="text-white" />
            <span className="text-2xs font-semibold text-white">{spotsLeft} places</span>
          </div>
        )}
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <h3 className="font-display font-bold text-gray-900 text-[0.95rem] leading-snug line-clamp-2 group-hover:text-primary-600 transition-colors duration-200">
          {event.title}
        </h3>
        <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{event.description}</p>

        {/* Meta */}
        <div className="flex flex-col gap-2 mt-auto">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Calendar size={12} className="text-primary-500 flex-shrink-0" />
            <span className="font-medium">{fmtDate(event.date)}</span>
            <span className="text-gray-300">·</span>
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <MapPin size={12} className="text-accent-500 flex-shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-1 pt-3 border-t border-gray-100">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-2xs text-gray-400">{event.registeredSpots} inscrits</span>
            <span className={`text-2xs font-bold ${isCritical ? 'text-accent-500' : 'text-primary-500'}`}>{fillPct}%</span>
          </div>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-spring ${
                isCritical
                  ? 'bg-gradient-to-r from-accent-500 to-accent-400'
                  : 'bg-gradient-to-r from-primary-500 to-primary-400'
              }`}
              style={{ width: `${fillPct}%` }}
            />
          </div>
        </div>

        {/* CTA */}
        {variant === 'public' && (
          <button
            onClick={() => !isFull && !registered && onRegister?.(event.id)}
            disabled={isFull || registered}
            className={`mt-1 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              registered
                ? 'bg-emerald-50 text-emerald-600 cursor-default'
                : isFull
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-primary-500 text-white hover:bg-primary-600 hover:shadow-glow-sm active:scale-[0.98]'
            }`}
          >
            {registered
              ? <><CheckCircle size={15} /> Déjà inscrit</>
              : isFull
              ? 'Liste d\'attente'
              : <>S'inscrire <ArrowRight size={14} /></>}
          </button>
        )}

        {variant === 'dashboard' && (
          <div className="mt-1 flex gap-2">
            <button className="flex-1 py-2 rounded-xl text-xs font-semibold border border-primary-200 text-primary-600 hover:bg-primary-50 transition-colors">
              Modifier
            </button>
            <button className="flex-1 py-2 rounded-xl text-xs font-semibold border border-red-200 text-red-500 hover:bg-red-50 transition-colors">
              Supprimer
            </button>
          </div>
        )}
      </div>
    </article>
  );
};

export default EventCard;
