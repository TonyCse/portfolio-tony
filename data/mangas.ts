export type MangaStyle = "ink" | "paper" | "acc" | "hatch";

/** Tranche dessinée : couleurs de fond et de texte, bandeaux optionnels en haut et en bas, texte de l'éditeur. */
export type SpineCode = {
  bg: string;
  text: string;
  /** Bandeau du haut et son texte (ex. « HONEN MANGA »). */
  band?: string;
  bandText?: string;
  /** Couleur du texte du bandeau du haut, pour le contraste (sans valeur : couleur du texte). */
  bandTextColor?: string;
  /** Bandeau du bas et son texte (ex. l'éditeur). */
  bottomBand?: string;
  bottomText?: string;
  bottomTextColor?: string;
  /** Taille du titre vertical, en px. */
  titleSize?: number;
};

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
  /** Tranche dessinée en code, aux couleurs de la couverture (quand il n'y a pas de tranche réelle). */
  spineCode?: SpineCode;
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
    spineCode: {
      bg: "#14292E",
      text: "#FFFFFF",
      band: "#6CC24A",
      bandText: "SHONEN MANGA",
      bandTextColor: "#121212",
      bottomBand: "#6CC24A",
      bottomText: "Glénat",
      bottomTextColor: "#121212",
      titleSize: 18,
    },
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
    spineCode: {
      bg: "#F7E23B",
      text: "#121212",
      bottomText: "BIG kana",
      bottomTextColor: "#121212",
      titleSize: 13,
    },
    coverRatio: 0.709,
  },
  {
    title: "Jujutsu Kaisen",
    volume: "04",
    width: 28,
    height: 300,
    style: "ink",
    image: "/mangas/jujutsu-kaisen-04-cover.jpg",
    spineCode: {
      bg: "#111111",
      text: "#FFFFFF",
      titleSize: 13,
    },
    coverRatio: 0.667,
  },
];
