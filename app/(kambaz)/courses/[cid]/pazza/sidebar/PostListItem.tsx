"use client";

import Link from "next/link";
import { FaQuestion, FaRegStickyNote } from "react-icons/fa";
import type { Post } from "../../../../store/pazzaTypes";

// "<p>Hi <b>all</b></p>" -> "Hi all", for the short preview under the summary
const toPlainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// Today: "4:09 PM". Any other day: "11/20"
const formatTime = (iso: string) => {
  const date = new Date(iso);
  const isToday = date.toDateString() === new Date().toDateString();
  return isToday
    ? date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    : date.toLocaleDateString("en-US", { month: "numeric", day: "numeric" });
};

// One post in the List of Posts: summary, Instr badge, first lines, time
export default function PostListItem({
  post,
  href,
  selected,
  byInstructor,
}: {
  post: Post;
  href: string;
  selected: boolean;
  byInstructor: boolean;
}) {
  return (
    <li className="my-3">
      <Link
        href={href}
        id={`wd-pazza-post-${post._id}`}
        aria-current={selected ? "true" : undefined}
        className={`block rounded-lg border px-3 py-2 text-neutral-900 no-underline shadow-sm transition-colors ${
          selected
            ? "border-red-700 bg-red-50"
            : "border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50"
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 truncate text-sm font-bold">
            {/* who wrote it, the spec wants student or instructor shown */}
            {byInstructor ? (
              <span className="me-1 rounded bg-amber-100 px-1 text-xs font-medium text-amber-800">
                Instr
              </span>
            ) : (
              <span className="me-1 rounded bg-sky-100 px-1 text-xs font-medium text-sky-800">
                Student
              </span>
            )}
            {post.visibility === "INDIVIDUAL" && (
              <span className="me-1 rounded bg-neutral-200 px-1 text-xs font-medium text-neutral-700">
                Private
              </span>
            )}
            {/* Type symbol only: light red ? for questions, light yellow note for notes */}
            {post.type === "QUESTION" ? (
              <FaQuestion className="me-1 inline align-[-2px] text-xs text-red-400" />
            ) : (
              <FaRegStickyNote className="me-1 inline align-[-2px] text-xs text-yellow-500" />
            )}
            <span className="sr-only">
              {post.type === "QUESTION" ? "Question: " : "Note: "}
            </span>
            {post.summary}
          </div>
          <span className="shrink-0 text-xs text-neutral-500">
            {formatTime(post.createdAt)}
          </span>
        </div>
        <p className="m-0 mt-4 line-clamp-3 text-xs text-neutral-600">
          {toPlainText(post.details)}
        </p>
      </Link>
    </li>
  );
}
