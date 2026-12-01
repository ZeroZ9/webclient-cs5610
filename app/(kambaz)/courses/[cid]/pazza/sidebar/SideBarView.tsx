"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import { useAccountContext } from "../../../../account/AccountContext";
import { useCourseUsersStore } from "../../../../store/courseUsersStore";
import { isInstructor } from "../../../../store/pazzaTypes";
import { usePostsStore } from "../../../../store/postsStore";
import { canSeePost } from "../viewModels/shared/visibility";
import PostListItem from "./PostListItem";
import PostGroupSection from "./PostGroupSection";
import { groupPosts } from "../viewModels/sidebar/groupPosts";
import {
  FaCaretLeft,
  FaCaretRight,
  FaRegFileAlt,
  FaSearch,
} from "react-icons/fa";

// List of Posts Sidebar (LOPS): toggle button, New Post, search, and (Step 3) the list of posts
export default function SideBarView({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState("");

  // New Post opens the form on the right (?new=1), keeping the selected folder
  const newPostParams = new URLSearchParams(searchParams.toString());
  newPostParams.delete("post");
  newPostParams.set("new", "1");

  const { cid } = useParams<{ cid: string }>();
  const allPosts = usePostsStore((state) => state.posts);
  const { currentUser } = useAccountContext();
  const users = useCourseUsersStore((state) => state.users);
  const roleOf = (userId: string) => users.find((u) => u._id === userId)?.role;
  const folder = searchParams.get("folder");
  const selectedPostId = searchParams.get("post");

  // Private posts are hidden unless canSeePost allows them (rule lives in ../visibility.ts)
  const query = search.trim().toLowerCase();
  const visiblePosts = allPosts
    .filter((post) => post.course === cid)
    .filter((post) => canSeePost(post, currentUser))
    .filter((post) => !folder || post.folders.includes(folder))
    .filter(
      (post) =>
        !query ||
        post.summary.toLowerCase().includes(query) ||
        post.details.toLowerCase().includes(query),
    )
    // Newest first
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  // Clicking a post opens it on the right (?post=<id>), keeping the selected folder
  // clicking the open post again closes it, back to class at a glance
  const postHref = (postId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("new");
    params.delete("edit");
    if (postId === selectedPostId) params.delete("post");
    else params.set("post", postId);
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  // Hidden: only a thin strip with the ▶ button, so the sidebar can be shown again
  if (!open) {
    return (
      <div className="border-e border-neutral-300 bg-neutral-100">
        <button
          type="button"
          id="wd-pazza-toggle-sidebar"
          onClick={onToggle}
          className="p-2 text-xl text-neutral-600 hover:text-red-700"
          aria-label="Show list of posts"
          title="Show list of posts"
        >
          <FaCaretRight />
        </button>
      </div>
    );
  }

  return (
    <aside
      id="wd-pazza-posts-sidebar"
      className="flex w-full shrink-0 flex-col border-e border-neutral-300 bg-white md:w-80"
    >
      {/* Toggle List of Posts Sidebar (TLOPS) */}
      <div className="flex items-center border-b border-neutral-300">
        <button
          type="button"
          id="wd-pazza-toggle-sidebar"
          onClick={onToggle}
          className="p-2 text-xs text-neutral-600 hover:text-red-700 items-center"
          aria-label="Hide list of posts"
          title="Hide list of posts"
        >
          <FaCaretLeft /> hide side bar
        </button>
      </div>

      {/* New Post Button (NPB) and Search Posts Field (SPF) */}
      <div className="flex gap-2 border-b border-neutral-300 p-2">
        <Link
          href={`${pathname}?${newPostParams.toString()}`}
          id="wd-pazza-new-post"
          className="inline-flex shrink-0 items-center gap-1 rounded bg-[#9FE2BF] px-3 py-1.5 text-sm font-medium text-black no-underline"
        >
          <FaRegFileAlt /> New Post
        </Link>
        <div className="relative min-w-0 flex-1">
          <FaSearch className="pointer-events-none absolute top-1/2 left-2 -translate-y-1/2 text-sm text-neutral-400" />
          <input
            id="wd-pazza-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            aria-label="Search posts"
            className="w-full rounded border border-neutral-300 py-1.5 pr-2 pl-7 text-sm"
          />
        </div>
      </div>

      {/* List of Posts (LOP): grouped, filtered posts come in Step 3 */}
      {visiblePosts.length === 0 ? (
        <div id="wd-pazza-post-list" className="p-4 text-sm text-neutral-500">
          No posts found
        </div>
      ) : (
        <ul id="wd-pazza-post-list" className="bg-gray-50 m-0 list-none p-0">
          {groupPosts(visiblePosts).map((group) => (
            <PostGroupSection
              key={group.key}
              groupKey={group.key}
              label={group.label}
              count={group.posts.length}
            >
              {group.posts.map((post) => (
                <PostListItem
                  key={post._id}
                  post={post}
                  href={postHref(post._id)}
                  selected={post._id === selectedPostId}
                  byInstructor={isInstructor(roleOf(post.author))}
                />
              ))}
            </PostGroupSection>
          ))}
        </ul>
      )}
    </aside>
  );
}
