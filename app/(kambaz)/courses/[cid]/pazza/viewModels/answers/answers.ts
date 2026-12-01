import {
  isInstructor,
  type Answer,
  type AnswerRole,
} from "../../../../../store/pazzaTypes";

type Viewer = { _id: string; role: string } | null;

// faculty, ta and admin write the instructors' answer, everyone else the students' one
export const answerRoleFor = (role: string | undefined | null): AnswerRole =>
  isInstructor(role) ? "INSTRUCTOR" : "STUDENT";

// the one shared answer of a post for a role, if someone started it
export const findAnswer = (
  answers: Answer[],
  postId: string,
  role: AnswerRole,
) => answers.find((a) => a.post === postId && a.role === role);

// only your own group starts the answer
export const canStartAnswer = (role: AnswerRole, viewer: Viewer) =>
  !!viewer && answerRoleFor(viewer.role) === role;

// your group edits it, instructors can also fix the students' answer
export const canEditAnswer = (role: AnswerRole, viewer: Viewer) =>
  !!viewer &&
  (answerRoleFor(viewer.role) === role || isInstructor(viewer.role));

export const createAnswer = (
  postId: string,
  role: AnswerRole,
  userId: string,
  content: string,
): Answer => {
  const now = new Date().toISOString();
  return {
    _id: crypto.randomUUID(),
    post: postId,
    author: userId,
    role,
    content,
    createdAt: now,
    updatedAt: now,
  };
};

// shared answer, so the author becomes whoever edited it last
export const applyAnswerEdit = (
  answer: Answer,
  content: string,
  userId: string,
): Answer => ({
  ...answer,
  content,
  author: userId,
  updatedAt: new Date().toISOString(),
});
