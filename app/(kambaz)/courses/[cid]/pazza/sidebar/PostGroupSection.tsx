"use client";

import { useState, type ReactNode } from "react";
import { FaCaretDown, FaCaretRight } from "react-icons/fa";

// One collapsible category in the List of Posts (Today, Yesterday, Last Week, 11/2 - 11/8)
export default function PostGroupSection({
  groupKey,
  label,
  count,
  children,
}: {
  groupKey: string;
  label: string;
  count: number;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(true);

  return (
    <li id={`wd-pazza-group-${groupKey}`} className="px-2 pt-3">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-[#9fe2bf5b] px-3 py-1 text-xs font-semibold tracking-wide text-black transition-colors hover:border-neutral-400 hover:bg-neutral-100"
      >
        {open ? <FaCaretDown /> : <FaCaretRight />}
        {label}
        <span className="rounded-full bg-neutral-200 px-1.5 font-normal normal-case text-neutral-600">
          {count}
        </span>
      </button>
      {open && <ul className="m-0 list-none p-0">{children}</ul>}
    </li>
  );
}
