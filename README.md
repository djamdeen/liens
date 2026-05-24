# Application — Link in Bio

Sources de la page [djamdeen.github.io/links](https://djamdeen.github.io/links/).  
Présentation générale du projet : [README à la racine du dépôt](../README.md).

## Prérequis

- Node.js 18+
- npm

## Commandes

```bash
npm install      # installer les dépendances
npm run dev      # serveur de développement (port 3000)
npm run build    # build de production → dist/
npm run lint     # vérification TypeScript
npm run preview  # prévisualiser le build
```

## Architecture

```
src/
├── App.tsx              # mise en page et contenu principal
├── data.ts              # liste des liens (titres, URLs, icônes)
├── index.css            # thème Tailwind et polices
├── main.tsx             # point d’entrée React
├── assets/
│   ├── logo.png         # photo de profil
│   └── banner.png       # image d’en-tête
└── components/
    ├── LinkButton.tsx   # bouton de lien
    └── XIcon.tsx        # icône X (Twitter)
```

## Personnalisation

| Modifier | Fichier |
|----------|---------|
| Liens et réseaux | `src/data.ts` |
| Textes, badges, citation | `src/App.tsx` |
| Couleurs et polices | `src/index.css` |
| Logo | `src/assets/logo.png` |
| Bannière | `src/assets/banner.png` |
| Favicon | `public/favicon.png` |

Les images dans `src/assets/` sont importées par Vite et optimisées au build. Le favicon est servi depuis `public/`.

## Configuration

- **`vite.config.ts`** — chemin de base `/links/` en production (nom du dépôt GitHub).
- **`src/data.ts`** — constante `SITE_URL` pour le lien « page » dans la liste.

## Stack

React 19 · TypeScript · Vite 6 · Tailwind CSS v4 · lucide-react
