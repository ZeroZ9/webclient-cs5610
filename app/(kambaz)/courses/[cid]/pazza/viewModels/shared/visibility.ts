import {
  INSTRUCTORS,
  isInstructor,
  type Post,
} from "../../../../../store/pazzaTypes";

type Viewer = { _id: string; role: string } | null;

// Who can see a post: everyone if it's for the whole class; otherwise only the author,
// the users listed in visibleTo, and instructors when INSTRUCTORS is listed.
// Used by the list (sidebar) and the post view, so both follow the same rule.
// The server will enforce this too once posts come from it.
export function canSeePost(post: Post, viewer: Viewer) {
  if (post.visibility === "CLASS") return true;
  if (!viewer) return false;
  return (
    post.author === viewer._id ||
    post.visibleTo.includes(viewer._id) ||
    (post.visibleTo.includes(INSTRUCTORS) && isInstructor(viewer.role))
  );
}

// Who can edit or delete a post: its author and instructors
export function canEditPost(post: Post, viewer: Viewer) {
  if (!viewer) return false;
  return post.author === viewer._id || isInstructor(viewer.role);
}
