"use client";

import { useEffect, useRef } from "react";

const KEY = "upwise-role";

/** Shows the role choice once per browser, on the first visit to the home page. */
export function RoleDialog(p: { title: string; text: string; browse: string; note: string; close: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      return; // Storage blocked: without a memory it would open on every visit, so leave it out.
    }
    const timer = setTimeout(() => {
      // Don't interrupt someone who already started typing or scrolled on.
      const busy = document.activeElement?.matches("input, select, textarea") || window.scrollY > 200;
      if (busy) return;
      ref.current?.showModal();
      heading.current?.focus(); // Start at the question instead of the close button.
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  const remember = () => {
    try {
      localStorage.setItem(KEY, "seen");
    } catch {}
  };
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="roledialog"
      aria-labelledby="role-title"
      onClose={remember}
      onClick={(e) => {
        // A click on the backdrop lands on the dialog itself; its content is in the inner div.
        if (e.target === e.currentTarget) close();
        else if ((e.target as HTMLElement).closest("a")) remember();
      }}
    >
      <div>
        <div className="head">
          <h2 id="role-title" ref={heading} tabIndex={-1}>{p.title}</h2>
          <button type="button" className="close" onClick={close} aria-label={p.close}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <p>{p.text}</p>
        {p.children}
        <div className="foot">
          <button type="button" className="btn ghost" onClick={close}>
            {p.browse}
          </button>
          <span className="small mute">{p.note}</span>
        </div>
      </div>
    </dialog>
  );
}
