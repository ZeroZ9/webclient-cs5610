"use client";

import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { useAccountContext } from "../../../../../account/AccountContext";
import { useAnswersStore } from "../../../../../store/answersStore";
import type { AnswerRole, Post } from "../../../../../store/pazzaTypes";
import { answersFor, canAddAnswer } from "../../viewModels/answers/answers";
import { tryOrAlert } from "../../viewModels/shared/errors";
import * as client from "../../client";
import SectionView from "../SectionView";
import ContentFormView from "../ContentFormView";
import AnswerItemView from "./AnswerItemView";

// labels from the spec, light green for students, light yellow for instructors
const TEXT = {
  STUDENT: {
    id: "wd-pazza-student-answers",
    title: "Student's Answers",
    bg: "bg-green-50",
  },
  INSTRUCTOR: {
    id: "wd-pazza-instructor-answers",
    title: "Instructor's Answers",
    bg: "bg-yellow-50",
  },
};

// one section: every answer for this role, then a box to add one
export default function AnswerSectionView({
  post,
  role,
}: {
  post: Post;
  role: AnswerRole;
}) {
  const { currentUser } = useAccountContext();
  // useShallow since answersFor builds a new array every time
  const answers = useAnswersStore(
    useShallow((state) => answersFor(state.answers, post._id, role)),
  );
  const addAnswer = useAnswersStore((state) => state.addAnswer);
  const [adding, setAdding] = useState(false);
  const { id, title, bg } = TEXT[role];
  const canAdd = canAddAnswer(role, currentUser);

  const submit = async (content: string) => {
    const ok = await tryOrAlert(async () =>
      addAnswer(await client.createAnswer(post._id, content)),
    );
    if (ok) setAdding(false);
  };

  return (
    <SectionView id={id} title={title} bg={bg}>
      <div className="flex flex-col gap-4">
        {answers.length > 0 && (
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {answers.map((answer) => (
              <li
                key={answer._id}
                className="border-b border-neutral-200 pb-4 last:border-b-0 last:pb-0"
              >
                <AnswerItemView answer={answer} />
              </li>
            ))}
          </ul>
        )}
        {answers.length === 0 && !canAdd && (
          <p className="m-0 text-sm text-neutral-500">No answers yet.</p>
        )}

        {canAdd &&
          (adding ? (
            <ContentFormView
              id={`${id}-form`}
              label="Answer"
              placeholder="Write your answer..."
              submitLabel="Submit"
              onSubmit={submit}
              onCancel={() => setAdding(false)}
            />
          ) : (
            <button
              type="button"
              id={`${id}-add`}
              onClick={() => setAdding(true)}
              className="w-full rounded border border-dashed border-neutral-300 bg-neutral-100  px-3 py-2 text-left text-sm text-neutral-500 hover:bg-neutral-50"
            >
              {answers.length > 0 ? "add another answer" : "answer"}
            </button>
          ))}
      </div>
    </SectionView>
  );
}
