"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useAccountContext } from "../../../../account/AccountContext";
import { usePostsStore } from "../../../../store/postsStore";
import { canEditPost, canSeePost } from "../viewModels/visibility";
import PostView from "./PostView";
import PostFormView from "./postForm/PostFormView";

// Post Screen (PS): the right side of Q&A. What it shows depends on the URL:
//   ?new=1               -> New Post form
//   ?post=<id>&edit=1    -> Edit Post form (author and instructors; others just see the post)
//   ?post=<id>           -> that post (or "Post not found")
//   neither              -> Class at a Glance (Step 8)
export default function PostScreenView() {
  const searchParams = useSearchParams();
  const { currentUser } = useAccountContext();
  const posts = usePostsStore((state) => state.posts);
  const viewPost = usePostsStore((state) => state.viewPost);
  const postId = searchParams.get("post");
  const isNew = searchParams.get("new") === "1";
  const isEdit = searchParams.get("edit") === "1";

  const post = postId ? posts.find((p) => p._id === postId) : undefined;
  const canSee = !!post && canSeePost(post, currentUser);

  // Opening a post counts a view (once per user); the store ignores repeat views
  useEffect(() => {
    if (postId && canSee && currentUser) viewPost(postId, currentUser._id);
  }, [postId, canSee, currentUser, viewPost]);

  if (isNew) {
    return <PostFormView />;
  }

  if (postId) {
    // Missing and not-allowed look the same, so private posts don't leak that they exist
    if (!post || !canSee) {
      return (
        <Placeholder
          title="Post not found"
          note="This post doesn't exist, or you don't have access to it."
        />
      );
    }
    // key: a fresh form for each post (its draft starts from that post)
    if (isEdit && canEditPost(post, currentUser)) {
      return <PostFormView key={post._id} post={post} />;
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
