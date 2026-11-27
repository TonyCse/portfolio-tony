import { createContext } from "react";

/* Une seule tranche ouverte à la fois dans une étagère : l'identifiant de la tranche ouverte, ou null. */
export const ShelfContext = createContext<{
  active: string | null;
  setActive: (id: string | null) => void;
}>({ active: null, setActive: () => {} });
