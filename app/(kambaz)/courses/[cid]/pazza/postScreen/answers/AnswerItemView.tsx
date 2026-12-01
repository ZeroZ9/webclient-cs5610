"use client";

import { useState } from "react";
import { useAccountContext } from "../../../../../account/AccountContext";
import { useAnswersStore } from "../../../../../store/answersStore";
import type { Answer } from "../../../../../store/pazzaTypes";
import { canEditAnswer } from "../../viewModels/answers/answers";
import { tryOrAlert } from "../../viewModels/shared/errors";
import * as client from "../../client";
import ContentFormView from "../ContentFormView";
import AnswerView from "./AnswerView";

// one answer in a section: shown, or being edited by its author / an instructor
export default function AnswerItemView({ answer }: { answer: Answer }) {
  const { currentUser } = useAccountContext();
  const updateAnswer = useAnswersStore((state) => state.updateAnswer);
  const deleteAnswer = useAnswersStore((state) => state.deleteAnswer);
  const [editing, setEditing] = useState(false);
  const id = `wd-pazza-answer-${answer._id}`;

  const save = async (content: string) => {
    const ok = await tryOrAlert(async () =>
      updateAnswer(await client.updateAnswer(answer._id, content)),
    );
    if (ok) setEditing(false);
  };

  const remove = async () => {
    if (!window.confirm("Delete this answer? This cannot be undone.")) return;
    await tryOrAlert(async () => {
      await client.deleteAnswer(answer._id);
      deleteAnswer(answer._id);
    });
  };

  if (editing) {
    return (
      <ContentFormView
        id={`${id}-form`}
        label="Answer"
        placeholder="Write your answer..."
        initial={answer.content}
        submitLabel="Save Changes"
        onSubmit={save}
        onCancel={() => setEditing(false)}
      />
    );
  }
  return (
    <AnswerView
      id={id}
      answer={answer}
      canEdit={canEditAnswer(answer, currentUser)}
      onEdit={() => setEditing(true)}
      onDelete={remove}
    />
  );
}
