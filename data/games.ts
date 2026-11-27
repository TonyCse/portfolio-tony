export type Platform = "Switch" | "PS5" | "PC";

/** Couleur du corps de la boîte : blanc, encre, hachuré, accent ou papier. */
export type GameBody = "white" | "ink" | "hatch" | "acc" | "paper";

export type Game = {
  /** Titre affiché sur la tranche et la jaquette. */
  title: string;
  platform: Platform;
  body: GameBody;
  /** Boîte penchée de 8°, comme sur la maquette. */
  tilted?: boolean;
  /** Tranche réelle de la jaquette, dans public/games/. Remplace le bandeau et le titre. */
  image?: string;
  /** Devant de la jaquette, affiché à l'ouverture (proportions réelles). */
  front?: string;
  /** Largeur / hauteur de la tranche réelle. Sans valeur : 0,08. */
  spineRatio?: number;
  /** Largeur / hauteur du devant. Sans valeur : 0,61. */
  coverRatio?: number;
};

export const games: Game[] = [
  {
    title: "GTA VI",
    platform: "PS5",
    body: "white",
    image: "/games/gta6-ps5-spine.jpg",
    front: "/games/gta6-ps5-cover.jpg",
    spineRatio: 0.081,
    coverRatio: 0.804,
  },
  {
    title: "Cyberpunk 2077",
    platform: "PS5",
    body: "white",
    image: "/games/cyberpunk-ps5-spine.jpg",
    front: "/games/cyberpunk-ps5-cover.jpg",
    spineRatio: 0.081,
    coverRatio: 0.803,
  },
  {
    title: "Marvel's Spider-Man 2",
    platform: "PS5",
    body: "white",
    image: "/games/spiderman2-ps5-spine.jpg",
    front: "/games/spiderman2-ps5-cover.jpg",
    spineRatio: 0.088,
    coverRatio: 0.796,
  },
  {
    title: "Pokémon Legends: Arceus",
    platform: "Switch",
    body: "white",
    image: "/games/pokemon-arceus-switch-spine.jpg",
    front: "/games/pokemon-arceus-switch-cover.jpg",
    spineRatio: 0.076,
    coverRatio: 0.622,
  },
  {
    title: "Pikmin 4",
    platform: "Switch",
    body: "white",
    image: "/games/pikmin4-switch-spine.jpg",
    front: "/games/pikmin4-switch-cover.jpg",
    spineRatio: 0.076,
    coverRatio: 0.612,
  },
  {
    title: "League of Legends",
    platform: "PC",
    body: "white",
    front: "/games/lol-pc-cover.jpg",
    coverRatio: 0.75,
  },
  {
    title: "Dofus",
    platform: "PC",
    body: "white",
    front: "/games/dofus-pc-cover.jpg",
    coverRatio: 0.732,
  },
];
