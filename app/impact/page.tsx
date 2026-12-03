"use client";

import Image from "next/image";
import Link from "next/link";
import { PageHero } from "../components/page-hero";
import { impactPillars } from "../data";
import { useLang } from "../i18n";

export default function ImpactPage() {
  const { t } = useLang();
  const p = t.impactPage;
  const pillars = [p.pillars.recovery, p.pillars.operations, p.pillars.people, p.pillars.capability];

  return (
    <>
      <PageHero
        image="/media/site/practical-approach.jpg"
        imageClassName="object-cover object-center"
        overlayClassName="bg-linear-to-r from-[#05192d]/92 via-[#05192d]/55 to-[#05192d]/15 rtl:bg-linear-to-l"
        eyebrow={p.eyebrow}
        title={
          <>
            {p.titleA} <span className="accent-green">{p.titleB}</span> {p.titleC}
          </>
        }
        body={p.body}
      />

      <section className="bg-navy text-white">
        <div className="wrap grid items-center gap-8 py-14 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/impact-begins.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <h2 className="h2">
              {p.approachA} <span className="accent-orange">{p.approachB}</span>.
            </h2>
            <p className="mt-5 text-[#c6c6c6]">{p.approachLead}</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap grid gap-5 sm:grid-cols-2">
          {impactPillars.map((item, index) => (
            <article key={item.title} className="card overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image src={item.image} alt="" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-1 bg-orange" />
              </div>
              <div className="p-5">
                <h3 className="h3">{pillars[index].title}</h3>
                <p className="mt-2 text-sm text-muted">{pillars[index].text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h2">
              {p.titleA} <span className="accent-blue">{p.titleB}</span>.
            </h2>
            <p className="lead mt-4">{p.body}</p>
            <Link href="/group" className="btn btn-blue mt-8">
              {t.nav.group}
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/capability-development.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
