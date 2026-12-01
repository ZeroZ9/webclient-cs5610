"use client";

import { useShallow } from "zustand/react/shallow";
import { useFollowupsStore } from "../../../../../store/followupsStore";
import { repliesFor } from "../../viewModels/followups/followups";
import FollowupItemView from "./FollowupItemView";
import ReplyBoxView from "./ReplyBoxView";

// replies under a discussion or a reply; each reply can be replied to,
// so this renders itself again one level deeper
export default function ReplyListView({
  postId,
  parentId,
}: {
  postId: string;
  parentId: string;
}) {
  // useShallow since repliesFor builds a new array every time
  const replies = useFollowupsStore(
    useShallow((state) => repliesFor(state.followups, parentId)),
  );
  if (replies.length === 0) return null;

  return (
    <ul className="m-0 ml-3 flex list-none flex-col gap-3 border-l-2 border-neutral-200 ps-4">
      {replies.map((reply) => {
        const id = `wd-pazza-reply-${reply._id}`;
        return (
          <li key={reply._id} className="flex flex-col gap-2">
            <FollowupItemView id={id} followup={reply} />
            <ReplyBoxView
              id={`${id}-reply`}
              postId={postId}
              parentId={reply._id}
              prompt="Reply"
              compact
            />
            <ReplyListView postId={postId} parentId={reply._id} />
          </li>
        );
      })}
    </ul>
  );
}
