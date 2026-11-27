/* Préférence « masquer la mascotte », gardée dans localStorage. Toutes les lectures et écritures sont protégées. */

export const MASCOT_KEY = "mascot-hidden";
export const MASCOT_EVENT = "mascot:pref";

export function readHidden(): boolean {
  try {
    return window.localStorage.getItem(MASCOT_KEY) === "1";
  } catch {
    return false;
  }
}

export function writeHidden(hidden: boolean): void {
  try {
    window.localStorage.setItem(MASCOT_KEY, hidden ? "1" : "0");
  } catch {
    // Stockage indisponible (navigation privée, données bloquées) : la préférence vaut le temps de la page.
  }
}
