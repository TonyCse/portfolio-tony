import { games } from "@/data/games";
import { mangas } from "@/data/mangas";
import GameSpine from "./GameSpine";
import MangaSpine from "./MangaSpine";
import Note from "./Note";
import SectionLabel from "./SectionLabel";
import Shelf, { ShelfRow } from "./Shelf";

export default function Shelves() {
  return (
    <section id="a-cote" className="sec px-8 py-12 max-[680px]:px-5 max-[680px]:py-9">
      <div className="mb-6">
        <SectionLabel>à côté / 02</SectionLabel>
      </div>

      <div className="relative">
        <Note side="left" arrow="down" top={70} inset>
          les jeux qui m&apos;ont volé le plus d&apos;heures
        </Note>
        <Note side="right" arrow="down" top={70} inset>
          les mangas que je relis en boucle
        </Note>
        <Shelf title="Étagères" meta="jeux · mangas">
          <ShelfRow>
            {games.map((game, i) => (
              <GameSpine key={i} {...game} />
            ))}
            <div aria-hidden="true" className="w-8 shrink-0" />
            {mangas.map((manga) => (
              <MangaSpine key={manga.title} {...manga} />
            ))}
          </ShelfRow>
        </Shelf>
      </div>
    </section>
  );
}
