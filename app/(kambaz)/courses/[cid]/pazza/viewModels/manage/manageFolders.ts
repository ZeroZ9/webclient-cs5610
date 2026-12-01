import type { Folder } from "../../../../../store/pazzaTypes";

const MAX_LENGTH = 30;

// "" when the name is fine, otherwise the error to show
// exceptId skips the folder being renamed, so keeping its own name is ok
export function validateFolderName(
  name: string,
  folders: Folder[],
  exceptId?: string,
) {
  const trimmed = name.trim();
  if (!trimmed) return "Folder name is required";
  if (trimmed.length > MAX_LENGTH)
    return `Folder name must be ${MAX_LENGTH} characters or fewer`;
  const taken = folders.some(
    (f) => f._id !== exceptId && f.name.toLowerCase() === trimmed.toLowerCase(),
  );
  return taken ? "A folder with this name already exists" : "";
}

export const createFolder = (courseId: string, name: string): Folder => ({
  _id: crypto.randomUUID(),
  course: courseId,
  name: name.trim(),
});

// rename keeps the _id, so posts in this folder stay in it
export const renameFolder = (folder: Folder, name: string): Folder => ({
  ...folder,
  name: name.trim(),
});

// how many posts sit in each folder, shown next to the name
export const postCountsByFolder = (posts: { folders: string[] }[]) => {
  const counts: Record<string, number> = {};
  for (const post of posts)
    for (const id of post.folders) counts[id] = (counts[id] ?? 0) + 1;
  return counts;
};
