"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAccountContext } from "../AccountContext";
import * as client from "../client";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();

  const [error, setError] = useState("");

  const signup = async () => {
    setError("");
    try {
      const current = await client.signup({ username, password });
      setCurrentUser(current);
      router.push("/account/profile");
    } catch (e: any) {
      // 400 = username taken: show the server's message
      if (e.response?.status === 400) {
        setError(e.response.data.message);
      }
    }
  };

  return (
    <div id="wd-signup-screen">
      <h3>Sign up</h3>
      {error && (
        <div id="wd-signup-error" className="mb-2 rounded bg-red-100 p-2 text-red-700">
          {error}
        </div>
      )}
      <input
        id="wd-username"
        placeholder="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        id="wd-password"
        placeholder="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="button" onClick={signup} id="wd-signup-btn">
        Sign up
      </button>{" "}
      <Link href="/account/signin" id="wd-signin-link">
        Sign in
      </Link>
    </div>
  );
}