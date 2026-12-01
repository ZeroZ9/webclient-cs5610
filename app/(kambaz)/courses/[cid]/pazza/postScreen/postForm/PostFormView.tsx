"use client";

import { useState } from "react";
import Link from "next/link";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { useAccountContext } from "../../../../../account/AccountContext";
import { usePostsStore } from "../../../../../store/postsStore";
import { isInstructor, type Post } from "../../../../../store/pazzaTypes";
import { useCourseUsersStore } from "../../../../../store/courseUsersStore";
import { tryOrAlert } from "../../viewModels/shared/errors";
import * as client from "../../client";
import { useShallow } from "zustand/react/shallow";
import { useFoldersStore } from "../../../../../store/foldersStore";
import {
  draftFromPost,
  payloadFromDraft,
  emptyDraft,
  validateDraft,
  type PostDraft,
  type PostDraftErrors,
} from "../../viewModels/postForm/postForm";
import RichTextEditor from "../RichTextEditor";
import FormRow from "./FormRow";
import PostTypeField from "./PostTypeField";
import PostToField from "./PostToField";
import FolderSelectField from "./FolderSelectField";
import SummaryField from "./SummaryField";

// The post form, used for both:
//   New Post  (no post prop, URL ?new=1)        -> addPost
//   Edit Post (post prop, URL ?post=<id>&edit=1) -> updatePost
// Holds the draft and puts the fields together; each field is its own component.
export default function PostFormView({ post }: { post?: Post }) {
  const { cid } = useParams<{ cid: string }>();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currentUser } = useAccountContext();
  const users = useCourseUsersStore((state) => state.users);
  const addPost = usePostsStore((state) => state.addPost);
  const updatePost = usePostsStore((state) => state.updatePost);
  const folders = useFoldersStore(
    useShallow((state) => state.folders.filter((f) => f.course === cid)),
  );
  const isEdit = !!post;

  // Edit starts from the post's values, New starts empty
  const [draft, setDraft] = useState<PostDraft>(() =>
    post ? draftFromPost(post) : emptyDraft,
  );
  const [errors, setErrors] = useState<PostDraftErrors>({});
  // Change some fields of the draft, keep the rest.
  // (current) => ... always starts from the latest draft, even if an old onChange calls it.
  const update = (changes: Partial<PostDraft>) =>
    setDraft((current) => ({ ...current, ...changes }));

  if (!currentUser) {
    return (
      <div className="p-4 text-sm text-neutral-600">
        Please sign in to create a post.
      </div>
    );
  }

  // the course roster from the server, minus the author (you don't share with yourself)
  const authorId = post?.author ?? currentUser._id;
  const courseUsers = users.filter((user) => user._id !== authorId);

  // Cancel: drop ?new (back to Class at a Glance) or ?edit (back to the post),
  // keeping the rest of the URL such as the folder filter
  const cancelParams = new URLSearchParams(searchParams.toString());
  cancelParams.delete(isEdit ? "edit" : "new");
  const cancelQuery = cancelParams.toString();
  const cancelHref = cancelQuery ? `${pathname}?${cancelQuery}` : pathname;

  // server first, the store keeps what it saved
  const submit = async () => {
    const found = validateDraft(draft);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    await tryOrAlert(async () => {
      if (post) {
        updatePost(await client.updatePost(post._id, payloadFromDraft(draft)));
        router.push(cancelHref); // back to the post
        return;
      }
      const created = await client.createPost(cid, payloadFromDraft(draft));
      addPost(created);
      // open the new post, without the folder filter so it's sure to be listed
      router.push(`${pathname}?post=${created._id}`);
    });
  };

  const submitLabel = isEdit
    ? "Save Changes"
    : draft.type === "QUESTION"
      ? "Post My Question"
      : "Post My Note";

  return (
    <form
      id={isEdit ? "wd-pazza-edit-post" : "wd-pazza-new-post"}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="m-4 flex flex-col gap-5 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm"
    >
      <PostTypeField value={draft.type} onChange={(type) => update({ type })} />

      <PostToField
        visibility={draft.visibility}
        visibleTo={draft.visibleTo}
        courseUsers={courseUsers}
        error={errors.visibleTo}
        onVisibilityChange={(visibility) => update({ visibility })}
        onVisibleToChange={(visibleTo) => update({ visibleTo })}
      />

      <FolderSelectField
        folders={folders}
        selected={draft.folders}
        manageHref={
          isInstructor(currentUser.role)
            ? `/courses/${cid}/pazza/manage`
            : undefined
        }
        error={errors.folders}
        onChange={(folders) => update({ folders })}
      />

      <SummaryField
        value={draft.summary}
        error={errors.summary}
        onChange={(summary) => update({ summary })}
      />

      <FormRow label="Details" error={errors.details}>
        <RichTextEditor
          id="wd-pazza-post-details-input"
          placeholder="Write the details of your question or note..."
          value={draft.details}
          onChange={(details) => update({ details })}
          invalid={!!errors.details}
        />
      </FormRow>

      {/* Buttons */}
      <div className="flex flex-wrap items-center gap-2 md:ps-32">
        <button
          type="submit"
          id="wd-pazza-post-submit"
          className="rounded bg-red-700 px-4 py-1.5 text-sm font-medium text-white"
        >
          {submitLabel}
        </button>
        <Link
          href={cancelHref}
          id="wd-pazza-post-cancel"
          className="rounded border border-neutral-300 bg-white px-4 py-1.5 text-sm text-neutral-700 no-underline"
        >
          Cancel
        </Link>
        <span className="text-xs text-neutral-500">* Required fields</span>
      </div>
    </form>
  );
}
