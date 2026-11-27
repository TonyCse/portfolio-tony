import { Fragment } from "react";
import Image from "next/image";
import { stackRows, type StackItem } from "@/data/stack";
import Chip from "./Chip";
import Note from "./Note";
import SectionLabel from "./SectionLabel";

function StackChip({ item }: { item: StackItem }) {
  const Icon = item.icon;
  return (
    <Chip>
      {item.image ? (
        <Image
          src={item.image}
          alt=""
          width={28}
          height={28}
          aria-hidden="true"
          className="logo-invert size-3.5 shrink-0 object-contain"
        />
      ) : Icon ? (
        <Icon size={14} aria-hidden="true" className="shrink-0" style={{ color: item.color ?? "currentColor" }} />
      ) : (
        <span
          aria-hidden="true"
          className="flex size-[18px] shrink-0 items-center justify-center rounded-[5px] bg-ink font-mono text-[8px] font-bold tracking-[-0.02em] text-bg"
        >
          {item.mono}
        </span>
      )}
      {item.name}
    </Chip>
  );
}

export default function Stack() {
  return (
    <section id="stack" className="sec px-8 py-12 max-[680px]:px-5 max-[680px]:py-9">
      <Note side="right" arrow="down" top={200}>
        dans mon cerveau il y a...
      </Note>

      <div className="mb-6">
        <SectionLabel>stack / outils</SectionLabel>
      </div>

      <div className="grid grid-cols-[130px_1fr] items-start gap-x-[18px] gap-y-4 max-[680px]:grid-cols-1">
        {stackRows.map((row) => (
          <Fragment key={row.label}>
            <div className="pt-[9px] font-mono text-[12px] text-muted">{row.label}</div>
            <div className="flex flex-wrap gap-2">
              {row.items.map((item) => (
                <StackChip key={item.name} item={item} />
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
