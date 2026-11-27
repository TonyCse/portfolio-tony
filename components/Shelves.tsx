import { games } from "@/data/games";
import { mangas } from "@/data/mangas";
import GameSpine from "./GameSpine";
import MangaSpine from "./MangaSpine";
import Note from "./Note";
import SectionLabel from "./SectionLabel";
import Shelf from "./Shelf";

export default function Shelves() {
  return (
    <section id="a-cote" className="sec px-8 py-12 max-[680px]:px-5 max-[680px]:py-9">
      <div className="mb-6">
        <SectionLabel>à côté / 02</SectionLabel>
      </div>

      <div className="flex flex-col gap-4">
        <div className="relative">
          <Note side="right" arrow="down" top={70} inset>
            les jeux qui m&apos;ont volé le plus d&apos;heures
          </Note>
          <Shelf title="Vidéothèque" meta="switch · ps5 · pc" rowGap="gap-[5px]">
            {games.map((game, i) => (
              <GameSpine key={i} {...game} />
            ))}
          </Shelf>
        </div>

        <div className="relative">
          <Note side="left" arrow="down" top={70} inset>
            les mangas que je relis en boucle
          </Note>
          <Shelf title="Mangathèque" meta="étagère / [à remplir]" rowGap="gap-1.5">
            {mangas.map((manga) => (
              <MangaSpine key={manga.volume} {...manga} />
            ))}
          </Shelf>
        </div>
      </div>
    </section>
  );
}
