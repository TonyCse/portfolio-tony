# Portfolio Tony Cseresznyak — spec pour Claude Code

## 0. Ce que tu dois faire

Construire mon portfolio en reproduisant **fidèlement** la maquette fournie, en Next.js, prêt pour la prod et déployable sur Vercel.

Fichiers fournis à la racine du repo :

- `maquette-reference.html` : la maquette validée. Elle est écrite dans le format d'un outil de design : `<x-dc>`, `<sc-for>`, `<sc-if>` et `{{ }}` sont du templating. Le fichier sert de **référence visuelle et de styles**, pas de code à copier tel quel. Les couleurs, tailles, espacements, textes et SVG (bannière, flèches, icônes) qui y figurent font foi.
- `public/mascot-neutral.png` et `public/mascot-wow.png` : la mascotte, en sticker PNG transparent avec contour blanc. Déplace-les dans `public/` s'ils n'y sont pas.

Règles :

- N'invente aucun contenu. Les textes sont donnés plus bas, mot pour mot. Les placeholders entre crochets (`[jeu]`, `[titre]`, `[ capture X ]`) restent visibles tant que je ne les ai pas remplis.
- N'ajoute pas d'autres dépendances que celles listées sans me demander.
- Travaille étape par étape (§ 12) et commite à la fin de chaque étape.
- Ne déploie pas sans me demander.

## 1. Stack

- Next.js (App Router, dernière version stable), TypeScript strict, ESLint
- Tailwind CSS (v4), avec les couleurs du thème en variables CSS
- `next-themes` : thème clair/sombre avec la classe `dark` sur `<html>`, `defaultTheme="system"`
- `geist` (Geist + Geist Mono via `geist/font`) et `next/font/google` pour **Caveat** (500, 600)
- `react-icons` (`react-icons/si`, Simple Icons) pour les logos de la stack
- Pas de librairie de composants ni de librairie d'animation : CSS pur
- Déploiement : Vercel

## 2. Arborescence attendue

```
app/
  layout.tsx          // fonts, ThemeProvider, metadata, lang="fr"
  page.tsx            // assemble les sections
  globals.css         // tokens, fond à points, keyframes, classes utilitaires
components/
  Header.tsx  ThemeToggle.tsx  Banner.tsx  Hero.tsx  Mascot.tsx  CopyEmail.tsx
  Note.tsx            // la flèche annotée (composant clé)
  SectionLabel.tsx  SectionDivider.tsx  Chip.tsx  Card.tsx  Button.tsx
  Stack.tsx  Experience.tsx  Projects.tsx  GitHubSection.tsx  ContributionGraph.tsx
  Shelf.tsx  GameSpine.tsx  MangaSpine.tsx  Contact.tsx  Footer.tsx
lib/
  github.ts           // fetch GraphQL + calculs + fallback
data/
  site.ts  stack.ts  experience.ts  projects.ts  games.ts  mangas.ts  github-snapshot.ts
public/
  mascot-neutral.png  mascot-wow.png  cv-tony-cseresznyak.pdf (à venir)  projects/*.webp (à venir)
```

Tout le contenu vit dans `data/*.ts`, typé, pour que je puisse le modifier sans toucher aux composants.

## 3. Design tokens

### Couleurs

| Token | Clair | Sombre |
|---|---|---|
| `--bg` | `#F5F5F2` | `#0B0B0C` |
| `--paper` | `#FFFFFF` | `#151516` |
| `--ink` | `#121212` | `#EDEDE9` |
| `--muted` | `#5E5E59` | `#A3A39D` |
| `--line` | `#E1E1DB` | `#29292B` |
| `--dot` | `#D2D2CB` | `#252527` |
| `--hatch` | `#E4E4DE` | `#1E1E20` |
| `--acc` (accent) | `#F2B705` | `#F2B705` |

