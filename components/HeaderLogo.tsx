import Image from "next/image";

/* Logo du header : head.png, sans changement au survol ni au tap. */
export default function HeaderLogo() {
  return (
    <span className="flex h-9 w-9 shrink-0 items-end justify-center">
      <Image src="/mascots/head.png" alt="" width={36} height={36} className="block" />
    </span>
  );
}
