import {
  isInstructor,
  type Answer,
  type AnswerRole,
} from "../../../../../store/pazzaTypes";

type Viewer = { _id: string; role: string } | null;

// faculty, ta and admin answer as instructors, everyone else as students
export const answerRoleFor = (role: string | undefined | null): AnswerRole =>
  isInstructor(role) ? "INSTRUCTOR" : "STUDENT";

// every answer of a post for one section, oldest first
export const answersFor = (
  answers: Answer[],
  postId: string,
  role: AnswerRole,
) =>
  answers
    .filter((a) => a.post === postId && a.role === role)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

// students add to student's answers, instructors to instructor's answers
export const canAddAnswer = (role: AnswerRole, viewer: Viewer) =>
  !!viewer && answerRoleFor(viewer.role) === role;

// the author or an instructor edits or deletes an answer
export const canEditAnswer = (answer: Answer, viewer: Viewer) =>
  !!viewer && (answer.author === viewer._id || isInstructor(viewer.role));
