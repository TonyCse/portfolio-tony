/* Bannière animée : toits de Paris, tour Eiffel, nuages, avion, soleil / lune.
   Le jour et la nuit se règlent en CSS (classe `dark` sur <html>), sans JS. */

const STARS: { d: string; delay: string }[] = [
  { d: "M227.5 22h9.0M232 17.5v9.0", delay: "-0.0s" },
  { d: "M295 48h6M298 45v6", delay: "-0.4s" },
  { d: "M349 16h6M352 13v6", delay: "-0.9s" },
  { d: "M413.5 36h9.0M418 31.5v9.0", delay: "-1.3s" },
  { d: "M467 14h6M470 11v6", delay: "-1.7s" },
  { d: "M509 52h6M512 49v6", delay: "-2.1s" },
  { d: "M607.5 20h9.0M612 15.5v9.0", delay: "-2.6s" },
  { d: "M647 58h6M650 55v6", delay: "-3.0s" },
  { d: "M739 74h6M742 71v6", delay: "-3.4s" },
  { d: "M191.5 56h9.0M196 51.5v9.0", delay: "-3.9s" },
  { d: "M385 62h6M388 59v6", delay: "-4.3s" },
  { d: "M595 64h6M598 61v6", delay: "-4.7s" },
  { d: "M79.5 24h9.0M84 19.5v9.0", delay: "-5.2s" },
  { d: "M137 40h6M140 37v6", delay: "-5.6s" },
];

const CLOUD =
  "M12 26h50a10 10 0 0 0 0-20a14 14 0 0 0-26-5a12 12 0 0 0-22 9a8 8 0 0 0-2 16z";

const BUILDINGS: string[] = [
  "M0 149.5V105.5H46V149.5",
  "M34 105.5v-8h6v8",
  "M46 149.5V91.5L52 79.5H104L110 91.5V149.5",
  "M60 89.5v-6l3-3 3 3v6",
  "M78 89.5v-6l3-3 3 3v6",
  "M96 89.5v-6l3-3 3 3v6",
  "M96 79.5v-7h5v7",
  "M110 149.5V113.5L130 99.5L150 113.5V149.5",
  "M150 149.5V97.5L156 85.5H202L208 97.5V149.5",
  "M164 95.5v-6l3-3 3 3v6",
  "M182 95.5v-6l3-3 3 3v6",
  "M194 85.5v-7h5v7",
  "M208 149.5V109.5H252V149.5",
  "M240 109.5v-8h6v8",
  "M252 149.5V87.5L258 75.5H316L322 87.5V149.5",
  "M266 85.5v-6l3-3 3 3v6",
  "M284 85.5v-6l3-3 3 3v6",
  "M302 85.5v-6l3-3 3 3v6",
  "M308 75.5v-7h5v7",
  "M322 149.5V115.5L343 101.5L364 115.5V149.5",
  "M364 149.5V99.5H424V149.5",
  "M412 99.5v-8h6v8",
  "M424 149.5V105.5L430 93.5H468L474 105.5V149.5",
  "M438 103.5v-6l3-3 3 3v6",
  "M456 103.5v-6l3-3 3 3v6",
  "M460 93.5v-7h5v7",
  "M474 149.5V119.5H520V149.5",
  "M508 119.5v-8h6v8",
  "M520 149.5V125.5H560V149.5",
  "M548 125.5v-8h6v8",
  "M560 149.5V127.5H596V149.5",
  "M584 127.5v-8h6v8",
  "M596 149.5V109.5L621 95.5L646 109.5V149.5",
  "M646 149.5V95.5L652 83.5H702L708 95.5V149.5",
  "M660 93.5v-6l3-3 3 3v6",
  "M678 93.5v-6l3-3 3 3v6",
  "M694 83.5v-7h5v7",
  "M708 149.5V111.5H760V149.5",
  "M748 111.5v-8h6v8",
];

