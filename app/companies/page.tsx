"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { companies, companyFilters } from "../data";

export default function CompaniesPage() {
  const [filter, setFilter] = useState<(typeof companyFilters)[number]>("All companies");
  const list = useMemo(
    () => (filter === "All companies" ? companies : companies.filter((item) => item.sector === filter)),
    [filter],
  );

  return (
    <>
      <section className="relative isolate overflow-hidden bg-pale">
        <div className="absolute inset-0">
          <Image src="/media/site/diversified.jpg" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-white via-white/88 to-white/40" />
        </div>
        <div className="wrap relative py-16 pt-28 sm:py-20 sm:pt-32">
          <p className="eyebrow">A diversified Group</p>
          <h1 className="h1 mt-3 max-w-4xl">
            Specialist <span className="accent-blue">companies</span>. One connected <span className="accent-green">Group</span>.
          </h1>
          <p className="lead mt-5 max-w-2xl">
            Browse the portfolio by company. Each business keeps its own specialisation while remaining part of Diamond
            Star Group.
          </p>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="wrap py-10">
          <h2 className="h2">
            Explore our <span className="accent-green">portfolio</span>.
          </h2>
          <div className="-mx-1 mt-6 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible">
            {companyFilters.map((item) => {
              const active = item === filter;
              const count = item === "All companies" ? companies.length : companies.filter((c) => c.sector === item).length;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-bold tracking-wide uppercase touch-manipulation ${
                    active ? "bg-leaf text-white" : "bg-white/10 text-white hover:bg-white/15"
                  }`}
                >
                  {item} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap space-y-6">
          {list.map((company) => (
            <article key={company.id} className="card grid overflow-hidden lg:grid-cols-[220px_1.35fr_240px]">
              <div className="flex min-h-36 items-center justify-center overflow-hidden border-b border-line bg-white p-5 sm:min-h-40 lg:border-b-0">
                <Image
                  src={company.logo}
                  alt={`${company.short} logo`}
                  width={280}
                  height={140}
                  className={`max-h-24 w-full object-contain sm:max-h-28 ${"logoClass" in company && company.logoClass ? company.logoClass : ""}`}
                />
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs font-bold tracking-[0.16em] text-brand uppercase">{company.sector}</p>
                <h2 className="h3 mt-2 break-words">{company.name}</h2>
                {company.status ? <p className="mt-2 text-sm font-semibold text-orange">{company.status}</p> : null}
                <p className="mt-4 text-sm leading-relaxed text-muted">{company.intro}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted">
                  {company.services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4 border-t border-line bg-pale p-5 text-sm text-muted sm:p-6 lg:border-t-0 lg:border-l">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-ink uppercase">Location</p>
                  <p className="mt-2 leading-relaxed break-words">{company.location}</p>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-ink uppercase">Contact</p>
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
          ))}
        </div>
      </section>
    </>
  );
}
