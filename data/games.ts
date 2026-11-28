export type Platform = "Switch" | "PS5" | "PS2" | "PC";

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

/* Ordre : PS5, puis Switch, PS2 et PC. */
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
    title: "Clair Obscur : Expedition 33",
    platform: "PS5",
    body: "white",
    image: "/games/clair-obscur-expedition-33-ps5-spine-v2.jpg",
    front: "/games/clair-obscur-expedition-33-ps5-cover-v2.jpg",
    spineRatio: 0.081,
    coverRatio: 0.804,
  },
  {
    title: "Horizon Zero Dawn Remastered",
    platform: "PS5",
    body: "white",
    image: "/games/horizon-zero-dawn-remastered-ps5-spine-v2.jpg",
    front: "/games/horizon-zero-dawn-remastered-ps5-cover-v2.jpg",
    spineRatio: 0.081,
    coverRatio: 0.804,
  },
  {
    title: "Ratchet & Clank : Rift Apart",
    platform: "PS5",
    body: "white",
    image: "/games/ratchet-clank-rift-apart-ps5-spine-v2.jpg",
    front: "/games/ratchet-clank-rift-apart-ps5-cover-v2.jpg",
    spineRatio: 0.081,
    coverRatio: 0.802,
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
    title: "Jak and Daxter : The Precursor Legacy",
    platform: "PS2",
    body: "white",
    image: "/games/jak-daxter-precursor-legacy-ps2-spine-v2.jpg",
    front: "/games/jak-daxter-precursor-legacy-ps2-cover-v2.jpg",
    spineRatio: 0.075,
    coverRatio: 0.709,
  },
  {
    title: "Jak II",
    platform: "PS2",
    body: "white",
    image: "/games/jak-2-ps2-spine-v2.jpg",
    front: "/games/jak-2-ps2-cover-v2.jpg",
    spineRatio: 0.084,
    coverRatio: 0.703,
  },
  {
    title: "Jak 3",
    platform: "PS2",
    body: "white",
    image: "/games/jak-3-ps2-spine-v2.jpg",
    front: "/games/jak-3-ps2-cover-v2.jpg",
    spineRatio: 0.075,
    coverRatio: 0.711,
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
