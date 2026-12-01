import { usePostsStore } from "../../../../../store/postsStore";
import { useAnswersStore } from "../../../../../store/answersStore";
import { useFollowupsStore } from "../../../../../store/followupsStore";
import { useFoldersStore } from "../../../../../store/foldersStore";
import {
  useCourseUsersStore,
  type CourseUser,
} from "../../../../../store/courseUsersStore";
import * as coursesClient from "../../../../client";
import * as client from "../../client";

// fetch everything pazza shows for a course and fill the stores.
// runs again when the user changes, since what you can see depends on who you are
export async function loadPazzaData(
  courseId: string,
  currentUser: CourseUser | null,
) {
  const [folders, posts, answers, followups, roster] = await Promise.all([
    client.findFoldersForCourse(courseId),
    client.findPostsForCourse(courseId),
    client.findAnswersForCourse(courseId),
    client.findFollowupsForCourse(courseId),
    coursesClient.findUsersForCourse(courseId) as Promise<CourseUser[]>,
  ]);

  // replace this course's old answers/followups too, not just the new posts'
  const oldPostIds = usePostsStore
    .getState()
    .posts.filter((p) => p.course === courseId)
    .map((p) => p._id);
  const postIds = [...oldPostIds, ...posts.map((p) => p._id)];

  useFoldersStore.getState().setFolders(courseId, folders);
  usePostsStore.getState().setPosts(courseId, posts);
  useAnswersStore.getState().setAnswers(postIds, answers);
  useFollowupsStore.getState().setFollowups(postIds, followups);

  // admins can open a course without being enrolled, keep their own name
  const users =
    currentUser && !roster.some((u) => u._id === currentUser._id)
      ? [...roster, currentUser]
      : roster;
  useCourseUsersStore.getState().setUsers(users);
}
