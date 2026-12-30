# Vitrine YAFABiz Digital : section Réalisations

Le site https://yafabizdigital.vercel.app est envoyé à Vercel depuis l'ordinateur, sans GitHub. Ce dossier garde les fichiers ajoutés le 30 déc. 2026 :

- `public/media/*-accueil.webp` : captures réelles de Leeral, LifeTrack 365 et Ayascope
- `public/media/sigmi-demo.webp` : vrai écran de SIGMI, données entièrement fictives (l'ancienne `sigmi-dashboard.webp` est retirée)
- `src/components/offre/Showcase.tsx` : la section Réalisations
- `src/app/layout.tsx` : polices installées avec le site (la lecture de Google Fonts par Next.js 15.5.28 faisait échouer la construction)

Avant le prochain envoi depuis l'ordinateur, copier ces fichiers dans le dossier du site, sinon les trois projets disparaîtront.

Puis installer les polices : `npm install @fontsource/poppins@6.0.0 @fontsource/montserrat@6.0.2 @fontsource/kaushan-script@6.0.0`
