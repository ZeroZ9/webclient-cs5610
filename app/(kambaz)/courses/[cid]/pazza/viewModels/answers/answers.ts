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
