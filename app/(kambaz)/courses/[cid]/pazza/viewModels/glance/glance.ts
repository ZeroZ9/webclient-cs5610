import type { Answer, Followup, Post } from "../../../../../store/pazzaTypes";

export type ClassStats = {
  unread: number;
  unanswered: number;
  unresolved: number;
  totalPosts: number;
  instructorResponses: number;
  studentResponses: number;
};

// counts for class at a glance, posts should already be the ones you can see
export function classStats(
  posts: Post[],
  answers: Answer[],
  followups: Followup[],
  userId: string | undefined,
): ClassStats {
  const postIds = new Set(posts.map((p) => p._id));
  const courseAnswers = answers.filter((a) => postIds.has(a.post));
  const answeredIds = new Set(courseAnswers.map((a) => a.post));

  return {
    unread: userId
      ? posts.filter((p) => !p.viewedBy.includes(userId)).length
      : 0,
    // questions nobody answered yet, students or instructors
    unanswered: posts.filter(
      (p) => p.type === "QUESTION" && !answeredIds.has(p._id),
    ).length,
    // top level discussions still open
    unresolved: followups.filter(
      (f) => postIds.has(f.post) && f.parent === null && !f.resolved,
    ).length,
    totalPosts: posts.length,
    instructorResponses: courseAnswers.filter((a) => a.role === "INSTRUCTOR")
      .length,
    studentResponses: courseAnswers.filter((a) => a.role === "STUDENT").length,
  };
}
