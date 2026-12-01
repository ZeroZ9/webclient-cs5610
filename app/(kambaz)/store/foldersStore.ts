"use client";

import { create } from "zustand";
import type { Folder } from "./pazzaTypes";

// pazza folders for every course you opened
type FoldersStore = {
  folders: Folder[];
  // swap out one course's folders, keep the others
  setFolders: (courseId: string, folders: Folder[]) => void;
  addFolder: (folder: Folder) => void;
  updateFolder: (folder: Folder) => void;
  deleteFolders: (folderIds: string[]) => void;
};

export const useFoldersStore = create<FoldersStore>((set) => ({
  folders: [],
  setFolders: (courseId, folders) =>
    set((state) => ({
      folders: [
        ...state.folders.filter((f) => f.course !== courseId),
        ...folders,
      ],
    })),
  addFolder: (folder) =>
    set((state) => ({ folders: [...state.folders, folder] })),
  updateFolder: (folder) =>
    set((state) => ({
      folders: state.folders.map((f) => (f._id === folder._id ? folder : f)),
    })),
  deleteFolders: (folderIds) =>
    set((state) => ({
      folders: state.folders.filter((f) => !folderIds.includes(f._id)),
    })),
}));
