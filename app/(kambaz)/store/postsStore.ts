"use client";

import { create } from "zustand";
import type { Post } from "./pazzaTypes";

// Pazza posts for every course the user has opened.
// Filled from the server by loadPazzaData.
type PostsStore = {
  posts: Post[];
  // Replace one course's posts (other courses are kept)
  setPosts: (courseId: string, posts: Post[]) => void;
  addPost: (post: Post) => void;
  updatePost: (post: Post) => void;
  deletePost: (postId: string) => void;
  // deleted folders get taken off every post
  removeFoldersFromPosts: (folderIds: string[]) => void;
};

export const usePostsStore = create<PostsStore>((set) => ({
  posts: [],
  setPosts: (courseId, posts) =>
    set((state) => ({
      posts: [...state.posts.filter((p) => p.course !== courseId), ...posts],
    })),
  addPost: (post) => set((state) => ({ posts: [...state.posts, post] })),
  updatePost: (post) =>
    set((state) => ({
      posts: state.posts.map((p) => (p._id === post._id ? post : p)),
    })),
  deletePost: (postId) =>
    set((state) => ({ posts: state.posts.filter((p) => p._id !== postId) })),
  removeFoldersFromPosts: (folderIds) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p.folders.some((id) => folderIds.includes(id))
          ? { ...p, folders: p.folders.filter((id) => !folderIds.includes(id)) }
          : p,
      ),
    })),
}));
