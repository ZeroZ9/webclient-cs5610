import type { CourseUser } from "../../../../../store/courseUsersStore";
import {
  INSTRUCTORS,
  isInstructor,
  type PostVisibility,
} from "../../../../../store/pazzaTypes";
import { toggleValue } from "../../viewModels/postForm/postForm";
import FormRow from "./FormRow";

// Post To (PT): Entire Class, or Individual with a list of who can see the post
// (Instructors first, then everyone in the course)
export default function PostToField({
  visibility,
  visibleTo,
  courseUsers,
  error,
  onVisibilityChange,
  onVisibleToChange,
}: {
  visibility: PostVisibility;
  visibleTo: string[];
  courseUsers: CourseUser[]; // course roster, without the author
  error?: string;
  onVisibilityChange: (visibility: PostVisibility) => void;
  onVisibleToChange: (visibleTo: string[]) => void;
}) {
  return (
    <FormRow label="Post To" group error={error}>
      <div className="flex flex-wrap gap-4 pt-1 text-sm">
        <label className="flex items-center gap-1.5">
          <input
            type="radio"
            name="wd-pazza-post-to"
            id="wd-pazza-post-to-class"
            checked={visibility === "CLASS"}
            onChange={() => onVisibilityChange("CLASS")}
          />
          Entire Class
        </label>
        <label className="flex items-center gap-1.5">
          <input
            type="radio"
            name="wd-pazza-post-to"
            id="wd-pazza-post-to-individual"
            checked={visibility === "INDIVIDUAL"}
            onChange={() => onVisibilityChange("INDIVIDUAL")}
          />
          Individual Student(s) / Instructor(s)
        </label>
      </div>

      {visibility === "INDIVIDUAL" && (
        <div
          id="wd-pazza-visible-to"
          className="mt-2 max-h-44 overflow-y-auto rounded border border-neutral-300 p-2 text-sm"
        >
          <label className="flex items-center gap-2 py-0.5 font-semibold">
            <input
              type="checkbox"
              checked={visibleTo.includes(INSTRUCTORS)}
              onChange={() =>
                onVisibleToChange(toggleValue(visibleTo, INSTRUCTORS))
              }
            />
            Instructors
          </label>
          {courseUsers.map((user) => (
            <label key={user._id} className="flex items-center gap-2 py-0.5">
              <input
                type="checkbox"
                checked={visibleTo.includes(user._id)}
                onChange={() =>
                  onVisibleToChange(toggleValue(visibleTo, user._id))
                }
              />
              {user.firstName} {user.lastName}
              {isInstructor(user.role) && (
                <span className="rounded bg-amber-100 px-1 text-xs text-amber-800">
                  Instr
                </span>
              )}
            </label>
          ))}
        </div>
      )}
    </FormRow>
  );
}
