"use client";
import { useEffect, useState } from "react";
import PeopleTable from "./PeopleTable";
import * as client from "../../../../account/client";

// Course People page.
// TEMPORARY: shows every user; switch to the course roster once the server has a route for it.
export default function PeopleTablePage() {
  const [users, setUsers] = useState<any[]>([]);
  const fetchUsers = async () => {
    const users = await client.findAllUsers();
    setUsers(users);
  };
  useEffect(() => {
    fetchUsers();
  }, []);
  return <PeopleTable users={users} fetchUsers={fetchUsers} />;
}
