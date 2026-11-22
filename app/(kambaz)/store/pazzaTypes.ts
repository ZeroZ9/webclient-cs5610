// Shared data shapes for Pazza. The server stores the same fields.

// A course's folders (hw1, hw2, ..., office_hours). Editable in Manage Folders.
export type Folder = {
  _id: string;
  course: string;
  name: string;
};

export type PostType = "QUESTION" | "NOTE";

// "CLASS" = everyone in the course; "INDIVIDUAL" = only the users in visibleTo
export type PostVisibility = "CLASS" | "INDIVIDUAL";

// Put this in visibleTo to share an individual post with all instructors
export const INSTRUCTORS = "INSTRUCTORS";

export type Post = {
  _id: string;
  course: string;
  type: PostType;
  summary: string; // the title, 100 characters max
  details: string; // HTML from the rich text editor
  folders: string[]; // Folder _ids (not names, so renaming a folder keeps posts intact); at least one
  author: string; // user _id
  visibility: PostVisibility;
  visibleTo: string[]; // user _ids and/or INSTRUCTORS; only used when visibility is "INDIVIDUAL"
  viewedBy: string[]; // user _ids; length = view count, missing me = unread
  createdAt: string; // ISO date string
  updatedAt: string;
};

export type AnswerRole = "STUDENT" | "INSTRUCTOR";

// Answers to a QUESTION, shown as Students' Answers and Instructors' Answers
export type Answer = {
  _id: string;
  post: string; // Post _id
  author: string; // user _id
  role: AnswerRole; // set by the server from the author's role
  content: string; // HTML
  createdAt: string;
  updatedAt: string;
};

// Followup discussions and their replies, in one collection.
// parent === null: a discussion. parent === another Followup's _id: a reply to it.
export type Followup = {
  _id: string;
  post: string; // Post _id
  parent: string | null;
  author: string; // user _id
  content: string;
  resolved: boolean; // only meaningful on discussions (parent === null)
  createdAt: string;
  updatedAt: string;
};

// FACULTY, TA and ADMIN count as instructors in Pazza
const INSTRUCTOR_ROLES = ["FACULTY", "TA", "ADMIN"];

export const isInstructor = (role: string | undefined | null) =>
  !!role && INSTRUCTOR_ROLES.includes(role);
