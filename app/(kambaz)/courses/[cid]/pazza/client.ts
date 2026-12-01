import axios from "axios";
import type { Answer, Folder, Followup, Post } from "../../../store/pazzaTypes";

// every pazza call needs the session cookie
const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const COURSES_API = `${HTTP_SERVER}/api/courses`;
const PAZZA_API = `${HTTP_SERVER}/api/pazza`;

// what the post form sends, the server sets the rest
export type PostPayload = Pick<
  Post,
  "type" | "summary" | "details" | "folders" | "visibility" | "visibleTo"
>;

// folders
export const findFoldersForCourse = async (courseId: string) => {
  const { data } = await axiosWithCredentials.get<Folder[]>(
    `${COURSES_API}/${courseId}/pazza/folders`,
  );
  return data;
};
export const createFolder = async (courseId: string, name: string) => {
  const { data } = await axiosWithCredentials.post<Folder>(
    `${COURSES_API}/${courseId}/pazza/folders`,
    { name },
  );
  return data;
};
export const renameFolder = async (folderId: string, name: string) => {
  const { data } = await axiosWithCredentials.put<Folder>(
    `${PAZZA_API}/folders/${folderId}`,
    { name },
  );
  return data;
};
export const deleteFolders = async (courseId: string, folderIds: string[]) => {
  await axiosWithCredentials.delete(
    `${COURSES_API}/${courseId}/pazza/folders`,
    { data: { folderIds } },
  );
};

// posts
export const findPostsForCourse = async (courseId: string) => {
  const { data } = await axiosWithCredentials.get<Post[]>(
    `${COURSES_API}/${courseId}/pazza/posts`,
  );
  return data;
};
export const createPost = async (courseId: string, post: PostPayload) => {
  const { data } = await axiosWithCredentials.post<Post>(
    `${COURSES_API}/${courseId}/pazza/posts`,
    post,
  );
  return data;
};
export const updatePost = async (postId: string, post: PostPayload) => {
  const { data } = await axiosWithCredentials.put<Post>(
    `${PAZZA_API}/posts/${postId}`,
    post,
  );
  return data;
};
export const viewPost = async (postId: string) => {
  const { data } = await axiosWithCredentials.put<Post>(
    `${PAZZA_API}/posts/${postId}/view`,
  );
  return data;
};
export const deletePost = async (postId: string) => {
  await axiosWithCredentials.delete(`${PAZZA_API}/posts/${postId}`);
};

// answers
export const findAnswersForCourse = async (courseId: string) => {
  const { data } = await axiosWithCredentials.get<Answer[]>(
    `${COURSES_API}/${courseId}/pazza/answers`,
  );
  return data;
};
export const createAnswer = async (postId: string, content: string) => {
  const { data } = await axiosWithCredentials.post<Answer>(
    `${PAZZA_API}/posts/${postId}/answers`,
    { content },
  );
  return data;
};
export const updateAnswer = async (answerId: string, content: string) => {
  const { data } = await axiosWithCredentials.put<Answer>(
    `${PAZZA_API}/answers/${answerId}`,
    { content },
  );
  return data;
};
export const deleteAnswer = async (answerId: string) => {
  await axiosWithCredentials.delete(`${PAZZA_API}/answers/${answerId}`);
};

// followups, parent null starts a discussion
export const findFollowupsForCourse = async (courseId: string) => {
  const { data } = await axiosWithCredentials.get<Followup[]>(
    `${COURSES_API}/${courseId}/pazza/followups`,
  );
  return data;
};
export const createFollowup = async (
  postId: string,
  parent: string | null,
  content: string,
) => {
  const { data } = await axiosWithCredentials.post<Followup>(
    `${PAZZA_API}/posts/${postId}/followups`,
    { parent, content },
  );
  return data;
};
export const updateFollowup = async (followupId: string, content: string) => {
  const { data } = await axiosWithCredentials.put<Followup>(
    `${PAZZA_API}/followups/${followupId}`,
    { content },
  );
  return data;
};
export const setResolved = async (followupId: string, resolved: boolean) => {
  const { data } = await axiosWithCredentials.put<Followup>(
    `${PAZZA_API}/followups/${followupId}`,
    { resolved },
  );
  return data;
};
export const deleteFollowup = async (followupId: string) => {
  await axiosWithCredentials.delete(`${PAZZA_API}/followups/${followupId}`);
};
