// TEMPORARY dummy data to check the Pazza UI. Replaced by the server in later steps.
// Dates are relative to now so posts always land in Today / Yesterday / Last Week / older weeks.
import type { Post } from "../../../../../store/pazzaTypes";

const hoursAgo = (hours: number) =>
  new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
const daysAgo = (days: number) => hoursAgo(days * 24);

// Users from users.json: 678 Nick Fury (FACULTY), 456 Natasha Romanoff (TA),
// 123 Tony Stark, 234 Bruce Wayne, 345 Steve Rogers (STUDENT)
type DummyPost = Omit<Post, "_id" | "course" | "updatedAt">;

const DUMMY: DummyPost[] = [
  {
    type: "QUESTION",
    summary: "How to make buttons sit on the right of the assignment editor?",
    details:
      "<p>In Homework one, we are implementing an assignment editor page. At the bottom of the page, we need to create two buttons, Cancel and Save, and they should sit on the right side. I tried <code>float-end</code> but it does not work with Tailwind.</p>",
    folders: ["hw1"],
    author: "123",
    visibility: "CLASS",
    visibleTo: [],
    viewedBy: ["123", "678"],
    createdAt: hoursAgo(2),
  },
  {
    type: "QUESTION",
    summary: "Clarification on Lab 1",
    details:
      "<p>In the anchor tag part of lab 1 (bottom of page 17), we are asked to create another link to your code repository on GitHub. Should it open in a new tab?</p>",
    folders: ["hw1", "logistics"],
    author: "234",
    visibility: "CLASS",
    visibleTo: [],
    viewedBy: ["234"],
    createdAt: hoursAgo(5),
  },
  {
    type: "NOTE",
    summary: "Natasha Romanoff - Office hours this week",
    details:
      "<p>Hello everyone, I'm holding office hours from 9 to 10:30am EST. Feel free to drop by if you have any questions through the Zoom link on the course page.</p>",
    folders: ["office_hours"],
    author: "456",
    visibility: "CLASS",
    visibleTo: [],
    viewedBy: ["456", "123", "234", "345"],
    createdAt: daysAgo(1),
  },
  {
    type: "QUESTION",
    summary: "Grade for Assignment 1",
    details:
      "<p>Hi Professor,</p><p>My grade for Assignment 1 is showing as 0% on Canvas. Is this the final grade or is it still being graded?</p><p>Thank you,<br>Steve</p>",
    folders: ["hw1"],
    author: "345",
    visibility: "INDIVIDUAL",
    visibleTo: ["INSTRUCTORS"],
    viewedBy: ["345"],
    createdAt: daysAgo(1.3),
  },
  {
    type: "NOTE",
    summary: "Search for Teammates!",
    details:
      "<p>Use this post to find teammates for the final project. Reply with your name, time zone, and what you'd like to build.</p>",
    folders: ["project"],
    author: "678",
    visibility: "CLASS",
    visibleTo: [],
    viewedBy: ["678", "123"],
    createdAt: daysAgo(4),
  },
  {
    type: "QUESTION",
    summary: "Is the midterm open book?",
    details:
      "<p>Are we allowed to use our notes or the course slides during the midterm exam?</p>",
    folders: ["exam"],
    author: "123",
    visibility: "CLASS",
    visibleTo: [],
    viewedBy: ["123", "234", "678"],
    createdAt: daysAgo(6),
  },
  {
    type: "NOTE",
    summary: "Welcome to the course",
    details:
      "<p>Welcome everyone! Please read the syllabus and set up your development environment before the first lab.</p>",
    folders: ["logistics", "other"],
    author: "678",
    visibility: "CLASS",
    visibleTo: [],
    viewedBy: ["678", "123", "234", "345", "456"],
    createdAt: daysAgo(16),
  },
];

// The dummy posts, for whichever course is open
export const dummyPostsFor = (courseId: string): Post[] =>
  DUMMY.map((post, i) => ({
    ...post,
    _id: `${courseId}-dummy-${i + 1}`,
    course: courseId,
    updatedAt: post.createdAt,
  }));