// Fenêtres : "b" clignote la nuit, "off" est éteinte la nuit, sinon simple fenêtre.
type WindowSpec = { kind: "" | "b" | "off"; x: number; y: number; delay?: string };
const WINDOWS: WindowSpec[] = [
  { kind: "b", x: 216, y: 118, delay: "-1.1s" },
  { kind: "", x: 231, y: 118 },
  { kind: "off", x: 216, y: 134 },
  { kind: "b", x: 231, y: 134, delay: "-2.6s" },
  { kind: "off", x: 260, y: 96 },
  { kind: "b", x: 275, y: 96, delay: "-0.3s" },
  { kind: "b", x: 290, y: 96, delay: "-0.5s" },
  { kind: "off", x: 305, y: 96 },
  { kind: "b", x: 260, y: 112, delay: "-5.8s" },
  { kind: "off", x: 275, y: 112 },
  { kind: "off", x: 290, y: 112 },
  { kind: "", x: 305, y: 112 },
  { kind: "", x: 260, y: 128 },
  { kind: "b", x: 275, y: 128, delay: "-2.8s" },
  { kind: "", x: 290, y: 128 },
  { kind: "off", x: 305, y: 128 },
  { kind: "", x: 330, y: 124 },
  { kind: "b", x: 345, y: 124, delay: "-1.0s" },
  { kind: "off", x: 372, y: 108 },
  { kind: "b", x: 387, y: 108, delay: "-5.7s" },
  { kind: "off", x: 402, y: 108 },
  { kind: "b", x: 372, y: 124, delay: "-4.5s" },
  { kind: "b", x: 387, y: 124, delay: "-3.8s" },
  { kind: "off", x: 402, y: 124 },
  { kind: "off", x: 432, y: 114 },
  { kind: "off", x: 447, y: 114 },
  { kind: "", x: 462, y: 114 },
  { kind: "b", x: 432, y: 130, delay: "-2.2s" },
  { kind: "b", x: 447, y: 130, delay: "-3.2s" },
  { kind: "b", x: 462, y: 130, delay: "-5.6s" },
  { kind: "", x: 482, y: 128 },
  { kind: "off", x: 497, y: 128 },
  { kind: "b", x: 528, y: 134, delay: "-3.7s" },
  { kind: "", x: 543, y: 134 },
  { kind: "", x: 604, y: 118 },
  { kind: "b", x: 619, y: 118, delay: "-6.9s" },
  { kind: "off", x: 634, y: 118 },
  { kind: "b", x: 604, y: 134, delay: "-5.3s" },
  { kind: "off", x: 619, y: 134 },
  { kind: "b", x: 634, y: 134, delay: "-0.3s" },
  { kind: "", x: 654, y: 104 },
  { kind: "", x: 669, y: 104 },
  { kind: "b", x: 684, y: 104, delay: "-6.1s" },
  { kind: "b", x: 654, y: 120, delay: "-4.9s" },
  { kind: "b", x: 669, y: 120, delay: "-4.1s" },
  { kind: "b", x: 684, y: 120, delay: "-5.9s" },
  { kind: "", x: 716, y: 120 },
  { kind: "b", x: 731, y: 120, delay: "-4.6s" },
  { kind: "off", x: 746, y: 120 },
];

export default function Banner() {
  return (
    <div className="bn relative h-[150px] overflow-hidden border-b border-line bg-paper">
      <svg
        viewBox="0 0 760 150"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full"
      >
        {/* Nuit : étoiles et lune */}
        <g className="night">
          {STARS.map((s) => (
            <path key={s.d} className="st" d={s.d} style={{ animationDelay: s.delay }} />
          ))}
          <path className="k" d="M703 26a16 16 0 1 0 13 25a12.5 12.5 0 0 1-13-25z" />
        </g>

        {/* Jour : soleil */}
        <g className="sun">
          <g className="ray">
            <path
              className="k"
              style={{ fill: "none" }}
              d="M700 18v-8M700 66v8M676 42h-8M724 42h8M683 25l-6-6M717 59l6 6M683 59l-6 6M717 25l6-6"
            />
          </g>
          <circle className="k" cx="700" cy="42" r="14" />
        </g>

        {/* Nuages */}
        <g transform="translate(0 16)">
          <g className="cl">
            <g transform="scale(1)">
              <path className="k" d={CLOUD} />
            </g>
          </g>
        </g>
        <g transform="translate(0 44)">
          <g className="cl c2">
            <g transform="scale(0.75)">
              <path className="k" d={CLOUD} />
            </g>
          </g>
        </g>
        <g transform="translate(0 8)">
          <g className="cl c3">
            <g transform="scale(0.6)">
              <path className="k" d={CLOUD} />
            </g>
          </g>
        </g>

        {/* Avion en papier */}
        <g className="pl">
          <path className="k" d="M0 9L24 0L15 19L11 12Z M11 12L24 0" />
          <path
            className="k"
            style={{ fill: "none", strokeDasharray: "2 5" }}
            d="M-6 12C-20 16-30 8-46 12"
          />
        </g>

        {/* Tour Eiffel */}
        <g className="k" style={{ fill: "none" }}>
          <path d="M530 149C538 118 547 86 555 50L557 22L559 50C567 86 576 118 584 149" />
          <path d="M541 149Q557 126 573 149M540 112H574M548 80H566M557 22V12M544 112L553 80M570 112L561 80" />
        </g>

        {/* Toits de Paris */}
        {BUILDINGS.map((d) => (
          <path key={d} className="k" d={d} />
        ))}

        {/* Fenêtres */}
        <g>
          {WINDOWS.map((w) => (
            <rect
              key={`${w.x}-${w.y}`}
              className={`win${w.kind ? ` ${w.kind}` : ""}`}
              x={w.x}
              y={w.y}
              width={5}
              height={7}
              style={w.delay ? { animationDelay: w.delay } : undefined}
            />
          ))}
        </g>

        {/* Ligne de sol */}
        <path className="k" d="M0 149.5H760" />
      </svg>
    </div>
  );
}