- Les pastilles de statut sont vertes (`#1F9D55`) pour « en ligne », orange (`#D98E04`) pour « en cours », et en `--muted` pour « outil interne ».
- L'accent ne sert que dans 5 cas : le trait sous « vivantes », le petit carré devant les intitulés de section, TypeScript dans la barre des langages, les fenêtres allumées la nuit dans la bannière, et une tranche par étagère.
- Le fond de page est fait de points : `radial-gradient(var(--dot) 1px, transparent 1.3px)` en `20px 20px`. La colonne centrale, elle, a un fond plein `--bg`.
- La texture hachurée est `repeating-linear-gradient(-45deg, var(--hatch) 0 1px, transparent 1px 10px)`.

### Typo

- **Geist** pour le texte courant : 400, 500, 600 et 700.
- **Geist Mono** pour les labels, chips, dates et liens secondaires : 400 et 500.
- **Caveat** pour les notes manuscrites : 600, 23px, interligne 1.05.
- Échelle :
  - h1 : 44px, interligne 1.1, 600, letter-spacing -0.035em (32px sur mobile)
  - nom : 28px, 600
  - h2 du contact : 30px
  - titres de cartes : 17px (19px pour la carte vedette)
  - texte : 16px, interligne 1.65
  - textes secondaires : 14 à 14.5px
  - labels mono : 11 à 13px

### Mise en page

- La colonne fait au maximum 760px, centrée, avec une bordure gauche et droite `1px var(--line)`. La page a 16px de padding latéral.
- Les sections ont 48px de padding vertical et 32px horizontal.
- Le séparateur entre sections est un trait `1px dashed var(--line)` avec un `+` en Geist Mono à chaque extrémité, posé sur les bordures de la colonne.
- Rayons :
  - cartes : 14px
  - boutons : 10px
  - chips : 7px
  - tuiles logo : 10px
  - carrés monogrammes : 5px
- Boutons :
  - hauteur minimum 44px, padding 0 18px, Geist 500 14px
  - variante « ink » : fond `--ink`, texte `--bg`
  - variante normale : fond `--paper`, bordure `--line`
- Chip : Geist Mono 12px, padding 7px 10px, bordure `--line`, fond `--paper`.
- Intitulé de section, par exemple `projets / 05` : un carré 7×7 en `--acc`, puis le texte en Geist Mono 500 13px `--muted`, en minuscules.

## 4. Composant `Note` : la flèche annotée (élément signature)

Il s'agit d'un texte manuscrit placé **hors de la colonne**, dans la marge, avec une flèche dessinée qui pointe vers l'élément commenté.

- Props : `side: 'left' | 'right'`, `arrow: 'down' | 'up' | 'curl'`, `top: number`, `inset?: boolean`, `children`.
- Desktop (`min-width: 1260px`) :
  - position `absolute` dans le parent (qui est `relative`), largeur 200px, couleur `--muted`
  - `side="right"` : `left: calc(100% + 34px)`
  - `side="left"` : `right: calc(100% + 34px)` et `text-align: right`
  - `inset` vaut true quand le parent est dans la zone de contenu (padding 32px) : l'écart passe à 66px pour sortir de la colonne.
- En dessous de 1260px : la note passe en `static`, au-dessus de l'élément, alignée à gauche, en 21px. Le SVG est masqué. La note « clique ! » est entièrement masquée.
- SVG des flèches : trait `currentColor`, épaisseur 2, extrémités et jonctions arrondies, fill none.
  - `down` (`viewBox 0 0 84 46`, 84×46) : `M80 6C58 2 24 10 12 36` et la pointe `M7 24L12 36L23 30`
  - `up` (`viewBox 0 0 84 46`) : `M80 40C60 44 26 36 12 12` et la pointe `M9 25L12 12L24 17`
  - `curl` (`viewBox 0 0 76 36`, 76×36, en ligne avec le texte) : `M72 22C60 32 44 28 46 17C48 7 61 11 55 21C48 32 24 31 6 16` et la pointe `M6 16L18 15M6 16L9 28`
  - Côté `left` : le SVG est retourné avec `transform: scaleX(-1)` et `margin-left: auto`.
