"use client";

import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { useAccountContext } from "../../../../../account/AccountContext";
import { useFollowupsStore } from "../../../../../store/followupsStore";
import type { Post } from "../../../../../store/pazzaTypes";
import { discussionsFor } from "../../viewModels/followups/followups";
import { tryOrAlert } from "../../viewModels/shared/errors";
import * as client from "../../client";
import SectionView from "../SectionView";
import ContentFormView from "../ContentFormView";
import DiscussionView from "./DiscussionView";

// followup discussions card: every discussion, then a box to start a new one
export default function FollowupSectionView({ post }: { post: Post }) {
  const { currentUser } = useAccountContext();
  const discussions = useFollowupsStore(
    useShallow((state) => discussionsFor(state.followups, post._id)),
  );
  const addFollowup = useFollowupsStore((state) => state.addFollowup);
  const [starting, setStarting] = useState(false);

  return (
    <SectionView id="wd-pazza-followups" title="followup discussions">
      {discussions.length > 0 ? (
        <ul className="m-0 list-none p-0">
          {discussions.map((discussion) => (
            <DiscussionView
              key={discussion._id}
              post={post}
              discussion={discussion}
            />
          ))}
        </ul>
      ) : (
        <p className="m-0 text-sm text-neutral-500">
          No followup discussions yet.
        </p>
      )}

      {currentUser && (
        <div className="mt-3 border-t border-neutral-200 pt-3">
          {starting ? (
            <ContentFormView
              id="wd-pazza-followup-new"
              label="Followup"
              placeholder="Start a new followup discussion..."
              submitLabel="Submit"
              onSubmit={async (content) => {
                const ok = await tryOrAlert(async () =>
                  addFollowup(
                    await client.createFollowup(post._id, null, content),
                  ),
                );
                if (ok) setStarting(false);
              }}
              onCancel={() => setStarting(false)}
            />
          ) : (
            <button
              type="button"
              id="wd-pazza-followup-start"
              onClick={() => setStarting(true)}
              className="w-full rounded border border-dashed border-neutral-300 bg-white px-3 py-2 text-left text-sm text-neutral-500 hover:bg-neutral-50"
            >
              Start a new followup discussion
            </button>
          )}
        </div>
      )}
    </SectionView>
  );
}
