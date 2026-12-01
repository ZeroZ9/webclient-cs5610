"use client";

import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { useAccountContext } from "../../../../../account/AccountContext";
import { useFollowupsStore } from "../../../../../store/followupsStore";
import type { Followup, Post } from "../../../../../store/pazzaTypes";
import { canResolve, repliesFor } from "../../viewModels/followups/followups";
import { tryOrAlert } from "../../viewModels/shared/errors";
import * as client from "../../client";
import ContentFormView from "../ContentFormView";
import FollowupItemView from "./FollowupItemView";

// one discussion: the resolved toggle, its replies, and a reply box
export default function DiscussionView({
  post,
  discussion,
}: {
  post: Post;
  discussion: Followup;
}) {
  const { currentUser } = useAccountContext();
  // useShallow since repliesFor builds a new array every time
  const replies = useFollowupsStore(
    useShallow((state) => repliesFor(state.followups, discussion._id)),
  );
  const addFollowup = useFollowupsStore((state) => state.addFollowup);
  const updateFollowup = useFollowupsStore((state) => state.updateFollowup);
  const [replying, setReplying] = useState(false);
  const id = `wd-pazza-followup-${discussion._id}`;

  // switch on the left, text on the right; only who can resolve flips it
  const toggle = (
    <div className="flex items-center gap-2">
      <button
        type="button"
        role="switch"
        id={`${id}-resolve`}
        aria-checked={discussion.resolved}
        aria-label="Resolved"
        disabled={!canResolve(discussion, post, currentUser)}
        onClick={() =>
          tryOrAlert(async () =>
            updateFollowup(
              await client.setResolved(discussion._id, !discussion.resolved),
            ),
          )
        }
        className={`relative h-4 w-7 shrink-0 rounded-full border-0 p-0 transition-colors disabled:cursor-default disabled:opacity-60 ${
          discussion.resolved ? "bg-green-600" : "bg-neutral-300"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-3 w-3 rounded-full bg-white shadow transition-transform ${
            discussion.resolved ? "translate-x-3" : "translate-x-0"
          }`}
        />
      </button>
      <span
        className={`text-xs font-medium ${
          discussion.resolved ? "text-green-800" : "text-orange-700"
        }`}
      >
        {discussion.resolved ? "resolved" : "unresolved"}
      </span>
    </div>
  );

  return (
    <li className="flex flex-col gap-3 border-b border-neutral-200 py-3 last:border-b-0">
      <FollowupItemView id={id} followup={discussion}>
        {toggle}
      </FollowupItemView>

      {/* replies, indented under the discussion */}
      {replies.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-3 border-l-2 ml-5 border-neutral-200 ps-4">
          {replies.map((reply) => (
            <li key={reply._id}>
              <FollowupItemView
                id={`wd-pazza-reply-${reply._id}`}
                followup={reply}
              />
            </li>
          ))}
        </ul>
      )}

      {currentUser && (
        <div className="ps-4">
          {replying ? (
            <ContentFormView
              id={`${id}-reply-form`}
              label="Reply"
              submitLabel="Reply"
              onSubmit={async (content) => {
                const ok = await tryOrAlert(async () =>
                  addFollowup(
                    await client.createFollowup(
                      post._id,
                      discussion._id,
                      content,
                    ),
                  ),
                );
                if (ok) setReplying(false);
              }}
              onCancel={() => setReplying(false)}
            />
          ) : (
            <button
              type="button"
              id={`${id}-reply`}
              onClick={() => setReplying(true)}
              className="w-full rounded border border-neutral-300 bg-white px-3 py-1.5 text-left text-sm text-neutral-500 hover:bg-neutral-50"
            >
              Reply to this followup discussion
            </button>
          )}
        </div>
      )}
    </li>
  );
}
