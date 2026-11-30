"use client";

import { create } from "zustand";
import type { Followup } from "./pazzaTypes";

// followup discussions and their replies for every post
type FollowupsStore = {
  followups: Followup[];
  // swap out the followups of these posts, keep the others
  setFollowups: (postIds: string[], followups: Followup[]) => void;
  addFollowup: (followup: Followup) => void;
  updateFollowup: (followup: Followup) => void;
  // deleting a discussion also deletes its replies
  deleteFollowup: (followupId: string) => void;
  // used when a post gets deleted
  deleteFollowupsForPost: (postId: string) => void;
};

export const useFollowupsStore = create<FollowupsStore>((set) => ({
  followups: [],
  setFollowups: (postIds, followups) =>
    set((state) => ({
      followups: [
        ...state.followups.filter((f) => !postIds.includes(f.post)),
        ...followups,
      ],
    })),
  addFollowup: (followup) =>
    set((state) => ({ followups: [...state.followups, followup] })),
  updateFollowup: (followup) =>
    set((state) => ({
      followups: state.followups.map((f) =>
        f._id === followup._id ? followup : f,
      ),
    })),
  deleteFollowup: (followupId) =>
    set((state) => ({
      followups: state.followups.filter(
        (f) => f._id !== followupId && f.parent !== followupId,
      ),
    })),
  deleteFollowupsForPost: (postId) =>
    set((state) => ({
      followups: state.followups.filter((f) => f.post !== postId),
    })),
}));
