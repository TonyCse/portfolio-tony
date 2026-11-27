import Image from "next/image";

/* Mascotte du hero : toujours l'expression « wow ». */
export default function Mascot() {
  return (
    <div className="flex h-[136px] w-[136px] shrink-0 items-end justify-center">
      <Image
        src="/mascots/wow.png"
        alt="Mascotte de Tony, l'air surpris"
        width={136}
        height={136}
        className="block drop-shadow-[0_6px_10px_rgba(0,0,0,0.18)]"
      />
    </div>
  );
}
