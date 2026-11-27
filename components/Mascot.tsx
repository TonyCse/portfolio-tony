import Image from "next/image";

/* Mascotte du hero : neutre au repos, expression « wow » au survol. */
export default function Mascot() {
  return (
    <div className="mascot group relative flex h-[136px] w-[136px] shrink-0 items-end justify-center">
      <Image
        src="/mascots/neutral.png"
        alt="Mascotte de Tony : chignon, lunettes rondes, barbe, sweat gris"
        width={136}
        height={124}
        priority
        className="block drop-shadow-[0_6px_10px_rgba(0,0,0,0.18)] group-hover:hidden"
      />
      <Image
        src="/mascots/wow.png"
        alt=""
        aria-hidden="true"
        width={136}
        height={136}
        className="hidden drop-shadow-[0_6px_10px_rgba(0,0,0,0.18)] group-hover:block"
      />
    </div>
  );
}
