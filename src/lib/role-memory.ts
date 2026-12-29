import { isRole, type Role } from "@/content/roles";

/*
 * The visitor's role, kept only in their own browser: a role id, or "seen" when they closed the
 * pop-up without choosing. Storage can be blocked; then nothing is remembered.
 */
const KEY = "upwise-role";
const EVENT = "upwise-role";

export function readRole(): Role | "seen" | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === null ? null : isRole(v) ? v : "seen";
  } catch {
    return "seen"; // Without a memory the pop-up would open on every visit, so leave it out.
  }
}

export function saveRole(v: Role | "seen") {
  try {
    localStorage.setItem(KEY, v);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function onRoleChange(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