- **Règle d'alternance** : en descendant la page, les notes alternent droite / gauche, dans cet ordre exact :

| # | Section | Côté | Flèche | top | Texte |
|---|---|---|---|---|---|
| 1 | Header (bouton thème) | droite | curl | 22 | clique ! |
| 2 | Profil (mascotte) | gauche | down | 20 | c'est moi. |
| 3 | Stack | droite | down | 60 | ce que j'ouvre tous les matins |
| 4 | Parcours, entrée Ministère (inset) | gauche | down | -6 | oui, j'ai gardé des serveurs avant d'en déployer |
| 5 | Projets, carte BiblioTech (inset) | droite | down | 60 | mon petit dernier. l'étagère est en 3D, allez voir |
| 6 | GitHub, carte du graphe (inset) | gauche | down | 40 | branché en direct sur l'API GitHub |
| 7 | Vidéothèque (inset) | droite | down | 70 | les jeux qui m'ont volé le plus d'heures |
| 8 | Mangathèque (inset) | gauche | down | 70 | les mangas que je relis en boucle |
| 9 | Contact (boutons) | droite | up | 286 | le bouton le plus important de la page |

## 5. Sections, dans l'ordre, avec le contenu exact

### 5.1 Header

- À gauche, un lien vers `#top` : mascotte neutre en 36px, « tony » en Geist 600 15px, puis « / portfolio » en mono `--muted`.
- À droite, la nav : Projets (`#projets`), Parcours (`#parcours`), Contact (`#contact`), puis le bouton thème. C'est un bouton carré de 44px avec une icône lune en clair et soleil en sombre, en SVG trait. Il a `aria-label="Changer de thème"`.

### 5.2 Bannière animée (`Banner.tsx`)

- Hauteur 150px, fond `--paper`, bordure basse `--line`, `overflow: hidden`.
- Un SVG `viewBox="0 0 760 150"`, `preserveAspectRatio="xMidYMax slice"`, en position absolue sur toute la bannière. **Reprends le SVG de `maquette-reference.html`** : toits de Paris (toits plats, mansardés avec lucarnes, en pente), tour Eiffel au trait, ligne de sol, nuages, avion en papier, soleil, lune, étoiles et fenêtres.
- Style des formes : remplissage `--paper`, trait `--ink` de 1.5. Fenêtres : 5×7, trait `--muted` de 1.
- Animations en CSS pur :
  - 3 nuages en `drift`, de `translateX(-140px)` à `translateX(900px)`, en linéaire infini sur 80s, 110s et 140s, avec des délais négatifs.
  - L'avion en `fly` sur 18s, avec trois étapes : `translate(-60px,78px) rotate(-10deg)`, puis `translate(330px,30px) rotate(-2deg)`, puis `translate(860px,64px) rotate(6deg)`.
  - Les rayons du soleil en `spin` sur 40s, avec `transform-box: fill-box` et `transform-origin: center`.
  - Les étoiles en `tw` (opacité 0.2 à 50 %) sur 3s, avec des délais décalés.
- Jour et nuit **en CSS, sans JS**, pour éviter les décalages d'hydratation :
  - Thème clair : soleil visible, étoiles et lune masquées.
  - Thème `.dark` : lune et étoiles visibles, soleil masqué. Les fenêtres sont pleines en `--acc`. Une partie clignote (`steps(2, jump-none)` sur 7s, délais aléatoires mais fixés dans le code). Une autre partie reste éteinte (trait `--line`).
- Avec `prefers-reduced-motion: reduce`, toutes les animations sont coupées.

### 5.3 Profil et hero

