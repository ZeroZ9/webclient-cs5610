"use client";

import { useAccountContext } from "../../../../../account/AccountContext";
import type { Answer } from "../../../../../store/pazzaTypes";
import { richTextClasses, sanitizeHtml } from "../../viewModels/sanitize";

const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

// the shared answer, plus edit/delete for whoever can change it
export default function AnswerView({
  id,
  answer,
  canEdit,
  onEdit,
  onDelete,
}: {
  id: string;
  answer: Answer;
  canEdit: boolean;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const { users } = useAccountContext();
  const author = users.find((u) => u._id === answer.author);
  const authorName = author
    ? `${author.firstName} ${author.lastName}`
    : "Unknown user";
  const edited = answer.updatedAt > answer.createdAt;

  return (
    <div id={id} className="flex flex-col gap-3">
      <div
        className={richTextClasses}
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(answer.content) }}
      />
      {/* same button style as the question, edit + delete on the right */}
      <div className="flex flex-wrap items-center gap-2 border-t border-neutral-200 pt-3 text-xs text-neutral-500">
        <span>
          {edited ? "Updated" : "Answered"} {formatDateTime(answer.updatedAt)}{" "}
          by <span className="font-medium text-neutral-700">{authorName}</span>
        </span>
        {canEdit && (
          <div className="ms-auto flex items-center gap-2">
            <button
              type="button"
              id={`${id}-edit`}
              onClick={onEdit}
              className="rounded bg-red-700 px-3 py-1 text-sm font-medium text-white"
            >
              Edit
            </button>
            <button
              type="button"
              id={`${id}-delete`}
              onClick={onDelete}
              className="rounded border border-neutral-300 px-3 py-1 text-sm text-neutral-700 hover:bg-neutral-100"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
