// The roles a user can have, with the label shown in dropdowns.
// Shared by the Users filter and the People Details editor so they stay the same.
export const ROLE_OPTIONS = [
  { value: "STUDENT", label: "Students" },
  { value: "TA", label: "Assistants" },
  { value: "FACULTY", label: "Faculty" },
  { value: "ADMIN", label: "Administrators" },
] as const;
