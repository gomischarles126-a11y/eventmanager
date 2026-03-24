import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Mail, Phone, MapPin, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

const Footer: React.FC = () => (
  <footer className="bg-night-900 text-gray-500">
    <div className="section-wrap pt-16 pb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/5">

        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center">
              <CalendarDays size={19} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg text-white">
              Event<span className="text-primary-400">Manager</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-gray-500 max-w-xs mb-6">
            La plateforme de référence pour créer, gérer et promouvoir vos événements en Afrique de l'Ouest.
          </p>
          {/* Socials */}
          <div className="flex items-center gap-3">
            {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
              <a key={i} href="#"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-600 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-200">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <p className="font-display font-bold text-white text-xs uppercase tracking-widest mb-5">Navigation</p>
          <ul className="flex flex-col gap-3">
            {[['/','Accueil'],['/login','Connexion'],['/register','Inscription'],['/dashboard','Dashboard']].map(([p, l]) => (
              <li key={p}><Link to={p} className="text-sm text-gray-500 hover:text-primary-400 transition-colors duration-200">{l}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="font-display font-bold text-white text-xs uppercase tracking-widest mb-5">Contact</p>
          <ul className="flex flex-col gap-4">
            {[
              [Mail,   'contactmoi@eventmanager.sn'],
              [Phone,  '+221 70 686 12 29'],
              [MapPin, 'Dakar, Sénégal'],
            ].map(([Icon, text], i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-500">
                {React.createElement(Icon as React.ElementType, { size: 14, className: 'text-primary-400 mt-0.5 flex-shrink-0' })}
                <span>{text as string}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-gray-600">© {new Date().getFullYear()} EventManager. Tous droits réservés.</p>
        <div className="flex items-center gap-5">
          {['Confidentialité','CGU','Cookies'].map(l => (
            <a key={l} href="#" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">{l}</a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
