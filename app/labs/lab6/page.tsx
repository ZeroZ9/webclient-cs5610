import "@/app/labs/lab2/tailwind/utilities.css";
import Connection from "./Connection";
import Todos from "./Todos";
import Users from "./Users";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function Lab6() {
  return (
    <div id="wd-lab6">
      <h2>Lab 6</h2>
      {/* the deployed server these demos talk to */}
      <p>
        Server:{" "}
        <a id="wd-lab6-server" href={HTTP_SERVER}>
          {HTTP_SERVER}
        </a>{" "}
        ·{" "}
        <a id="wd-lab6-status-link" href={`${HTTP_SERVER}/lab6/status`}>
          /lab6/status
        </a>
      </p>
      <Connection />
      <Todos />
      <Users />
    </div>
  );
}
