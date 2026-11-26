import type { ReactNode } from "react";

// One row of the post form: label on the left (top on phones), field and error on the right.
// group=true renders a <fieldset> for radio/checkbox groups; otherwise a <label> for one input.
export default function FormRow({
  label,
  htmlFor,
  group = false,
  error,
  children,
}: {
  label: string;
  htmlFor?: string;
  group?: boolean;
  error?: string;
  children: ReactNode;
}) {
  const labelClass =
    "w-full shrink-0 pt-1 text-sm font-semibold text-neutral-700 md:w-28 md:text-right";

  const body = (
    <div className="min-w-0 flex-1">
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );

  if (group) {
    return (
      // m-0 p-0 border-0 min-w-0: remove the browser's default fieldset border and spacing
      <fieldset className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0 md:flex-row md:gap-4">
        <legend className="sr-only">{label}</legend>
        <span aria-hidden className={labelClass}>
          {label}*
        </span>
        {body}
      </fieldset>
    );
  }

  return (
    <div className="flex flex-col gap-2 md:flex-row md:gap-4">
      {htmlFor ? (
        <label htmlFor={htmlFor} className={labelClass}>
          {label}*
        </label>
      ) : (
        <span className={labelClass}>{label}*</span>
      )}
      {body}
    </div>
  );
}
