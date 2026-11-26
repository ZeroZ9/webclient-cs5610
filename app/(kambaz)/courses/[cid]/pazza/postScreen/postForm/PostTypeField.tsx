import type { PostType } from "../../../../../store/pazzaTypes";
import FormRow from "./FormRow";

const OPTIONS = [
  { value: "QUESTION", title: "Question", hint: "if you need an answer" },
  { value: "NOTE", title: "Note", hint: "if you don't need an answer" },
] as const;

// Post Type Tabs (PTT): Question (default) or Note
export default function PostTypeField({
  value,
  onChange,
}: {
  value: PostType;
  onChange: (type: PostType) => void;
}) {
  return (
    <FormRow label="Post Type" group>
      <div className="flex flex-wrap gap-3">
        {OPTIONS.map((option) => (
          <label
            key={option.value}
            className={`flex cursor-pointer items-start gap-2 rounded-full border px-3 py-2 ${
              value === option.value
                ? "border-red-700 bg-[#9fe2bf5b]"
                : "border-neutral-300"
            }`}
          >
            <input
              type="radio"
              name="wd-pazza-post-type"
              id={`wd-pazza-post-type-${option.value.toLowerCase()}`}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="mt-1"
            />
            <span>
              <span className="block text-sm font-semibold">
                {option.title}
              </span>
              <span className="block text-xs text-neutral-500 italic">
                {option.hint}
              </span>
            </span>
          </label>
        ))}
      </div>
    </FormRow>
  );
}
