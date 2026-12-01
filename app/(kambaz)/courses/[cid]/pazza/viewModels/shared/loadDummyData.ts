import { usePostsStore } from "../../../../../store/postsStore";
import { useAnswersStore } from "../../../../../store/answersStore";
import { useFollowupsStore } from "../../../../../store/followupsStore";
import { useFoldersStore } from "../../../../../store/foldersStore";
import { dummyPostsFor } from "./dummyPosts";
import { defaultFoldersFor } from "./folders";
import { dummyAnswersFor } from "../answers/dummyAnswers";
import { dummyFollowupsFor } from "../followups/dummyFollowups";

// temporary: fill the stores with dummy data the first time a course is opened,
// so what you add isn't wiped when you come back. replaced by the server later
export function loadDummyData(courseId: string) {
  const { folders, setFolders } = useFoldersStore.getState();
  if (!folders.some((f) => f.course === courseId))
    setFolders(courseId, defaultFoldersFor(courseId));

  const { posts, setPosts } = usePostsStore.getState();
  if (posts.some((p) => p.course === courseId)) return;
  const dummyPosts = dummyPostsFor(courseId);
  const postIds = dummyPosts.map((p) => p._id);
  setPosts(courseId, dummyPosts);
  useAnswersStore.getState().setAnswers(postIds, dummyAnswersFor(courseId));
  useFollowupsStore
    .getState()
    .setFollowups(postIds, dummyFollowupsFor(courseId));
}
