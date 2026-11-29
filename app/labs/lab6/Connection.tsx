"use client";

import { useState } from "react";
import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

type ConnectionStatus = {
  mongo: boolean;
  database: string;
  note: string;
};

// Asks the Express server whether it is connected to MongoDB
export default function Connection() {
  const [status, setStatus] = useState<ConnectionStatus | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const readStatus = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get<ConnectionStatus>(
        `${HTTP_SERVER}/lab6/connection`,
      );
      setStatus(response.data);
    } catch {
      setStatus(null);
      setError(`Could not reach the server at ${HTTP_SERVER}.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This
        demo checks the server&apos;s database connection status.
      </p>
      <button
        type="button"
        id="wd-lab6-read-connection"
        onClick={readStatus}
        disabled={loading}
        className="rounded bg-blue-600 px-3 py-1 text-white disabled:opacity-60"
      >
        {loading ? "Reading…" : "Read connection status"}
      </button>
      {status && (
        <pre
          id="wd-lab6-connection-status"
          className={`mt-2 rounded border p-2 text-sm ${
            status.mongo
              ? "border-green-600 bg-green-50"
              : "border-red-600 bg-red-50"
          }`}
        >
          {JSON.stringify(status, null, 2)}
        </pre>
      )}
      {error && <p className="mt-2 text-red-600">{error}</p>}
    </div>
  );
}
