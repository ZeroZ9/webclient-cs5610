"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  FaCaretDown,
  FaQuestion,
  FaRegStickyNote,
  FaUserCircle,
} from "react-icons/fa";
import { useAccountContext } from "../../../../account/AccountContext";
import { usePostsStore } from "../../../../store/postsStore";
import { useAnswersStore } from "../../../../store/answersStore";
import { useFollowupsStore } from "../../../../store/followupsStore";
import { useFoldersStore } from "../../../../store/foldersStore";
import {
  nameOf,
  useCourseUsersStore,
} from "../../../../store/courseUsersStore";
import { tryOrAlert } from "../viewModels/shared/errors";
import * as client from "../client";
import { isInstructor, type Post } from "../../../../store/pazzaTypes";
import { canEditPost } from "../viewModels/shared/visibility";
import { richTextClasses, sanitizeHtml } from "../viewModels/shared/sanitize";
import { formatDateTime } from "../viewModels/shared/dates";
import AnswerSectionView from "./answers/AnswerSectionView";
import FollowupSectionView from "./followups/FollowupSectionView";

// One post on the right side: header, summary, details, folders, author, edit/actions,
// then sections for answers (questions only) and followup discussions
export default function PostView({ post }: { post: Post }) {
  const { currentUser } = useAccountContext();
  const users = useCourseUsersStore((state) => state.users);
  const [actionsOpen, setActionsOpen] = useState(false);

  const author = users.find((u) => u._id === post.author);
  const authorName = nameOf(users, post.author);
  const byInstructor = isInstructor(author?.role);
  const canEdit = canEditPost(post, currentUser);
  const isQuestion = post.type === "QUESTION";
  const views = post.viewedBy.length;
  const edited = post.updatedAt > post.createdAt; // ISO strings compare in time order

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const deletePost = usePostsStore((state) => state.deletePost);
  const deleteAnswersForPost = useAnswersStore(
    (state) => state.deleteAnswersForPost,
  );
  const deleteFollowupsForPost = useFollowupsStore(
    (state) => state.deleteFollowupsForPost,
  );
  const folders = useFoldersStore((state) => state.folders);
  const folderNames = Object.fromEntries(folders.map((f) => [f._id, f.name]));

  // The current URL with some params changed (null removes one); keeps the folder filter
  const hrefWith = (changes: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value === null) params.delete(key);
      else params.set(key, value);
    }
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };
  const editHref = hrefWith({ edit: "1" });

  const onDelete = async () => {
    setActionsOpen(false);
    if (!window.confirm("Delete this post? This cannot be undone.")) return;
    // the server also deletes its answers and followups
    const ok = await tryOrAlert(() => client.deletePost(post._id));
    if (!ok) return;
    deletePost(post._id);
    deleteAnswersForPost(post._id);
    deleteFollowupsForPost(post._id);
    // Back to Class at a Glance
    router.push(hrefWith({ post: null, edit: null }));
  };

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
          {edited && (
            <span
              id="wd-pazza-post-edited"
              title={`Edited ${formatDateTime(post.updatedAt)}`}
              className="text-xs text-neutral-500 italic"
            >
              (edited)
            </span>
          )}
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

        {/* Details: HTML from the rich text editor, sanitized so it can't run scripts */}
        <div
          id="wd-pazza-post-details"
          className={richTextClasses}
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.details) }}
        />

        {/* Folders */}
        <div id="wd-pazza-post-folders" className="mt-3 flex flex-wrap gap-1.5">
          {/* post keeps folder ids, show the current name so renames show up */}
          {post.folders.map((folderId) => (
            <span
              key={folderId}
              className="rounded bg-[#9fe2bf5b] px-2 py-0.5 text-xs font-medium text-sky-800"
            >
              {folderNames[folderId] ?? folderId}
            </span>
          ))}
        </div>

        {/* Footer: Edit and Actions (author and instructors only) */}
        {canEdit && (
          <div className="mt-4 flex justify-end border-t border-neutral-200 pt-3">
            <div className="relative flex items-center gap-2">
              <Link
                href={editHref}
                id="wd-pazza-post-edit"
                className="rounded bg-red-700 px-3 py-1 text-sm font-medium text-white no-underline"
              >
                Edit
              </Link>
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
                  <li>
                    <Link
                      href={editHref}
                      id="wd-pazza-post-action-edit"
                      className="block w-full rounded px-2 py-1 text-left text-sm text-neutral-700 no-underline hover:bg-neutral-100"
                    >
                      Edit
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      id="wd-pazza-post-action-delete"
                      onClick={onDelete}
                      className="w-full rounded px-2 py-1 text-left text-sm text-red-700 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </li>
                </ul>
              )}
            </div>
          </div>
        )}
      </article>

      {/* answers, questions only; key resets the form when switching posts */}
      {isQuestion && (
        <>
          <AnswerSectionView
            key={`${post._id}-STUDENT`}
            post={post}
            role="STUDENT"
          />
          <AnswerSectionView
            key={`${post._id}-INSTRUCTOR`}
            post={post}
            role="INSTRUCTOR"
          />
        </>
      )}

      {/* followups, every post; key resets the open forms when switching posts */}
      <FollowupSectionView key={post._id} post={post} />
    </div>
  );
}
