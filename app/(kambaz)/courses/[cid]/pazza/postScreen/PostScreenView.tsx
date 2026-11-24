"use client";

import { useParams, useSearchParams } from "next/navigation";
import { useAccountContext } from "../../../../account/AccountContext";
import { dummyPostsFor } from "../dummyPosts";
import { canSeePost } from "../visibility";
import PostView from "./PostView";

// Post Screen (PS): the right side of Q&A. What it shows depends on the URL:
//   ?post=<id>  -> that post (or "Post not found")
//   ?new=1      -> New Post form (Step 4)
//   neither     -> Class at a Glance (Step 8)
export default function PostScreenView() {
  const { cid } = useParams<{ cid: string }>();
  const searchParams = useSearchParams();
  const { currentUser } = useAccountContext();
  const postId = searchParams.get("post");
  const isNew = searchParams.get("new") === "1";

  if (isNew) {
    return (
      <Placeholder title="New Post" note="The New Post form comes in Step 4." />
    );
  }

  if (postId) {
    const post = dummyPostsFor(cid).find((p) => p._id === postId);
    // Missing and not-allowed look the same, so private posts don't leak that they exist
    if (!post || !canSeePost(post, currentUser)) {
      return (
        <Placeholder
          title="Post not found"
          note="This post doesn't exist, or you don't have access to it."
        />
      );
    }
    // key: a fresh view (closed Actions menu) for each post
    return <PostView key={post._id} post={post} />;
  }

  return (
    <Placeholder
      title="Class at a Glance"
      note="Class statistics come in Step 8. Select a post on the left to view it."
    />
  );
}

function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <div className="p-4">
      <h2 className="m-0 text-xl font-semibold text-neutral-700">{title}</h2>
      <p className="mt-1 text-sm text-neutral-500">{note}</p>
    </div>
  );
}
