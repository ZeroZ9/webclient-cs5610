"use client";

import { useState } from "react";
import type { Folder } from "../../../../../store/pazzaTypes";
import { validateFolderName } from "../../viewModels/manage/manageFolders";

// one folder: checkbox for delete, name, post count, edit in place
export default function FolderRowView({
  folder,
  folders,
  postCount,
  checked,
  onCheck,
  onRename,
}: {
  folder: Folder;
  folders: Folder[];
  postCount: number;
  checked: boolean;
  onCheck: () => void;
  onRename: (name: string) => Promise<boolean>;
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(folder.name);
  const [error, setError] = useState("");
  const id = `wd-pazza-manage-folder-${folder._id}`;

  // cancel puts the original name back
  const cancel = () => {
    setName(folder.name);
    setError("");
    setEditing(false);
  };

  // stays in edit mode if the server says no
  const save = async () => {
    const found = validateFolderName(name, folders, folder._id);
    setError(found);
    if (found) return;
    if (await onRename(name)) setEditing(false);
  };

  return (
    <li
      id={id}
      className="flex flex-wrap items-center gap-3 border-b border-neutral-200 py-2 last:border-b-0"
    >
      <input
        type="checkbox"
        id={`${id}-check`}
        checked={checked}
        onChange={onCheck}
        aria-label={`Select ${folder.name}`}
      />

      {editing ? (
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <input
              id={`${id}-name`}
              value={name}
              autoFocus
              aria-label="Folder name"
              placeholder="Folder name"
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") save();
                if (e.key === "Escape") cancel();
              }}
              aria-invalid={!!error}
              className={`w-full max-w-xs rounded border px-2 py-1 text-sm ${
                error ? "border-red-600" : "border-neutral-300"
              }`}
            />
            <button
              type="button"
              id={`${id}-save`}
              onClick={save}
              className="rounded border-0 bg-red-700 px-3 py-1 text-sm font-medium text-white"
            >
              Save
            </button>
            <button
              type="button"
              id={`${id}-cancel`}
              onClick={cancel}
              className="rounded border border-neutral-300 bg-white px-3 py-1 text-sm text-neutral-700 hover:bg-neutral-100"
            >
              Cancel
            </button>
          </div>
          {error && <p className="m-0 text-xs text-red-700">{error}</p>}
        </div>
      ) : (
        <>
          <span className="min-w-0 flex-1 truncate text-sm text-neutral-800">
            {folder.name}
            <span className="ms-2 text-xs text-neutral-500">
              {postCount} {postCount === 1 ? "post" : "posts"}
            </span>
          </span>
          <button
            type="button"
            id={`${id}-edit`}
            onClick={() => setEditing(true)}
            className="rounded border border-neutral-300 bg-white px-3 py-1 text-sm text-neutral-700 hover:bg-neutral-100"
          >
            Edit
          </button>
        </>
      )}
    </li>
  );
}
