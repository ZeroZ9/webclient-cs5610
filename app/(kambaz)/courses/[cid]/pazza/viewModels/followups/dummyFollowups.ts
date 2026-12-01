// temporary dummy followups for the dummy posts, replaced by the server later
import type { Followup } from "../../../../../store/pazzaTypes";

const hoursAgo = (hours: number) =>
  new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();

// postNumber matches dummy-<n>, parentIndex points at a discussion in this list
type DummyFollowup = Omit<
  Followup,
  "_id" | "post" | "parent" | "resolved" | "updatedAt"
> & {
  postNumber: number;
  parentIndex: number | null;
  resolved?: boolean;
};

const DUMMY: DummyFollowup[] = [
  {
    postNumber: 1,
    parentIndex: null,
    author: "345",
    content:
      "<p>Does <code>ms-auto</code> work if there are three buttons?</p>",
    resolved: true,
    createdAt: hoursAgo(0.8),
  },
  {
    postNumber: 1,
    parentIndex: 0,
    author: "123",
    content: "<p>Yes, put it on the first one and the rest follow it.</p>",
    createdAt: hoursAgo(0.5),
  },
  {
    postNumber: 5,
    parentIndex: null,
    author: "123",
    content:
      "<p>Tony here, EST, looking to build a study planner with Next.js. Two spots left!</p>",
    createdAt: hoursAgo(80),
  },
  {
    postNumber: 5,
    parentIndex: 2,
    author: "234",
    content: "<p>I'm in, sending you a message.</p>",
    createdAt: hoursAgo(78),
  },
  {
    postNumber: 5,
    parentIndex: 2,
    author: "345",
    content: "<p>Count me in too if there's still room.</p>",
    createdAt: hoursAgo(70),
  },
];

// ids line up with dummyPostsFor, so it has to use the same course id
export const dummyFollowupsFor = (courseId: string): Followup[] => {
  const idOf = (i: number) => `${courseId}-dummy-followup-${i + 1}`;
  return DUMMY.map(({ postNumber, parentIndex, resolved, ...followup }, i) => ({
    ...followup,
    _id: idOf(i),
    post: `${courseId}-dummy-${postNumber}`,
    parent: parentIndex === null ? null : idOf(parentIndex),
    resolved: resolved ?? false,
    updatedAt: followup.createdAt,
  }));
};
