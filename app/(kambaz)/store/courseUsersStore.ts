"use client";

import { create } from "zustand";

export type CourseUser = {
  _id: string;
  firstName: string;
  lastName: string;
  role: string;
};

// people in the open course, from the server, for author names and post to
type CourseUsersStore = {
  users: CourseUser[];
  setUsers: (users: CourseUser[]) => void;
};

export const useCourseUsersStore = create<CourseUsersStore>((set) => ({
  users: [],
  setUsers: (users) => set({ users }),
}));

// "Tony Stark", or a fallback when they left the course
export const nameOf = (users: CourseUser[], userId: string) => {
  const user = users.find((u) => u._id === userId);
  return user ? `${user.firstName} ${user.lastName}` : "Unknown user";
};
