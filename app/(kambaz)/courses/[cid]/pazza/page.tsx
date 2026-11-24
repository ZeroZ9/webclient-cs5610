"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import SideBarView from "./sidebar/SideBarView";
import PostScreenView from "./postScreen/PostScreenView";
import { usePostsStore } from "../../../store/postsStore";
import { dummyPostsFor } from "./viewModels/dummyPosts";

// Questions and Answers Screen (Q&AS): posts sidebar on the left, post screen on the right
export default function PazzaQA() {
  const { cid } = useParams<{ cid: string }>();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const setPosts = usePostsStore((state) => state.setPosts);

  // Load this course's posts into the store.
  // TEMPORARY: dummy posts, only the first time, so posts you create aren't wiped
  // when you come back. Later this becomes: setPosts(cid, await client.findPostsForCourse(cid))
  useEffect(() => {
    const alreadyLoaded = usePostsStore
      .getState()
      .posts.some((post) => post.course === cid);
    if (!alreadyLoaded) setPosts(cid, dummyPostsFor(cid));
  }, [cid, setPosts]);

  return (
    <div id="wd-pazza-qa" className="flex min-h-[70vh] flex-col md:flex-row">
      {/* SideBarView reads the URL's query string, which Next.js wants inside Suspense */}
      <Suspense fallback={null}>
        <SideBarView
          open={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
      </Suspense>

      {/* Post Screen (PS): Class at a Glance, a post, or the New Post form */}
      <main id="wd-pazza-post-screen" className="min-w-0 flex-1 bg-neutral-50">
        <Suspense fallback={null}>
          <PostScreenView />
        </Suspense>
      </main>
    </div>
  );
}
