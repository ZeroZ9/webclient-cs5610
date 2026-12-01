"use client";

import { useAccountContext } from "../../../../../account/AccountContext";
import { useFollowupsStore } from "../../../../../store/followupsStore";
import type { Followup, Post } from "../../../../../store/pazzaTypes";
import { canResolve } from "../../viewModels/followups/followups";
import { tryOrAlert } from "../../viewModels/shared/errors";
import * as client from "../../client";
import FollowupItemView from "./FollowupItemView";
import ReplyListView from "./ReplyListView";
import ReplyBoxView from "./ReplyBoxView";

// one discussion: the resolved toggle, its reply tree, and a reply box
export default function DiscussionView({
  post,
  discussion,
}: {
  post: Post;
  discussion: Followup;
}) {
  const { currentUser } = useAccountContext();
  const updateFollowup = useFollowupsStore((state) => state.updateFollowup);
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

      {/* replies, and replies to replies, indented under the discussion */}
      <ReplyListView postId={post._id} parentId={discussion._id} />

      <div className="ps-4">
        <ReplyBoxView
          id={`${id}-reply`}
          postId={post._id}
          parentId={discussion._id}
          prompt="Reply to this followup discussion"
        />
      </div>
    </li>
  );
}
