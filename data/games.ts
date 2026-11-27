export type Platform = "Switch" | "PS5" | "PC";

/** Couleur du corps de la boîte : blanc, encre, hachuré, accent ou papier. */
export type GameBody = "white" | "ink" | "hatch" | "acc" | "paper";

export type Game = {
  /** Titre affiché sur la tranche. « [jeu] » tant que le titre n'est pas rempli. */
  title: string;
  platform: Platform;
  body: GameBody;
  /** Boîte penchée de 8°, comme sur la maquette. */
  tilted?: boolean;
};

export const games: Game[] = [
  { title: "[jeu]", platform: "PS5", body: "ink" },
  { title: "[jeu]", platform: "PS5", body: "hatch" },
  { title: "[jeu]", platform: "Switch", body: "white" },
  { title: "Revolution Idle", platform: "PC", body: "paper" },
  { title: "[jeu]", platform: "Switch", body: "white" },
  { title: "[jeu]", platform: "PS5", body: "acc" },
  { title: "[jeu]", platform: "PC", body: "ink" },
  { title: "[jeu]", platform: "Switch", body: "white", tilted: true },
];
