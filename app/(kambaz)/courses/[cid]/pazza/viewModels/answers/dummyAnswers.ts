// temporary dummy answers for the dummy questions, replaced by the server later
import type { Answer } from "../../../../../store/pazzaTypes";

const hoursAgo = (hours: number) =>
  new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();

// dummy-1 buttons question, dummy-2 lab 1, dummy-6 midterm
type DummyAnswer = Omit<Answer, "_id" | "post" | "updatedAt"> & {
  postNumber: number;
};

const DUMMY: DummyAnswer[] = [
  {
    postNumber: 1,
    role: "STUDENT",
    author: "234",
    content:
      "<p>Wrap both buttons in a <code>div</code> with <code>flex justify-end gap-2</code>. That pushes them to the right.</p>",
    createdAt: hoursAgo(1.5),
  },
  {
    postNumber: 1,
    role: "INSTRUCTOR",
    author: "678",
    content:
      "<p>Right, <code>float-end</code> is Bootstrap. In Tailwind use <code>flex justify-end</code> or <code>ms-auto</code> on the first button.</p>",
    createdAt: hoursAgo(1),
  },
  {
    postNumber: 2,
    role: "INSTRUCTOR",
    author: "456",
    content:
      '<p>Yes, add <code>target="_blank"</code> so it opens in a new tab.</p>',
    createdAt: hoursAgo(3),
  },
  {
    postNumber: 6,
    role: "STUDENT",
    author: "345",
    content:
      "<p>The syllabus says one page of handwritten notes is allowed, no slides.</p>",
    createdAt: hoursAgo(120),
  },
];

// ids line up with dummyPostsFor, so it has to use the same course id
export const dummyAnswersFor = (courseId: string): Answer[] =>
  DUMMY.map(({ postNumber, ...answer }, i) => ({
    ...answer,
    _id: `${courseId}-dummy-answer-${i + 1}`,
    post: `${courseId}-dummy-${postNumber}`,
    updatedAt: answer.createdAt,
  }));
