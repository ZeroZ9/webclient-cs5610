"use client";
import { useEffect, useState } from "react";
import { FaCheck, FaPencilAlt, FaUserCircle } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../../account/client";
import { ROLE_OPTIONS } from "../../../../account/roles";

export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const [user, setUser] = useState<any>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [editing, setEditing] = useState(false);
  // Saves name, email and role together.
  // "Tony Stark" -> firstName "Tony", lastName "Stark"
  const saveUser = async () => {
    const [firstName, lastName] = name.split(" ");
    const updatedUser = { ...user, firstName, lastName, email, role };
    await client.updateUser(updatedUser);
    setUser(updatedUser);
    setEditing(false);
    onClose();
  };
  // Start editing with the current values already in the fields
  const startEditing = () => {
    setName(`${user.firstName ?? ""} ${user.lastName ?? ""}`.trim());
    setEmail(user.email ?? "");
    setRole(user.role ?? "");
    setEditing(true);
  };
  // Enter in any field saves
  const saveOnEnter = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") saveUser();
  };
  const fetchUser = async () => {
    if (!uid) return;
    const user = await client.findUserById(uid);
    setUser(user);
  };
  // Delete the user, then close (onClose reloads the table, so they disappear from it)
  const deleteUser = async (uid: string) => {
    await client.deleteUser(uid);
    onClose();
  };
  useEffect(() => {
    if (uid) fetchUser();
  }, [uid]);
  if (!uid) return null;
  return (
    <div className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-full max-w-sm bg-white p-4 shadow">
      <button type="button" onClick={onClose} className="wd-close-details absolute end-2 top-2">
        <IoCloseSharp className="text-3xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="me-2 text-4xl text-neutral-500" />
      </div>
      <hr />
      <div className="flex items-center gap-2">
        {/* Pencil starts editing; check saves */}
        {!editing ? (
          <FaPencilAlt
            onClick={startEditing}
            className="wd-edit cursor-pointer text-neutral-600"
          />
        ) : (
          <FaCheck
            onClick={saveUser}
            className="wd-save cursor-pointer text-green-600"
          />
        )}
        {!editing ? (
          <div
            className="wd-name cursor-pointer text-lg text-red-700"
            onClick={startEditing}
          >
            {user.firstName} {user.lastName}
          </div>
        ) : (
          <input
            className="wd-edit-name w-full rounded border border-neutral-300 px-2 py-1"
            value={name}
            autoFocus
            onChange={(e) => setName(e.target.value)}
            onKeyDown={saveOnEnter}
          />
        )}
      </div>
      <b>Email:</b>{" "}
      {!editing ? (
        <span className="wd-email">{user.email}</span>
      ) : (
        <input
          type="email"
          className="wd-edit-email my-1 w-full rounded border border-neutral-300 px-2 py-1"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={saveOnEnter}
        />
      )}
      <br />
      <b>Roles:</b>{" "}
      {!editing ? (
        <span className="wd-roles">{user.role}</span>
      ) : (
        <select
          className="wd-edit-role my-1 w-full rounded border border-neutral-300 px-2 py-1"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          {/* Keep a role that isn't in the list (e.g. USER from signup) selectable */}
          {!ROLE_OPTIONS.some((option) => option.value === role) && role && (
            <option value={role}>{role}</option>
          )}
          {ROLE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
      <br />
      <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
      <br />
      <b>Section:</b> <span className="wd-section">{user.section}</span>
      <br />
      <b>Total Activity:</b>{" "}
      <span className="wd-total-activity">{user.totalActivity}</span>
      <hr />
      <button
        type="button"
        onClick={() => deleteUser(uid)}
        className="wd-delete float-end rounded bg-red-600 px-3 py-1 text-sm text-white"
      >
        Delete
      </button>
      <button
        type="button"
        onClick={onClose}
        className="wd-cancel float-end me-2 rounded bg-neutral-200 px-3 py-1 text-sm"
      >
        Cancel
      </button>
    </div>
  );
}