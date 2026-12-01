import {
  isInstructor,
  type Followup,
  type Post,
} from "../../../../../store/pazzaTypes";

type Viewer = { _id: string; role: string } | null;

const byOldest = (a: Followup, b: Followup) =>
  a.createdAt.localeCompare(b.createdAt);

// top level discussions of a post, oldest first
export const discussionsFor = (followups: Followup[], postId: string) =>
  followups
    .filter((f) => f.post === postId && f.parent === null)
    .sort(byOldest);

// replies under one discussion, oldest first
export const repliesFor = (followups: Followup[], discussionId: string) =>
  followups.filter((f) => f.parent === discussionId).sort(byOldest);

// author or instructors edit and delete
export const canEditFollowup = (followup: Followup, viewer: Viewer) =>
  !!viewer && (followup.author === viewer._id || isInstructor(viewer.role));

// post author, discussion author or instructors mark it resolved
export const canResolve = (discussion: Followup, post: Post, viewer: Viewer) =>
  !!viewer &&
  (post.author === viewer._id ||
    discussion.author === viewer._id ||
    isInstructor(viewer.role));

export const createFollowup = (
  postId: string,
  parent: string | null,
  userId: string,
  content: string,
): Followup => {
  const now = new Date().toISOString();
  return {
    _id: crypto.randomUUID(),
    post: postId,
    parent,
    author: userId,
    content,
    resolved: false,
    createdAt: now,
    updatedAt: now,
  };
};

export const applyFollowupEdit = (
  followup: Followup,
  content: string,
): Followup => ({
  ...followup,
  content,
  updatedAt: new Date().toISOString(),
});

// resolved doesn't count as an edit, so updatedAt stays
export const toggleResolved = (discussion: Followup): Followup => ({
  ...discussion,
  resolved: !discussion.resolved,
});
