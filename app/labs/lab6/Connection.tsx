"use client";
import { useState } from "react";
import * as client from "./client";
export default function Connection() {
  const [status, setStatus] = useState<any>(null);
  const readStatus = async () => {
    setStatus(await client.fetchStatus());
  };
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <button type="button" id="wd-lab6-read-status" onClick={readStatus}>
        Read connection status
      </button>
      <pre>
        {status
          ? JSON.stringify(status, null, 2)
          : "Click to read the connection status."}
      </pre>
      <hr />
    </div>
  );
}
