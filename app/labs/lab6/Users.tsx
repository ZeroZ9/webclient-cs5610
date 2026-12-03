"use client";

import { useState } from "react";
import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const USERS_API = `${HTTP_SERVER}/api/users`;

type User = {
  _id: string;
  firstName: string;
  lastName: string;
  role: string;
  email?: string;
};

const ROLES = [
  { value: "", label: "All Roles" },
  { value: "STUDENT", label: "Students" },
  { value: "TA", label: "Assistants" },
  { value: "FACULTY", label: "Faculty" },
  { value: "ADMIN", label: "Administrators" },
];

// users from mongo, filtered on the server with ?role= or ?name=
export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const load = async (params: Record<string, string>) => {
    setError("");
    try {
      setUsers((await axios.get<User[]>(USERS_API, { params })).data);
    } catch {
      setError(`Could not reach ${USERS_API}.`);
    }
  };

  return (
    <div id="wd-lab6-users" className="mt-6">
      <h3>Users</h3>
      <div className="flex flex-wrap gap-2">
        <label htmlFor="wd-lab6-users-role" className="sr-only">
          Role
        </label>
        <select
          id="wd-lab6-users-role"
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            load(e.target.value ? { role: e.target.value } : {});
          }}
          className="rounded border border-neutral-300 px-2 py-1"
        >
          {ROLES.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
        <label htmlFor="wd-lab6-users-name" className="sr-only">
          Name
        </label>
        <input
          id="wd-lab6-users-name"
          value={name}
          placeholder="Search by name"
          onChange={(e) => {
            setName(e.target.value);
            load(e.target.value ? { name: e.target.value } : {});
          }}
          className="rounded border border-neutral-300 px-2 py-1"
        />
        <button
          type="button"
          id="wd-lab6-users-find-all"
          onClick={() => load({})}
          className="rounded bg-blue-600 px-3 py-1 text-white"
        >
          Find all
        </button>
      </div>
      {error && <p className="mt-2 text-red-600">{error}</p>}
      <table id="wd-lab6-users-table" className="mt-2 text-left">
        <thead>
          <tr>
            <th className="pe-4">Name</th>
            <th className="pe-4">Role</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td className="pe-4">
                {user.firstName} {user.lastName}
              </td>
              <td className="pe-4">{user.role}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
