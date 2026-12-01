"use client";

import { useState } from "react";
import type { Folder } from "../../../../../store/pazzaTypes";
import { validateFolderName } from "../../viewModels/manage/manageFolders";

// one input + add button, enter also adds
export default function AddFolderView({
  folders,
  onAdd,
}: {
  folders: Folder[];
  // true when the server saved it
  onAdd: (name: string) => Promise<boolean>;
}) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  // the input only clears once the server saved it
  const add = async () => {
    const found = validateFolderName(name, folders);
    setError(found);
    if (found) return;
    if (await onAdd(name)) setName("");
  };

  return (
    <form
      id="wd-pazza-add-folder"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        add();
      }}
      className="flex flex-col gap-1"
    >
      <label
        htmlFor="wd-pazza-add-folder-name"
        className="text-sm font-medium text-neutral-700"
      >
        Create new folders
      </label>
      <div className="flex gap-2">
        <input
          id="wd-pazza-add-folder-name"
          value={name}
          placeholder="e.g. hw7"
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError("");
          }}
          aria-invalid={!!error}
          className={`w-full max-w-xs rounded border px-2 py-1 text-sm ${
            error ? "border-red-600" : "border-neutral-300"
          }`}
        />
        <button
          type="submit"
          id="wd-pazza-add-folder-submit"
          className="rounded border-0 bg-red-700 px-4 py-1 text-sm font-medium text-white"
        >
          Add Folder
        </button>
      </div>
      {error && <p className="m-0 text-xs text-red-700">{error}</p>}
    </form>
  );
}
