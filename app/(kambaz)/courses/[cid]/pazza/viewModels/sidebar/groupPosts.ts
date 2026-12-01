import type { Post } from "../../../../../store/pazzaTypes";

export type PostGroup = {
  key: string; // stable id for React and for remembering collapsed groups
  label: string; // "Today", "Yesterday", "Last Week", or "11/2 - 11/8"
  posts: Post[];
};

const DAY_MS = 24 * 60 * 60 * 1000;

// Midnight at the start of the given date, in local time
const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

// Monday of the date's week (weeks run Monday - Sunday)
const startOfWeek = (date: Date) => {
  const day = startOfDay(date);
  const daysSinceMonday = (day.getDay() + 6) % 7; // Sun=6, Mon=0, Tue=1, ...
  return new Date(day.getTime() - daysSinceMonday * DAY_MS);
};

// 11/2
const monthDay = (date: Date) => `${date.getMonth() + 1}/${date.getDate()}`;

// Whole calendar days between two dates (0 = same day, 1 = yesterday, ...)
const daysBetween = (from: Date, to: Date) =>
  Math.round((startOfDay(to).getTime() - startOfDay(from).getTime()) / DAY_MS);

/**
 * Groups posts for the List of Posts:
 *   Today, Yesterday, Last Week (2-8 days ago), then one group per older week
 *   labeled "Monday's date - Sunday's date", e.g. "11/2 - 11/8".
 * Groups come out newest first; posts keep the order they came in (newest first).
 */
export function groupPosts(posts: Post[], now: Date = new Date()): PostGroup[] {
  const groups = new Map<string, PostGroup>();

  const add = (key: string, label: string, post: Post) => {
    if (!groups.has(key)) groups.set(key, { key, label, posts: [] });
    groups.get(key)!.posts.push(post);
  };

  for (const post of posts) {
    const created = new Date(post.createdAt);
    const daysAgo = daysBetween(created, now);

    if (daysAgo <= 0) {
      add("today", "Today", post); // also catches clocks slightly in the future
    } else if (daysAgo === 1) {
      add("yesterday", "Yesterday", post);
    } else if (daysAgo <= 8) {
      add("last-week", "Last Week", post);
    } else {
      const monday = startOfWeek(created);
      const sunday = new Date(monday.getTime() + 6 * DAY_MS);
      add(
        `week-${monday.toISOString()}`,
        `${monthDay(monday)} - ${monthDay(sunday)}`,
        post,
      );
    }
  }

  // Posts arrive newest first, so groups are created newest first too
  return [...groups.values()];
}
