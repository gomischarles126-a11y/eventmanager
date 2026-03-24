# 🎉 EventManager — Application de Gestion d'Événements

Stack : **React 18 + TypeScript + Vite + Tailwind CSS v3**

---

## 🚀 Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev
# → http://localhost:5173

# 3. Build production
npm run build
```

---

## 🔐 Connexion de test (demo)
> N'importe quel **email valide** + **mot de passe ≥ 6 caractères**

---

## 🗂️ Structure

```
src/
├── components/
│   ├── Navbar.tsx        ← Navigation responsive (sticky + glassmorphism)
│   ├── Footer.tsx        ← Pied de page dark
│   ├── EventCard.tsx     ← Carte événement réutilisable (props: event, variant, registered)
│   ├── StatCard.tsx      ← Carte statistique (props: label, value, icon, color, trend)
│   └── Modal.tsx         ← Modal réutilisable (isOpen, onClose, title, size)
├── pages/
│   ├── LandingPage.tsx   ← Route "/"
│   ├── Login.tsx         ← Route "/login"
│   ├── Register.tsx      ← Route "/register"
│   ├── ResetPassword.tsx ← Route "/reset-password"
│   └── Dashboard.tsx     ← Route "/dashboard" (protégée)
├── context/
│   └── AuthContext.tsx   ← useState + useContext
├── data/
│   └── events.ts         ← Données mock (6 événements, 10 participants)
├── types/
│   └── index.ts          ← Interfaces TypeScript
├── App.tsx               ← Routing
├── main.tsx              ← Point d'entrée
└── index.css             ← Tailwind + composants custom
```

---

## 🎨 Charte graphique

| Token       | Valeur    | Usage                |
|-------------|-----------|----------------------|
| Primary 500 | `#6C63FF` | Couleur principale   |
| Accent 500  | `#FF6584` | Accents et CTA       |
| Night 900   | `#0d0b18` | Fond footer / panels |
| Font Display | Syne     | Titres               |
| Font Body   | DM Sans   | Corps de texte       |

---

## 🚀 Déploiement Vercel

```bash
# Option A — CLI
npm i -g vercel && vercel

# Option B — GitHub (recommandé)
# 1. git init && git push sur GitHub
# 2. Connecter le repo sur vercel.com
# 3. Framework Preset = Vite → Deploy ✓
```

Le fichier `vercel.json` est déjà configuré pour le routing SPA.
