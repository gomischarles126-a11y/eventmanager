import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { CalendarDays, Menu, X, LayoutDashboard, LogOut, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-xl shadow-soft border-b border-gray-100'
               : 'bg-white/60 backdrop-blur-lg'
    }`}>
      <div className="section-wrap">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-glow-sm group-hover:shadow-glow transition-shadow duration-300">
              <CalendarDays size={17} className="text-white" />
            </div>
            <span className="font-display font-bold text-[1.05rem] text-gray-900 leading-none">
              Event<span className="text-primary-500">Manager</span>
            </span>
          </Link>

          {/* ── Desktop nav ── */}
          <ul className="hidden md:flex items-center gap-1">
            {[['/', 'Accueil'], ['/#events', 'Événements'], ['/#about', 'À propos']].map(([href, label]) => (
              <li key={label}>
                <a href={href}
                  className="px-3.5 py-2 rounded-xl text-sm font-medium text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200">
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* ── Desktop actions ── */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="btn-ghost text-xs">
                  <LayoutDashboard size={15} /> Dashboard
                </Link>
                <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
                  <img src={user?.avatarUrl} alt="" className="w-7 h-7 rounded-lg border border-gray-200 bg-gray-100" />
                  <button onClick={handleLogout} className="btn-ghost text-xs text-red-500 hover:bg-red-50 hover:text-red-600">
                    <LogOut size={14} /> Déco
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login"    className="btn-ghost"><LogIn size={15} /> Connexion</Link>
                <Link to="/register" className="btn-primary"><UserPlus size={15} /> S'inscrire</Link>
              </>
            )}
          </div>

          {/* ── Burger ── */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-primary-50 text-gray-700 hover:text-primary-600 transition-colors"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white animate-fade-in">
          <div className="section-wrap py-4 flex flex-col gap-1">
            {[['/#events','Événements'], ['/#about','À propos']].map(([href, label]) => (
              <a key={label} href={href} onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                {label}
              </a>
            ))}
            <div className="border-t border-gray-100 my-2" />
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 flex items-center gap-2">
                  <LayoutDashboard size={16} /> Dashboard
                </Link>
                <button onClick={handleLogout} className="px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 text-left flex items-center gap-2">
                  <LogOut size={16} /> Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link to="/login"    className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">Connexion</Link>
                <Link to="/register" className="btn-primary mt-1 w-full justify-center">S'inscrire gratuitement</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
