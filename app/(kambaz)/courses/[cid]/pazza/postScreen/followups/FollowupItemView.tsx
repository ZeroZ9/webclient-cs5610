"use client";

import { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { useAccountContext } from "../../../../../account/AccountContext";
import { useFollowupsStore } from "../../../../../store/followupsStore";
import { isInstructor, type Followup } from "../../../../../store/pazzaTypes";
import { formatDateTime } from "../../viewModels/shared/dates";
import { canEditFollowup } from "../../viewModels/followups/followups";
import { tryOrAlert } from "../../viewModels/shared/errors";
import * as client from "../../client";
import {
  nameOf,
  useCourseUsersStore,
} from "../../../../../store/courseUsersStore";
import { richTextClasses, sanitizeHtml } from "../../viewModels/shared/sanitize";
import ContentFormView from "../ContentFormView";

// one discussion or reply: author line, content, edit/delete
// children go on the right of the author line (the resolved toggle)
export default function FollowupItemView({
  id,
  followup,
  children,
}: {
  id: string;
  followup: Followup;
  children?: React.ReactNode;
}) {
  const { currentUser } = useAccountContext();
  const users = useCourseUsersStore((state) => state.users);
  const updateFollowup = useFollowupsStore((state) => state.updateFollowup);
  const deleteFollowup = useFollowupsStore((state) => state.deleteFollowup);
  const [editing, setEditing] = useState(false);

  const author = users.find((u) => u._id === followup.author);
  const authorName = nameOf(users, followup.author);
  const edited = followup.updatedAt > followup.createdAt;
  const isReply = followup.parent !== null;
  const canEdit = canEditFollowup(followup, currentUser);

  const remove = async () => {
    const what = isReply ? "reply and the replies under it" : "discussion and its replies";
    if (!window.confirm(`Delete this ${what}? This cannot be undone.`)) return;
    await tryOrAlert(async () => {
      await client.deleteFollowup(followup._id);
      deleteFollowup(followup._id);
    });
  };

  return (
    <div id={id} className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-600">
        <FaUserCircle className="text-base text-neutral-400" />
        {isInstructor(author?.role) && (
          <span className="rounded bg-amber-100 px-1 font-medium text-amber-800">
            Instr
          </span>
        )}
        <span className="font-medium text-neutral-800">{authorName}</span>
        <span>· {formatDateTime(followup.createdAt)}</span>
        {edited && <span className="text-neutral-500 italic">(edited)</span>}
        {children && <div className="ms-auto">{children}</div>}
      </div>

      {editing ? (
        <ContentFormView
          id={`${id}-form`}
          label={isReply ? "Reply" : "Followup"}
          initial={followup.content}
          submitLabel="Save Changes"
          onSubmit={async (content) => {
            const ok = await tryOrAlert(async () =>
              updateFollowup(
                await client.updateFollowup(followup._id, content),
              ),
            );
            if (ok) setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <>
          <div
            className={richTextClasses}
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(followup.content) }}
          />
          {canEdit && (
            <div className="flex gap-2">
              <button
                type="button"
                id={`${id}-edit`}
                onClick={() => setEditing(true)}
                className="rounded border-0 bg-red-700 px-3 py-0.5 text-xs font-medium text-white"
              >
                Edit
              </button>
              <button
                type="button"
                id={`${id}-delete`}
                onClick={remove}
                className="rounded border border-neutral-300 bg-white px-3 py-0.5 text-xs text-neutral-700 hover:bg-neutral-100"
              >
                Delete
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