- La mascotte fait 136px et chevauche la bannière (`margin-top: -66px`), avec `drop-shadow(0 6px 10px rgba(0,0,0,.18))`.
  - C'est un `<button>` avec `aria-label="Changer l'expression de la mascotte"`. Au clic, il alterne entre `mascot-neutral.png` et `mascot-wow.png`.
  - Au survol : `rotate(-5deg) scale(1.04)`. Utilise `next/image`.
- À côté, le nom « Tony Cseresznyak ». En dessous : « Développeur front-end · » puis « Paris — mobile partout » en mono.
- h1 : « Je construis des interfaces nettes, rapides et un peu **vivantes**. »
  - « vivantes » est souligné par un trait SVG à main levée, en `--acc`, épaisseur 5 : `viewBox 0 0 200 16`, path `M3 10C50 3 120 2 197 8`, positionné sous le mot.
- Paragraphe 1 : « Développeur full-stack junior, le front est mon terrain de jeu. Deux ans en agence digitale chez **Spider-VO** à enchaîner sites vitrines et sites premium animés avec GSAP — et à outiller l'équipe quand ça manquait. »
- Paragraphe 2 : « Je cherche une alternance pour un **Master 2 Expert en SI & sécurité** (Cloud Campus), sur un poste orienté front. »
- Boutons :
  - « Mon CV » en variante ink, avec une icône téléchargement, vers `/cv-tony-cseresznyak.pdf`
  - « Voir les projets » vers `#projets`
  - « Me contacter » vers `#contact`
- Ligne e-mail en mono : `tonycseresznyak@hotmail.com`, suivie d'un bouton « copier ». Le bouton copie l'adresse dans le presse-papier et affiche « copié ! » pendant 1,6 s.

### 5.4 Stack : `stack / outils`

Grille de deux colonnes : une colonne de labels de 130px en mono `--muted`, puis les chips. Chaque chip commence par le logo de la techno : l'icône Simple Icons en 14px, en `currentColor`. Si une icône n'existe pas dans la version installée de `react-icons/si`, mets à la place le carré monogramme de la maquette : 18×18, fond `--ink`, deux lettres en mono 700 8px. Vérifie que chaque import existe avant de l'utiliser.

| Ligne | Éléments |
|---|---|
| FRONT | React, Next.js, Vue.js, Angular, Tailwind CSS, Sass, GSAP, Vuetify, Bootstrap |
| LANGAGES | TypeScript, JavaScript, HTML, CSS |
| BACK & DATA | Prisma, PostgreSQL · Neon, NextAuth, Zod |
| OUTILS | Git · GitHub Actions, Vercel, WordPress, Lighthouse |
| IA | Claude Code, Claude, ChatGPT, Codex, Gemini |

### 5.5 Parcours : `parcours / 03`

Chaque entrée comporte une tuile de 44px avec des initiales (SV, HB, MF), le titre du poste, puis l'entreprise et les dates en mono.

1. **Développeur full-stack — alternance** · Spider-VO · pôle agence digitale, secteur automobile · `2024 — 2026`
   - Intégration en autonomie de près de 50 sites vitrines, de la maquette à la mise en ligne.
   - Création, à mon initiative, d'un page builder à base de composants : **−70 % sur le temps d'intégration**.
   - Performances optimisées : Lighthouse de 50 à 80.
   - Sites vitrines et premium animés avec GSAP — liens vers agencycar.fr, boleed.fr et cofia.pro.
2. **Développeur front-end — stage 6 mois** · Habiteo · proptech immobilier · `2022 — 2023`
   - Évolutions d'interface sur 2 applications web en Vue.js, Vuetify et TypeScript : 3 à 5 tickets Jira par semaine, en autonomie.
3. **Agent de sécurité** · Ministère des Finances · data center · `2017 — 2022`
   - Avant le code : la sécurité physique d'un data center.

Sous les entrées, une carte « FORMATION » :

- **Bac+4 Développeur web full stack** · Cloud Campus, en alternance — diplôme obtenu avec GLHF · `2024 — 2026`
- **Bac+2 Développeur web full stack** · OpenClassrooms · `2021 — 2022`

