import type { Folder } from "../../../../../store/pazzaTypes";

// TEMPORARY: the default folders, until each course's folders come from the server.
// Shared by the folder bar and the New Post form so they always match.
const DEFAULT_FOLDER_NAMES = [
  "hw1",
  "hw2",
  "hw3",
  "hw4",
  "hw5",
  "hw6",
  "project",
  "exam",
  "logistics",
  "other",
  "office_hours",
];

// For now a folder's _id is its name, which is what the dummy posts store
export const defaultFoldersFor = (courseId: string): Folder[] =>
  DEFAULT_FOLDER_NAMES.map((name) => ({ _id: name, course: courseId, name }));
