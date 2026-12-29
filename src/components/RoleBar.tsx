"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import type { Role } from "@/content/roles";
import type { Locale } from "@/i18n/config";
import { onRoleChange, readRole, saveRole } from "@/lib/role-memory";

/** Remembers the role of the role page the visitor is on. */
export function RememberRole({ role }: { role: Role }) {
  useEffect(() => saveRole(role), [role]);
  return null;
}

type Props = { lang: Locale; names: Record<Role, string>; label: string; go: string; clear: string };

/** On the home page: the role chosen earlier, with the way back to its page. */
export function RoleBar({ lang, names, label, go, clear }: Props) {
  const role = useSyncExternalStore(onRoleChange, readRole, () => null);
  if (!role || role === "seen") return null;
  return (
    <div className="rolebar">
      <span>
        {label} <b>{names[role]}</b>
      </span>
      <Link href={`/${lang}/for/${role}`}>{go} →</Link>
      <button type="button" onClick={() => saveRole("seen")}>
        {clear}
      </button>
    </div>
  );
}
