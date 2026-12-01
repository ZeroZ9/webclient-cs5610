"use client";

import { useState } from "react";
import RichTextEditor from "./RichTextEditor";

// editor + submit/cancel, shared by answers, followups and replies
export default function ContentFormView({
  id,
  label,
  placeholder,
  initial = "",
  submitLabel,
  onSubmit,
  onCancel,
}: {
  id: string;
  label: string;
  placeholder?: string;
  initial?: string;
  submitLabel: string;
  onSubmit: (content: string) => void;
  onCancel: () => void;
}) {
  const [content, setContent] = useState(initial);
  const [error, setError] = useState("");

  const submit = () => {
    if (!content) {
      setError(`${label} can't be empty`);
      return;
    }
    onSubmit(content);
  };

  return (
    <div id={id} className="flex flex-col gap-2">
      <RichTextEditor
        id={`${id}-input`}
        label={label}
        placeholder={placeholder ?? `Write your ${label.toLowerCase()}...`}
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
          className="rounded border-0 bg-red-700 px-4 py-1.5 text-sm font-medium text-white"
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
