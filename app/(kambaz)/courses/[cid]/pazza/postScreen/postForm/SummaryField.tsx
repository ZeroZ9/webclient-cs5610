import { SUMMARY_MAX } from "../../viewModels/postForm/postForm";
import FormRow from "./FormRow";

const INPUT_ID = "wd-pazza-post-summary-input";

// Summary: the post's title, one line, 100 characters max, with a live counter
export default function SummaryField({
  value,
  error,
  onChange,
}: {
  value: string;
  error?: string;
  onChange: (summary: string) => void;
}) {
  return (
    <FormRow label="Summary" htmlFor={INPUT_ID} error={error}>
      <input
        id={INPUT_ID}
        type="text"
        value={value}
        maxLength={SUMMARY_MAX}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter a one line summary, 100 characters or less"
        aria-invalid={!!error}
        className={`w-full rounded border px-3 py-1.5 text-sm ${
          error ? "border-red-600" : "border-neutral-300"
        }`}
      />
      <div className="mt-1 text-right text-xs text-neutral-500">
        {value.length}/{SUMMARY_MAX}
      </div>
    </FormRow>
  );
}
