"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

/** "Email" copies the address and says so in place. Modified clicks, and no-JS visitors, still get the mailto link. */
export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <>
      <a
        href={`mailto:${email}`}
        className={done ? "copy done" : "copy"}
        title={email}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !navigator.clipboard) return;
          e.preventDefault();
          navigator.clipboard.writeText(email).then(
            () => {
              setDone(true);
              track("email_copied", { from: "page" });
              clearTimeout(timer.current);
              timer.current = setTimeout(() => setDone(false), 1600);
            },
            () => (location.href = `mailto:${email}`),
          );
        }}
      >
        <span>Email</span>
        <span aria-hidden="true">Copied</span>
      </a>
      <span className="sr" role="status" aria-live="polite">
        {done ? "Email address copied" : ""}
      </span>
    </>
  );
}
