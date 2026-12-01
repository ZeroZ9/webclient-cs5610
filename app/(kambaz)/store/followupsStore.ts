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
  // deleting a followup also deletes the replies under it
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
  // takes every reply under it too, however deep
  deleteFollowup: (followupId) =>
    set((state) => {
      const gone = new Set([followupId]);
      let grew = true;
      while (grew) {
        grew = false;
        for (const f of state.followups)
          if (f.parent && gone.has(f.parent) && !gone.has(f._id)) {
            gone.add(f._id);
            grew = true;
          }
      }
      return { followups: state.followups.filter((f) => !gone.has(f._id)) };
    }),
  deleteFollowupsForPost: (postId) =>
    set((state) => ({
      followups: state.followups.filter((f) => f.post !== postId),
    })),
}));
