"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { useAccountContext } from "../../../../../account/AccountContext";
import { usePostsStore } from "../../../../../store/postsStore";
import { useAnswersStore } from "../../../../../store/answersStore";
import { useFollowupsStore } from "../../../../../store/followupsStore";
import * as coursesClient from "../../../../client";
import { canSeePost } from "../../viewModels/shared/visibility";
import { classStats } from "../../viewModels/glance/glance";

// shown when no post is open: status lines on top, numbers below
export default function ClassAtAGlanceView() {
  const { cid } = useParams<{ cid: string }>();
  const { currentUser } = useAccountContext();
  const posts = usePostsStore((state) => state.posts);
  const answers = useAnswersStore((state) => state.answers);
  const followups = useFollowupsStore((state) => state.followups);
  const [enrolled, setEnrolled] = useState<number | null>(null);

  // only this course's posts that you're allowed to see
  const stats = useMemo(() => {
    const visible = posts.filter(
      (p) => p.course === cid && canSeePost(p, currentUser),
    );
    return classStats(visible, answers, followups, currentUser?._id);
  }, [posts, answers, followups, cid, currentUser]);

  // students come from the server's enrollments
  useEffect(() => {
    coursesClient
      .findUsersForCourse(cid)
      .then((users: { role: string }[]) =>
        setEnrolled(users.filter((u) => u.role === "STUDENT").length),
      )
      .catch(() => setEnrolled(null));
  }, [cid]);

  const statusLines = [
    {
      id: "wd-pazza-glance-unread",
      count: stats.unread,
      none: "no unread posts",
      some: (n: number) => `${n} unread ${n === 1 ? "post" : "posts"}`,
    },
    {
      id: "wd-pazza-glance-unanswered",
      count: stats.unanswered,
      none: "no unanswered questions",
      some: (n: number) =>
        `${n} unanswered ${n === 1 ? "question" : "questions"}`,
    },
    {
      id: "wd-pazza-glance-unresolved",
      count: stats.unresolved,
      none: "no unresolved followups",
      some: (n: number) =>
        `${n} unresolved ${n === 1 ? "followup" : "followups"}`,
    },
  ];

  const numbers = [
    {
      id: "wd-pazza-glance-total",
      label: "total posts",
      value: stats.totalPosts,
    },
    {
      id: "wd-pazza-glance-instructor-responses",
      label: "instructors' responses",
      value: stats.instructorResponses,
    },
    {
      id: "wd-pazza-glance-student-responses",
      label: "students' responses",
      value: stats.studentResponses,
    },
    {
      id: "wd-pazza-glance-enrolled",
      label: "students enrolled",
      value: enrolled ?? "—",
    },
  ];

  return (
    <div id="wd-pazza-class-at-a-glance" className="flex flex-col gap-4 p-4">
      <h2 className="m-0 text-xl font-semibold text-neutral-800">
        Class at a Glance
      </h2>

      <ul className="m-0 flex list-none flex-col gap-2 rounded-2xl border border-neutral-300 bg-white p-4">
        {statusLines.map((line) => (
          <li
            key={line.id}
            id={line.id}
            className="flex items-center gap-2 text-sm text-neutral-700"
          >
            {line.count === 0 ? (
              <FaCheckCircle className="text-green-600" />
            ) : (
              <FaExclamationCircle className="text-orange-500" />
            )}
            {line.count === 0 ? line.none : line.some(line.count)}
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {numbers.map((stat) => (
          <div
            key={stat.id}
            id={stat.id}
            className="rounded-2xl border border-neutral-300 bg-white p-4 text-center"
          >
            <div className="text-2xl font-bold text-neutral-900">
              {stat.value}
            </div>
            <div className="text-xs text-neutral-500">{stat.label}</div>
          </div>
        ))}
      </div>

      <p className="m-0 text-sm text-neutral-500">
        Select a post on the left to view it.
      </p>
    </div>
  );
}
