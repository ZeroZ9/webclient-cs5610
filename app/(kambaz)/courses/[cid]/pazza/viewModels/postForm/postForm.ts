import type {
  Post,
  PostType,
  PostVisibility,
} from "../../../../../store/pazzaTypes";
import { htmlToText } from "../shared/sanitize";

export const SUMMARY_MAX = 100;

// What the New Post form edits (Edit Post will reuse it)
export type PostDraft = {
  type: PostType;
  visibility: PostVisibility;
  visibleTo: string[];
  folders: string[];
  summary: string;
  details: string; // HTML from the rich text editor
};

export type PostDraftErrors = Partial<
  Record<"visibleTo" | "folders" | "summary" | "details", string>
>;

export const emptyDraft: PostDraft = {
  type: "QUESTION",
  visibility: "CLASS",
  visibleTo: [],
  folders: [],
  summary: "",
  details: "",
};

// Required-field checks; returns one message per invalid field ({} means valid)
export function validateDraft(draft: PostDraft): PostDraftErrors {
  const errors: PostDraftErrors = {};
  if (draft.visibility === "INDIVIDUAL" && draft.visibleTo.length === 0)
    errors.visibleTo =
      "Select at least one person, or post to the entire class.";
  if (draft.folders.length === 0)
    errors.folders = "Select at least one folder.";
  if (!draft.summary.trim()) errors.summary = "Summary is required.";
  if (!htmlToText(draft.details)) errors.details = "Details are required.";
  return errors;
}

// what gets sent for both new and edit, the server fills in the rest
export const payloadFromDraft = (draft: PostDraft) => ({
  type: draft.type,
  summary: draft.summary.trim(),
  details: draft.details,
  folders: draft.folders,
  visibility: draft.visibility,
  visibleTo: draft.visibility === "INDIVIDUAL" ? draft.visibleTo : [],
});

// Edit Post: start the form from an existing post
export const draftFromPost = (post: Post): PostDraft => ({
  type: post.type,
  visibility: post.visibility,
  visibleTo: post.visibleTo,
  folders: post.folders,
  summary: post.summary,
  details: post.details,
});

// Add the value if missing, remove it if present (for checkbox lists)
export const toggleValue = (list: string[], value: string) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
