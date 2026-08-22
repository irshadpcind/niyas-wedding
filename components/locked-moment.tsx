"use client";

import { LockKeyhole } from "lucide-react";
import { FormEvent, useState } from "react";

export function LockedMoment() {
  const [password, setPassword] = useState("");
  const [rejected, setRejected] = useState(false);

  function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRejected(true);
    setPassword("");
  }

  return (
    <form className={rejected ? "moment-lock is-nudging" : "moment-lock"} onSubmit={unlock}>
      <div className="lock-icon"><LockKeyhole aria-hidden="true" /></div>
      <p>There&apos;s a little moment hidden here.</p>
      <label htmlFor="moment-password">Secret word</label>
      <input
        id="moment-password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Type anything..."
        autoComplete="off"
        spellCheck="false"
      />
      <button type="submit">Unlock our moment</button>
      <small aria-live="polite">
        {rejected ? "Wrong password… some moments stay secret ♥" : "Only the truly curious will try"}
      </small>
    </form>
  );
}
