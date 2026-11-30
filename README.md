# Tony Cseresznyak

Développeur full-stack junior, le front est mon terrain de jeu.

Ce dépôt, c'est mon portfolio : une seule page, en français, qui se lit comme un carnet de notes. Des annotations manuscrites, des étagères de jeux et de mangas, une mascotte qui suit le curseur.

[Portfolio](https://tony-cseresznyak.vercel.app) · [CV (PDF)](public/CV_Tony_Cseresznyak_Developpeur_Full_Stack.pdf) · [LinkedIn](https://www.linkedin.com/in/tony-cseresznyak/) · [GitHub](https://github.com/TonyCse)

## Ce qu'il y a sur la page

- **Accueil** : qui je suis, mon CV, mes liens. Touche `C` n'importe où pour copier mon adresse.
- **Parcours** : expériences et formations.
- **Projets** : filtres par onglet, vue cartes ou liste, miniatures claires et sombres, agrandissement au clic.
- **Stack** : les outils que j'utilise, avec leurs logos.
- **Étagères** : mes jeux et mes mangas, en tranches à ouvrir.
- **GitHub** : mes contributions sur 12 mois et mes langages.
- **Contact** : le message arrive directement, on en parle.

Le thème clair et sombre se bascule avec une sphère qui part du bouton. La mascotte se masque depuis le footer, et se prend à la souris si l'envie vous prend.

## Lancer en local

Il faut Node.js 20 ou plus récent.

```bash
npm install
npm run dev
```

Puis ouvre [http://localhost:3000](http://localhost:3000).

## Variables d'environnement

Copie `.env.example` en `.env.local` :

- `GITHUB_TOKEN` : un token GitHub en lecture seule. Sans lui, la section GitHub affiche le relevé figé dans `data/github-snapshot.ts`.
- `SITE_URL` : l'adresse publique du site, pour les aperçus de lien.

## Scripts

- `npm run dev` : serveur de développement
- `npm run build` : build de production
- `npm run start` : lance le build
- `npm run lint` : vérification du code

## Où sont les choses

- `data/` : le contenu (projets, expériences, stack, jeux, mangas). Pour ajouter un projet, c'est là.
- `components/` : les sections de la page.
- `components/mascot/` : la mascotte.
- `public/` : images, miniatures, logos, CV.

---

conçu par Tony
