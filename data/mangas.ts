export type MangaStyle = "ink" | "paper" | "acc" | "hatch";

export type Manga = {
  /** Titre affiché sur la tranche et la couverture. */
  title: string;
  /** Numéro de volume, affiché en bas de la tranche. */
  volume: string;
  /** Largeur de la tranche, en px. */
  width: number;
  /** Hauteur de la tranche, en px. */
  height: number;
  /** Couleur de la tranche, quand elle n'a pas de tranche réelle. */
  style: MangaStyle;
  /** Tranche réelle, dans public/mangas/. Remplace la tranche stylisée. */
  spineImage?: string;
  /** Couverture réelle, dans public/mangas/. */
  image?: string;
  /** Largeur / hauteur de la couverture. Sans valeur : 0,68. */
  coverRatio?: number;
  /** Tranche penchée de 9°, comme sur la maquette. */
  tilted?: boolean;
};

export const mangas: Manga[] = [
  {
    title: "One Piece",
    volume: "62",
    width: 30,
    height: 300,
    style: "ink",
    image: "/mangas/one-piece-62-cover.jpg",
    coverRatio: 0.648,
  },
  {
    title: "Kingdom",
    volume: "01",
    width: 26,
    height: 300,
    style: "paper",
    spineImage: "/mangas/kingdom-01-spine.jpg",
    image: "/mangas/kingdom-01-cover.jpg",
    coverRatio: 0.7,
  },
  {
    title: "Dandadan",
    volume: "20",
    width: 22,
    height: 300,
    style: "acc",
    spineImage: "/mangas/dandadan-20-spine.jpg",
    image: "/mangas/dandadan-20-cover.jpg",
    coverRatio: 0.672,
  },
  {
    title: "Bonne nuit Punpun",
    volume: "01",
    width: 26,
    height: 300,
    style: "hatch",
    image: "/mangas/punpun-01-cover.jpg",
    coverRatio: 0.709,
  },
  {
    title: "Jujutsu Kaisen",
    volume: "04",
    width: 28,
    height: 300,
    style: "ink",
    image: "/mangas/jujutsu-kaisen-04-cover.jpg",
    coverRatio: 0.667,
  },
];
