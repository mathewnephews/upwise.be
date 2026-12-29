import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RoleChoice } from "@/components/RoleChoice";
import { isProviderRole, isRole, roleContent, roles } from "@/content/roles";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function generateStaticParams() {
  return roles.map((role) => ({ role }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[lang]/for/[role]">): Promise<Metadata> {
  const { lang, role } = await params;
  if (!hasLocale(lang) || !isRole(role)) return {};
  const r = roleContent[lang].roles[role];
  return { title: `${r.name}: ${r.title}`, description: r.lead };
}

/** What Upwise does for one role, with the steps that role takes next. */
export default async function RolePage({ params }: PageProps<"/[lang]/for/[role]">) {
  const { lang, role } = await params;
  if (!hasLocale(lang) || !isRole(role)) notFound();
  const t = getDictionary(lang);
  const c = roleContent[lang];
  const r = c.roles[role];
  const [first, second] = isProviderRole(role)
    ? [
        { href: `/${lang}/partners#apply`, text: t.home.pCta },
        { href: `/${lang}/info/ranking`, text: t.footer.ranking },
      ]
    : [
        { href: `/${lang}/courses`, text: t.nav.find },
        { href: `/${lang}/in-company`, text: t.home.icCta },
      ];
  return (
    <>
      <section className="band blueband">
        <div className="wrap">
          <p className="eyebrow">{r.name}</p>
          <h1>{r.title}</h1>
          <p className="lead">{r.lead}</p>
          <div className="row" style={{ marginTop: 22 }}>
            <Link className="btn light" href={first.href}>{first.text}</Link>
            <Link className="btn ghost" href={second.href}>{second.text}</Link>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap steps">
          {r.points.map(([title, text]) => (
            <div className="step" key={title}>
              <h2 style={{ fontSize: 20 }}>{title}</h2>
              <p className="mute">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="band paleband">
        <div className="wrap">
          <h2>{c.otherRole}</h2>
          <RoleChoice lang={lang} current={role} />
        </div>
      </section>
    </>
  );
}
