"use client";

import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { FaFolder } from "react-icons/fa";
import { useShallow } from "zustand/react/shallow";
import { useFoldersStore } from "../../../../store/foldersStore";

// Folder Filters (FF): pick one folder to filter the list of posts.
// The selection lives in the URL (?folder=<id>) so it survives a refresh.
export default function FolderFilterView() {
  const { cid } = useParams<{ cid: string }>();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const selected = searchParams.get("folder");

  // this course's folders, kept up to date by manage folders
  const folders = useFoldersStore(
    useShallow((state) => state.folders.filter((f) => f.course === cid)),
  );

  // Click a folder to select it; click it again to clear the filter
  const selectFolder = (folderId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (selected === folderId) {
      params.delete("folder");
    } else {
      params.set("folder", folderId);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  return (
    <div
      id="wd-pazza-folders"
      className="flex items-center gap-2 overflow-x-auto border-b border-neutral-300 bg-neutral-100 px-4 py-2 text-sm whitespace-nowrap"
    >
      <FaFolder className="shrink-0 text-neutral-500" />
      {folders.map((folder) => (
        <button
          key={folder._id}
          type="button"
          id={`wd-pazza-folder-${folder.name}`}
          onClick={() => selectFolder(folder._id)}
          aria-pressed={selected === folder._id}
          className={`rounded-xl border px-2 py-0.5 ${
            selected === folder._id
              ? "border-current font-bold text-red-700"
              : "border-transparent text-neutral-700 hover:text-red-700"
          }`}
        >
          {folder.name}
        </button>
      ))}
    </div>
  );
}