### 5.6 Projets : `projets / 05`

En haut à droite, un lien « tout voir → ». Les projets sont sur une grille de 2 colonnes, avec BiblioTech en carte vedette sur toute la largeur (capture en 21/8). Les autres cartes ont une capture en 16/10 (placeholder hachuré « [ capture X ] » tant que l'image manque), puis le titre, le statut, la description, les chips et les liens en mono.

| Projet | Statut | Description | Chips | Liens |
|---|---|---|---|---|
| **BiblioTech** (vedette) | en ligne | La bibliothèque des talents tech : chaque profil est un livre rangé sur une étagère en 3D, à prendre, ouvrir et feuilleter. Tu envoies ton CV, Gemini remplit le profil. | Next.js, Three.js, Gemini | site → https://www.bibliotech-app.com/ |
| **GLHF** | en ligne | Plateforme esports pour créer, gérer et rejoindre des tournois en ligne. Mon projet de fin d'études. | Brackets, Abonnements, Dashboard admin | site → https://www.gl-hf.site/ · présentation → https://presentation-glhf.vercel.app/ · code → https://github.com/TonyCse/GLHF |
| **Desk'lib** | en cours | Outil interne de réservation de bureaux en flex office : on choisit sa place sur un plan d'étage interactif. | Angular, Angular CDK, Tailwind CSS | code → https://github.com/TonyCse/desklib |
| **Pokédex** | en ligne | La première génération en Vue.js : les 151 premiers Pokémon en grille, avec sprite, numéro et types. | Vue.js, PokeAPI | site → https://pokedex-tony-cseresznyak.vercel.app/ · code → https://github.com/TonyCse/Pokedex · démo → https://www.youtube.com/watch?v=WTIMYAG9bks |
| **Page builder** | outil interne | La bibliothèque de composants réutilisables créée pour l'équipe Spider-VO : −70 % sur le temps d'intégration des sites. | Composants, Outillage | aucun |

### 5.7 GitHub : `github / TonyCse`

En haut à droite, un lien « voir le profil ↗ » vers https://github.com/TonyCse. La section est un **Server Component** dont les données viennent de `lib/github.ts` (§ 6).

- **Carte du graphe**
  - En haut : « {total} contributions » puis « sur les 12 derniers mois », et à droite « relevé du {date} » en mono.
  - Le graphe : 7 lignes × 53 semaines, en `grid-auto-flow: column`, cases carrées de 2px de rayon avec 3px d'écart. Les noms de mois en français abrégé (janv., févr., mars, avr., mai, juin, juil., août, sept., oct., nov., déc.) s'affichent au-dessus de la première semaine de chaque mois.
  - Les niveaux 0 à 4 vont de `--hatch` à `--ink`, en passant par des mélanges `color-mix(in srgb, var(--ink) 30 % / 55 % / 78 %, var(--paper))`.
  - En bas à droite, une légende « moins ▢▢▢▢▢ plus ».
  - Le graphe a `role="img"` et un `aria-label` qui résume les chiffres. Sur mobile, il défile horizontalement avec `min-width: 600px`.
- **4 tuiles** : dépôts publics, contributions sur l'année, jours actifs, record en un jour.
- **Deux cartes côte à côte** :
  - **Langages** : une barre empilée qui montre le langage principal de chaque dépôt, avec CSS et SCSS regroupés, PHP et Python regroupés dans « autres », TypeScript en `--acc` et les autres en nuances d'encre. La légende est sur 2 colonnes, avec le nombre de dépôts par langage.
  - **Dernière activité** : les 3 dépôts poussés le plus récemment (hors dépôt `TonyCse` du README), avec le nom, le langage et la date courte en français, chacun en lien.

### 5.8 À côté : `à côté / 02`

Deux cartes « étagère » l'une sous l'autre. Chacune a un titre et un sous-titre en mono à droite, une rangée d'objets alignés en bas, puis une planche de 8px en `--ink` sur toute la largeur.

- **Vidéothèque** (sous-titre « switch · ps5 · pc ») : des tranches de boîtes de jeu, avec un bandeau de 36px en haut et du texte vertical (`writing-mode: vertical-rl`).
  - Les couleurs des bandeaux sont fixes, pas thématisées. Pas de logos officiels : le nom de la plateforme est écrit en texte simple.

    | Plateforme | Bandeau | Texte | Tranche |
    |---|---|---|---|
    | Switch | `#D7262C` | « SWITCH » en blanc | 27×170, blanche |
    | PS5 | `#FFFFFF` | « PS5 » en `#121212` | 34×172, corps en ink, hachuré ou accent |
    | PC | `#121212` | « PC » en blanc | 38×186 |

  - Les jeux sont définis dans `data/games.ts` : `{ title, platform, body: 'white' | 'ink' | 'hatch' | 'acc' | 'paper', tilted? }`. Données initiales :
    1. PS5 `[jeu]` ink
    2. PS5 `[jeu]` hatch
    3. Switch `[jeu]`
    4. PC « Revolution Idle » paper
    5. Switch `[jeu]`
    6. PS5 `[jeu]` acc
    7. PC `[jeu]` ink
    8. Switch `[jeu]`, penchée (`rotate(8deg)`, origine en bas à gauche)
- **Mangathèque** (sous-titre « étagère / [à remplir] ») : 8 tranches de 26 à 34px de large et de 132 à 156px de haut, avec un titre vertical et un numéro de volume.
  - Les styles alternent entre ink plein, paper bordé, accent et hachuré. La dernière est penchée.
  - Les données sont dans `data/mangas.ts`, avec des titres `[titre]` pour l'instant.

### 5.9 Contact

Le contenu est centré :

- la mascotte « wow » en 96px ;
- h2 : « Tu as scrollé jusqu'ici ? » ;
- texte : « Alternance, CDI ou simple question : écris-moi, on en parle. » ;
- boutons :
  - « M'écrire » en variante ink, avec une icône mail, vers `mailto:tonycseresznyak@hotmail.com`
  - « LinkedIn ↗ » vers https://www.linkedin.com/in/tony-cseresznyak/
  - « GitHub ↗ » vers https://github.com/TonyCse
- **Pas de Malt.**

### 5.10 Footer

En mono 12px `--muted` : « conçu & codé à la main par Tony · {année} » à gauche, et « retour en haut ↑ » (vers `#top`) à droite.

## 6. Données GitHub (`lib/github.ts`)

- Requête à l'API GraphQL (`https://api.github.com/graphql`) avec `GITHUB_TOKEN`, un token fine-grained en lecture seule pour les données publiques. Mets la variable dans `.env.local` et dans les variables Vercel, et ajoute un `.env.example`.

```graphql
query ($login: String!) {
  user(login: $login) {
    repositories(privacy: PUBLIC, ownerAffiliations: OWNER, first: 100, orderBy: { field: PUSHED_AT, direction: DESC }) {
      totalCount
      nodes { name url pushedAt primaryLanguage { name } }
    }
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}
```

- `fetch` avec `next: { revalidate: 21600 }`, soit 6 h.
- `contributionLevel` donne `NONE`, `FIRST_QUARTILE`, `SECOND_QUARTILE`, `THIRD_QUARTILE` et `FOURTH_QUARTILE`, à convertir en niveaux 0 à 4.
- À calculer : le total, les jours actifs (count > 0), le record en un jour, les langages (§ 5.7) et les 3 derniers dépôts.
- **Fallback** : si le token manque ou si l'API échoue, utilise `data/github-snapshot.ts`, un relevé du 25 nov. 2026 :
  - 36 dépôts publics, 306 contributions, 40 jours actifs, record de 35 le 24 nov. 2026
  - langages : JavaScript 11, HTML 8, TypeScript 4, CSS 3, SCSS 1, Vue 3, PHP 2, Python 1
  - derniers dépôts : desklib (TypeScript, 25 nov.), GLHF (TypeScript, 14 août), Portfolio-React (JavaScript, 3 juil.)
  - pour les niveaux du calendrier, reprends la chaîne `LV` du script de `maquette-reference.html` : 368 jours à partir du dimanche 2025-11-23.
- Les types sont validés avec **Zod**.

## 7. Interactions

- Thème : `next-themes`. Pour éviter le flash et les décalages d'hydratation, l'icône du bouton s'affiche après le montage, et tout ce qui dépend du thème dans la bannière passe par CSS (`.dark ...`).
- Mascotte cliquable (client component), bouton copier l'e-mail (client component). Le reste est en Server Components.
- Défilement doux vers les ancres (`scroll-behavior: smooth`), avec `scroll-margin-top` sur les sections.
- Focus visibles sur tous les éléments interactifs, et des zones cliquables d'au moins 44px.

## 8. Responsive

- **≥ 1260px** : notes dans les marges.
- **< 1260px** : notes au-dessus de l'élément, sans flèche ; « clique ! » est masqué.
- **< 680px** :
  - plus de bordures de colonne ;
  - sections en padding 36px 20px ;
  - toutes les grilles sur une colonne ;
  - h1 en 32px ;
  - la ligne du profil passe à la ligne ;
  - les étagères défilent horizontalement.

## 9. SEO, accessibilité, perf

- `metadata` :
  - titre : « Tony Cseresznyak — Développeur front-end »
  - description courte, image Open Graph, `lang="fr"`
- `alt` sur les images : « Mascotte de Tony : chignon, lunettes rondes, barbe, sweat gris » pour la neutre, « Mascotte de Tony, l'air surpris » pour l'autre, et `alt=""` quand elle est décorative (header, contact). Les SVG décoratifs ont `aria-hidden`.
- Contraste AA dans les deux thèmes.
- Objectif Lighthouse ≥ 95 sur les quatre axes, en mobile et en desktop.

## 10. Placeholders à garder visibles

- Le CV : `public/cv-tony-cseresznyak.pdf`
- Les captures des projets : `public/projects/{bibliotech,glhf,desklib,pokedex,page-builder}.webp`. Tant qu'elles manquent, affiche le placeholder hachuré.
- Les titres des jeux et des mangas
- Le lien « tout voir »

## 11. Critères d'acceptation

- [ ] Le rendu desktop (1440px) en clair et en sombre correspond à `maquette-reference.html` : couleurs, espacements, typo, textes.
- [ ] Les 9 notes sont aux bons endroits et alternent droite / gauche.
- [ ] La bannière s'anime et passe jour / nuit avec le thème, sans flash au chargement.
- [ ] Le graphe GitHub fonctionne en live avec un token, et avec le snapshot sans token.
- [ ] `npm run build` et `npm run lint` passent sans erreur ni warning.
- [ ] La mise en page tient à 375px, à 768px et à 1440px.

## 12. Étapes

1. Montre-moi ton plan, puis initialise le projet (create-next-app avec TypeScript, Tailwind, App Router et ESLint) et installe `next-themes`, `geist`, `react-icons` et `zod`.
2. Tokens, `globals.css`, `layout.tsx` (fonts, ThemeProvider), coquille de la colonne et fond à points.
3. Composants de base : `Note`, `SectionLabel`, `SectionDivider`, `Chip`, `Card`, `Button`.
4. Header, bannière animée, profil et hero.
5. Stack, parcours, projets, avec leurs fichiers dans `data/`.
6. `lib/github.ts`, le snapshot et la section GitHub.
7. Étagères (vidéothèque, mangathèque), contact, footer.
8. Responsive, accessibilité, reduced motion, metadata.
9. Vérification : build, lint, Lighthouse, comparaison avec la maquette en clair et en sombre. Puis tu me donnes la liste de ce qui reste à fournir.
