"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { useShallow } from "zustand/react/shallow";
import { useFoldersStore } from "../../../../../store/foldersStore";
import { usePostsStore } from "../../../../../store/postsStore";
import { postCountsByFolder } from "../../viewModels/manage/manageFolders";
import { tryOrAlert } from "../../viewModels/shared/errors";
import * as client from "../../client";
import AddFolderView from "./AddFolderView";
import FolderRowView from "./FolderRowView";

// add, rename, and delete the course's folders
export default function ManageFoldersView() {
  const { cid } = useParams<{ cid: string }>();
  const folders = useFoldersStore(
    useShallow((state) => state.folders.filter((f) => f.course === cid)),
  );
  const addFolder = useFoldersStore((state) => state.addFolder);
  const updateFolder = useFoldersStore((state) => state.updateFolder);
  const deleteFolders = useFoldersStore((state) => state.deleteFolders);
  const posts = usePostsStore((state) => state.posts);
  const removeFoldersFromPosts = usePostsStore(
    (state) => state.removeFoldersFromPosts,
  );
  const [selected, setSelected] = useState<string[]>([]);

  const counts = useMemo(
    () => postCountsByFolder(posts.filter((p) => p.course === cid)),
    [posts, cid],
  );

  const toggle = (folderId: string) =>
    setSelected((current) =>
      current.includes(folderId)
        ? current.filter((id) => id !== folderId)
        : [...current, folderId],
    );

  const deleteSelected = async () => {
    const n = selected.length;
    const what = n === 1 ? "this folder" : `these ${n} folders`;
    if (!window.confirm(`Delete ${what}? Posts stay, just not in ${what}.`))
      return;
    const ok = await tryOrAlert(() => client.deleteFolders(cid, selected));
    if (!ok) return;
    deleteFolders(selected);
    removeFoldersFromPosts(selected);
    setSelected([]);
  };

  return (
    <div id="wd-pazza-manage-folders" className="flex flex-col gap-5 p-4">
      <section className="rounded-2xl border border-neutral-300 bg-white p-4">
        <AddFolderView
          folders={folders}
          onAdd={(name) =>
            tryOrAlert(async () =>
              addFolder(await client.createFolder(cid, name)),
            )
          }
        />
      </section>

      <section className="rounded-2xl border border-neutral-300 bg-white p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="m-0 text-sm font-semibold text-neutral-700">
            Manage folders
          </h2>
          <button
            type="button"
            id="wd-pazza-delete-folders"
            onClick={deleteSelected}
            disabled={selected.length === 0}
            className="rounded border-0 bg-red-700 px-3 py-1 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Delete selected folders
            {selected.length > 0 && ` (${selected.length})`}
          </button>
        </div>

        {folders.length === 0 ? (
          <p className="m-0 text-sm text-neutral-500">No folders yet.</p>
        ) : (
          <ul className="m-0 list-none p-0">
            {folders.map((folder) => (
              <FolderRowView
                key={folder._id}
                folder={folder}
                folders={folders}
                postCount={counts[folder._id] ?? 0}
                checked={selected.includes(folder._id)}
                onCheck={() => toggle(folder._id)}
                onRename={(name) =>
                  tryOrAlert(async () =>
                    updateFolder(await client.renameFolder(folder._id, name)),
                  )
                }
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
