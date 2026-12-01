"use client";

import { useState } from "react";
import { useAccountContext } from "../../../../../account/AccountContext";
import { useFollowupsStore } from "../../../../../store/followupsStore";
import { tryOrAlert } from "../../viewModels/shared/errors";
import * as client from "../../client";
import ContentFormView from "../ContentFormView";

// a reply button that opens the editor, used under discussions and under replies
export default function ReplyBoxView({
  id,
  postId,
  parentId,
  prompt,
  compact = false,
}: {
  id: string;
  postId: string;
  parentId: string;
  prompt: string;
  compact?: boolean;
}) {
  const { currentUser } = useAccountContext();
  const addFollowup = useFollowupsStore((state) => state.addFollowup);
  const [replying, setReplying] = useState(false);

  if (!currentUser) return null;

  if (replying) {
    return (
      <ContentFormView
        id={`${id}-form`}
        label="Reply"
        placeholder="Write a reply..."
        submitLabel="Reply"
        onSubmit={async (content) => {
          const ok = await tryOrAlert(async () =>
            addFollowup(await client.createFollowup(postId, parentId, content)),
          );
          if (ok) setReplying(false);
        }}
        onCancel={() => setReplying(false)}
      />
    );
  }

  // small text link under a reply, a full width box under a discussion
  return (
    <button
      type="button"
      id={id}
      onClick={() => setReplying(true)}
      className={
        compact
          ? "self-start border-0 bg-transparent p-0 text-xs font-medium text-red-700 hover:underline"
          : "w-full rounded border border-neutral-300 bg-white px-3 py-1.5 text-left text-sm text-neutral-500 hover:bg-neutral-50"
      }
    >
      {prompt}
    </button>
  );
}
