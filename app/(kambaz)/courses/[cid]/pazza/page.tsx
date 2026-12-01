"use client";

import { Suspense, useState } from "react";
import SideBarView from "./sidebar/SideBarView";
import PostScreenView from "./postScreen/PostScreenView";

// Questions and Answers Screen (Q&AS): posts sidebar on the left, post screen on the right
export default function PazzaQA() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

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
