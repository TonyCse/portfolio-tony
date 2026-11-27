export type MangaStyle = "ink" | "paper" | "acc" | "hatch";

export type Manga = {
  /** Titre affiché sur la tranche. « [titre] » tant qu'il n'est pas rempli. */
  title: string;
  /** Numéro de volume, affiché en bas de la tranche. */
  volume: string;
  /** Largeur et hauteur de la tranche, en px (26 à 34 de large, 132 à 156 de haut). */
  width: number;
  height: number;
  style: MangaStyle;
  /** Tranche penchée de 9°, comme sur la maquette. */
  tilted?: boolean;
};

export const mangas: Manga[] = [
  { title: "[titre]", volume: "01", width: 30, height: 150, style: "ink" },
  { title: "[titre]", volume: "02", width: 26, height: 138, style: "paper" },
  { title: "[titre]", volume: "03", width: 34, height: 156, style: "acc" },
  { title: "[titre]", volume: "04", width: 28, height: 144, style: "hatch" },
  { title: "[titre]", volume: "05", width: 30, height: 150, style: "ink" },
  { title: "[titre]", volume: "06", width: 26, height: 132, style: "paper" },
  { title: "[titre]", volume: "07", width: 30, height: 146, style: "ink" },
  { title: "[titre]", volume: "08", width: 28, height: 140, style: "paper", tilted: true },
];
