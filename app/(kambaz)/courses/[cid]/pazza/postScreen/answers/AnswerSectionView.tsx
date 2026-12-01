"use client";

import { useState } from "react";
import { useAccountContext } from "../../../../../account/AccountContext";
import { useAnswersStore } from "../../../../../store/answersStore";
import type { AnswerRole, Post } from "../../../../../store/pazzaTypes";
import {
  applyAnswerEdit,
  canEditAnswer,
  canStartAnswer,
  createAnswer,
  findAnswer,
} from "../../viewModels/answers/answers";
import SectionView from "../SectionView";
import ContentFormView from "../ContentFormView";
import AnswerView from "./AnswerView";

const TEXT = {
  STUDENT: {
    id: "wd-pazza-student-answer",
    title: "the students' answer",
  },
  INSTRUCTOR: {
    id: "wd-pazza-instructor-answer",
    title: "the instructors' answer",
  },
};

// one section (students' or instructors'): show the answer, start it, or edit it
export default function AnswerSectionView({
  post,
  role,
}: {
  post: Post;
  role: AnswerRole;
}) {
  const { currentUser } = useAccountContext();
  const answer = useAnswersStore((state) =>
    findAnswer(state.answers, post._id, role),
  );
  const addAnswer = useAnswersStore((state) => state.addAnswer);
  const updateAnswer = useAnswersStore((state) => state.updateAnswer);
  const deleteAnswer = useAnswersStore((state) => state.deleteAnswer);
  const [editing, setEditing] = useState(false);
  const { id, title } = TEXT[role];

  const submit = (content: string) => {
    if (!currentUser) return;
    if (answer) updateAnswer(applyAnswerEdit(answer, content, currentUser._id));
    else addAnswer(createAnswer(post._id, role, currentUser._id, content));
    setEditing(false);
  };

  const remove = () => {
    if (!answer) return;
    if (!window.confirm("Delete this answer? This cannot be undone.")) return;
    deleteAnswer(answer._id);
  };

  // the form, the answer, or an empty state
  const body = () => {
    if (editing) {
      return (
        <ContentFormView
          id={`${id}-form`}
          label="Answer"
          initial={answer?.content}
          submitLabel={answer ? "Save Changes" : "Submit"}
          onSubmit={submit}
          onCancel={() => setEditing(false)}
        />
      );
    }
    if (answer) {
      return (
        <AnswerView
          id={`${id}-view`}
          answer={answer}
          canEdit={canEditAnswer(role, currentUser)}
          onEdit={() => setEditing(true)}
          onDelete={remove}
        />
      );
    }
    if (canStartAnswer(role, currentUser)) {
      return (
        <button
          type="button"
          id={`${id}-start`}
          onClick={() => setEditing(true)}
          className="w-full rounded border border-dashed border-neutral-300 bg-white px-3 py-2 text-left text-sm text-neutral-500 hover:bg-neutral-50"
        >
          answer
        </button>
      );
    }
    return <p className="m-0 text-sm text-neutral-500">No answer yet.</p>;
  };

  return (
    <SectionView id={id} title={title}>
      {body()}
    </SectionView>
  );
}
