"use client";

import { create } from "zustand";
import type { Answer } from "./pazzaTypes";

// answers for every post, one shared answer per post and role
type AnswersStore = {
  answers: Answer[];
  // swap out the answers of these posts, keep the others
  setAnswers: (postIds: string[], answers: Answer[]) => void;
  addAnswer: (answer: Answer) => void;
  updateAnswer: (answer: Answer) => void;
  deleteAnswer: (answerId: string) => void;
  // used when a post gets deleted
  deleteAnswersForPost: (postId: string) => void;
};

export const useAnswersStore = create<AnswersStore>((set) => ({
  answers: [],
  setAnswers: (postIds, answers) =>
    set((state) => ({
      answers: [
        ...state.answers.filter((a) => !postIds.includes(a.post)),
        ...answers,
      ],
    })),
  addAnswer: (answer) =>
    set((state) => ({ answers: [...state.answers, answer] })),
  updateAnswer: (answer) =>
    set((state) => ({
      answers: state.answers.map((a) => (a._id === answer._id ? answer : a)),
    })),
  deleteAnswer: (answerId) =>
    set((state) => ({
      answers: state.answers.filter((a) => a._id !== answerId),
    })),
  deleteAnswersForPost: (postId) =>
    set((state) => ({
      answers: state.answers.filter((a) => a.post !== postId),
    })),
}));
