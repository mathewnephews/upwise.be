import Link from "next/link";
import { companyRoles, providerRoles, roleContent, type Role } from "@/content/roles";
import type { Locale } from "@/i18n/config";

/** The two groups of role buttons, used in the pop-up, on the home page and on the role pages. */
export function RoleChoice({ lang, current }: { lang: Locale; current?: Role }) {
  const c = roleContent[lang];
  const groups = [
    [c.seek, companyRoles],
    [c.offer, providerRoles],
  ] as const;
  return (
    <div className="roles">
      {groups.map(([label, list]) => (
        <div className="rolegroup" key={label}>
          <p>{label}</p>
          <ul>
            {list.map((r) => (
              <li key={r}>
                <Link className="pill" href={`/${lang}/for/${r}`} aria-current={r === current ? "page" : undefined}>
                  {c.roles[r].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
