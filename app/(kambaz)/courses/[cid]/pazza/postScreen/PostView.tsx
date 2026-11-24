"use client";

import { useState } from "react";
import {
  FaCaretDown,
  FaQuestion,
  FaRegStickyNote,
  FaUserCircle,
} from "react-icons/fa";
import { useAccountContext } from "../../../../account/AccountContext";
import { isInstructor, type Post } from "../../../../store/pazzaTypes";
import { canEditPost } from "../visibility";

// "Nov 22, 2026, 3:04 PM"
const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

// One post on the right side: header, summary, details, folders, author, edit/actions,
// then sections for answers (questions only) and followup discussions
export default function PostView({ post }: { post: Post }) {
  const { currentUser, users } = useAccountContext();
  const [actionsOpen, setActionsOpen] = useState(false);

  const author = users.find((u) => u._id === post.author);
  const authorName = author
    ? `${author.firstName} ${author.lastName}`
    : "Unknown user";
  const byInstructor = isInstructor(author?.role);
  const canEdit = canEditPost(post, currentUser);
  const isQuestion = post.type === "QUESTION";
  const views = post.viewedBy.length;

  return (
    <div id="wd-pazza-post-view" className="flex flex-col gap-4 p-4">
      <article className="rounded-2xl border border-neutral-300 bg-white p-4">
        {/* Author, time and view count */}
        <div
          id="wd-pazza-post-author"
          className="flex flex-wrap items-center gap-2 text-sm text-neutral-600"
        >
          <FaUserCircle className="text-lg text-neutral-400" />
          {byInstructor && (
            <span className="rounded bg-amber-100 px-1 text-xs font-medium text-amber-800">
              Instr
            </span>
          )}
          <span className="font-medium text-neutral-800">{authorName}</span>
          <span>· {formatDateTime(post.createdAt)}</span>
          <span
            id="wd-pazza-post-views"
            className="rounded bg-neutral-800 px-2 py-0.5 text-xs font-semibold text-white"
          >
            {views} {views === 1 ? "view" : "views"}
          </span>
        </div>

        {/* Post type (question / note) followed by the summary */}
        <h1
          id="wd-pazza-post-summary"
          className="mt-3 mb-2 flex flex-wrap items-baseline gap-x-2 text-xl font-bold text-neutral-900"
        >
          <span
            id="wd-pazza-post-type"
            className={`inline-flex items-center gap-1 text-base font-normal italic ${
              isQuestion ? "text-red-400" : "text-yellow-500"
            }`}
          >
            {isQuestion ? (
              <FaQuestion className="text-sm" />
            ) : (
              <FaRegStickyNote className="text-sm" />
            )}
            {isQuestion ? "question" : "note"}
          </span>
          {post.summary}
          {post.visibility === "INDIVIDUAL" && (
            <span className="rounded bg-neutral-200 px-1.5 text-xs font-medium text-neutral-700">
              Private
            </span>
          )}
        </h1>

        {/* Details: HTML from the rich text editor.
            Dummy data only for now; Step 4 sanitizes user HTML before rendering it. */}
        <div
          id="wd-pazza-post-details"
          className="text-sm leading-relaxed text-neutral-800 [&_code]:rounded [&_code]:bg-neutral-100 [&_code]:px-1 [&_p]:mb-2"
          dangerouslySetInnerHTML={{ __html: post.details }}
        />

        {/* Folders */}
        <div id="wd-pazza-post-folders" className="mt-3 flex flex-wrap gap-1.5">
          {post.folders.map((folder) => (
            // Folder ids are names for now; Step 2 maps real ids to folder names
            <span
              key={folder}
              className="rounded bg-[#9fe2bf5b] px-2 py-0.5 text-xs font-medium text-sky-800"
            >
              {folder}
            </span>
          ))}
        </div>

        {/* Footer: Edit and Actions (author and instructors only) */}
        {canEdit && (
          <div className="mt-4 flex justify-end border-t border-neutral-200 pt-3">
            <div className="relative flex items-center gap-2">
              <button
                type="button"
                id="wd-pazza-post-edit"
                disabled
                title="Editing comes in Step 4"
                className="rounded bg-red-700 px-3 py-1 text-sm font-medium text-white disabled:opacity-60"
              >
                Edit
              </button>
              <button
                type="button"
                id="wd-pazza-post-actions"
                onClick={() => setActionsOpen(!actionsOpen)}
                aria-expanded={actionsOpen}
                className="inline-flex items-center gap-1 rounded border border-neutral-300 px-2 py-1 text-sm text-neutral-700 hover:bg-neutral-100"
              >
                Actions <FaCaretDown />
              </button>
              {actionsOpen && (
                <ul className="absolute top-full right-0 z-10 m-0 mt-1 w-32 list-none rounded border border-neutral-200 bg-white p-1 shadow-md">
                  {["Edit", "Delete"].map((action) => (
                    <li key={action}>
                      <button
                        type="button"
                        disabled
                        title={`${action} comes in Step 4`}
                        className="w-full rounded px-2 py-1 text-left text-sm text-neutral-700 disabled:opacity-60"
                      >
                        {action}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </article>

      {/* Answers: questions only (Step 6) */}
      {isQuestion && (
        <>
          <Section id="wd-pazza-student-answers" title="Students' Answers">
            No student answers yet.
          </Section>
          <Section
            id="wd-pazza-instructor-answers"
            title="Instructors' Answers"
          >
            No instructor answers yet.
          </Section>
        </>
      )}

      {/* Followup discussions: every post (Step 7) */}
      <Section id="wd-pazza-followups" title="Followup discussions">
        No followup discussions yet.
      </Section>
    </div>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="rounded-2xl border border-neutral-300 bg-white shadow-sm"
    >
      <h2 className="m-0 border-b border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700">
        {title}
      </h2>
      <p className="m-0 px-4 py-3 text-sm text-neutral-500">{children}</p>
    </section>
  );
}
