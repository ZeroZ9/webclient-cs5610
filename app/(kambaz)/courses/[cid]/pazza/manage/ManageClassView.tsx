"use client";

import ManageFoldersView from "./folders/ManageFoldersView";

// only manage folders works for now, the rest are just shown
const TABS = [
  {
    id: "wd-pazza-manage-tab-general",
    label: "General Settings",
    active: false,
  },
  {
    id: "wd-pazza-manage-tab-enrollment",
    label: "Manage Enrollment",
    active: false,
  },
  { id: "wd-pazza-manage-tab-folders", label: "Manage Folders", active: true },
];

export default function ManageClassView() {
  return (
    <div id="wd-pazza-manage" className="bg-neutral-50">
      <div
        role="tablist"
        className="flex gap-1 overflow-x-auto border-b border-neutral-300 bg-white px-4"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={tab.id}
            aria-selected={tab.active}
            disabled={!tab.active}
            className={`border-0 border-b-2 bg-transparent px-3 py-2 text-sm whitespace-nowrap ${
              tab.active
                ? "border-red-700 font-semibold text-red-700"
                : "cursor-not-allowed border-transparent text-neutral-400"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <ManageFoldersView />
    </div>
  );
}
