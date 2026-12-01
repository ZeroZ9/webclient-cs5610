import Link from "next/link";
import type { Folder } from "../../../../../store/pazzaTypes";
import { toggleValue } from "../../viewModels/postForm/postForm";
import FormRow from "./FormRow";

// Select Folders (SF): pick one or more folders; instructors also get a link to Manage Folders
export default function FolderSelectField({
  folders,
  selected,
  manageHref,
  error,
  onChange,
}: {
  folders: Folder[];
  selected: string[];
  manageHref?: string; // only passed for instructors
  error?: string;
  onChange: (selected: string[]) => void;
}) {
  return (
    <FormRow label="Select Folder(s)" group error={error}>
      <div id="wd-pazza-post-folders-select" className="flex flex-wrap gap-1.5">
        {folders.map((folder) => {
          const checked = selected.includes(folder._id);
          return (
            <label
              key={folder._id}
              className={`cursor-pointer rounded-full border px-2 py-0.5 text-sm ${
                checked
                  ? "border-sky-700  bg-[#9fe2bfce] text-black"
                  : "border-sky-200 bg-[#9fe2bf5b] text-red hover:bg-sky-100"
              }`}
            >
              <input
                type="checkbox"
                className="sr-only"
                checked={checked}
                onChange={() => onChange(toggleValue(selected, folder._id))}
              />
              {folder.name}
            </label>
          );
        })}
      </div>
      {manageHref && (
        <Link
          href={manageHref}
          className="mt-1 inline-block text-xs text-sky-700"
        >
          Manage and reorder folders
        </Link>
      )}
    </FormRow>
  );
}
