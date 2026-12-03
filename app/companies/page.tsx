"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { companies, companyFilters } from "../data";
import { useLang } from "../i18n";

const filterKeys = ["all", "recycling", "trading", "technology", "fmcg", "other"] as const;

export default function CompaniesPage() {
  const { t, companyCopy, lang } = useLang();
  const p = t.companiesPage;
  const [filter, setFilter] = useState<(typeof companyFilters)[number]>("All companies");

  const filterLabels = useMemo(
    () =>
      companyFilters.map((item, index) => ({
        value: item,
        label: t.filters[filterKeys[index]],
      })),
    [t],
  );

  const list = useMemo(
    () => (filter === "All companies" ? companies : companies.filter((item) => item.sector === filter)),
    [filter],
  );

  const sectorLabel = (sector: string) => {
    const map: Record<string, string> = {
      Recycling: t.filters.recycling,
      Trading: t.filters.trading,
      Technology: t.filters.technology,
      FMCG: t.filters.fmcg,
      Other: t.filters.other,
    };
    return map[sector] ?? sector;
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-pale">
        <div className="absolute inset-0">
          <Image src="/media/site/diversified.jpg" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-white via-white/88 to-white/40 rtl:bg-linear-to-l" />
        </div>
        <div className="wrap relative py-16 pt-28 sm:py-20 sm:pt-32">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="h1 mt-3 max-w-4xl">
            {p.titleA} <span className="accent-blue">{p.titleB}</span>. {p.titleC} <span className="accent-green">{p.titleD}</span>.
          </h1>
          <p className="lead mt-5 max-w-2xl">{p.lead}</p>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="wrap py-10">
          <h2 className="h2">
            {p.exploreA} <span className="accent-green">{p.exploreB}</span>.
          </h2>
          <div className="-mx-1 mt-6 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible">
            {filterLabels.map((item) => {
              const active = item.value === filter;
              const count = item.value === "All companies" ? companies.length : companies.filter((c) => c.sector === item.value).length;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-bold tracking-wide uppercase touch-manipulation ${
                    active ? "bg-leaf text-white" : "bg-white/10 text-white hover:bg-white/15"
                  }`}
                >
                  {item.label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap space-y-6">
          {list.map((company) => {
            const copy = companyCopy(company.id, company);
            return (
              <article key={company.id} className="card grid overflow-hidden lg:grid-cols-[220px_1.35fr_240px]">
                <div className="flex min-h-36 items-center justify-center overflow-hidden border-b border-line bg-white p-5 sm:min-h-40 lg:border-b-0">
                  <Image
                    src={company.logo}
                    alt={`${copy.short} logo`}
                    width={280}
                    height={140}
                    className={`max-h-24 w-full object-contain sm:max-h-28 ${"logoClass" in company && company.logoClass ? company.logoClass : ""}`}
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-xs font-bold tracking-[0.16em] text-brand uppercase">{sectorLabel(company.sector)}</p>
                  <h2 className="h3 mt-2 break-words">{copy.name}</h2>
                  {copy.status ? <p className="mt-2 text-sm font-semibold text-orange">{copy.status}</p> : null}
                  <p className="mt-4 text-sm leading-relaxed text-muted">{copy.intro}</p>
                  {lang === "en" ? (
                    <ul className="mt-4 list-disc space-y-2 ps-5 text-sm text-muted">
                      {company.services.map((service) => (
                        <li key={service}>{service}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                <div className="space-y-4 border-t border-line bg-pale p-5 text-sm text-muted sm:p-6 lg:border-t-0 lg:border-s">
                  <div>
                    <p className="text-xs font-bold tracking-[0.14em] text-ink uppercase">{p.location}</p>
                    <p className="mt-2 leading-relaxed break-words">{company.location}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-[0.14em] text-ink uppercase">{p.contact}</p>
                    <p className="mt-2">
                      <a href={`mailto:${company.email}`} className="text-brand hover:underline">
                        {company.email}
                      </a>
                    </p>
                    <p className="mt-1">
                      <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="hover:underline">
                        {company.phone}
                      </a>
                    </p>
                    <p className="mt-1">
                      <a
                        href={company.web.startsWith("http") ? company.web : `https://${company.web}`}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        {company.web}
                      </a>
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
