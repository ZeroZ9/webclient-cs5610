"use client";

import { useState } from "react";
import RichTextEditor from "../RichTextEditor";

// editor + submit/cancel, used to start and to edit an answer
export default function AnswerFormView({
  id,
  initial = "",
  submitLabel,
  onSubmit,
  onCancel,
}: {
  id: string;
  initial?: string;
  submitLabel: string;
  onSubmit: (content: string) => void;
  onCancel: () => void;
}) {
  const [content, setContent] = useState(initial);
  const [error, setError] = useState("");

  const submit = () => {
    if (!content) {
      setError("Answer can't be empty");
      return;
    }
    onSubmit(content);
  };

  return (
    <div id={id} className="flex flex-col gap-2">
      <RichTextEditor
        id={`${id}-input`}
        label="Answer"
        value={content}
        onChange={(html) => {
          setContent(html);
          if (html) setError("");
        }}
        invalid={!!error}
      />
      {error && <p className="m-0 text-xs text-red-700">{error}</p>}
      <div className="flex gap-2">
        <button
          type="button"
          id={`${id}-submit`}
          onClick={submit}
          className="rounded bg-red-700 px-4 py-1.5 text-sm font-medium text-white"
        >
          {submitLabel}
        </button>
        <button
          type="button"
          id={`${id}-cancel`}
          onClick={onCancel}
          className="rounded border border-neutral-300 bg-white px-4 py-1.5 text-sm text-neutral-700"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
