"use client";

import Image from "next/image";
import Link from "next/link";
import { companies, sectors, stats } from "./data";
import { useLang } from "./i18n";

export default function HomePage() {
  const { t } = useLang();
  const h = t.home;
  const experience = [
    { title: h.exp1t, text: h.exp1p, image: "/media/site/multi-sector.jpg" },
    { title: h.exp2t, text: h.exp2p, image: "/media/site/connected-operating.jpg" },
    { title: h.exp3t, text: h.exp3p, image: "/media/site/foundation.jpg" },
    { title: h.exp4t, text: h.exp4p, image: "/media/site/quality.jpg" },
  ];
  const statLabels = [t.stats.industries, t.stats.companies, t.stats.units, t.stats.presence];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#e8eef2] text-ink">
        <div className="absolute inset-0">
          <Image
            src="/media/site/hero.jpg"
            alt="Industry, resources and technology across Diamond Star operations"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[70%_center] rtl:object-[30%_center]"
          />
          <div className="absolute inset-0 bg-linear-to-r from-white from-0% via-white/80 via-35% to-transparent to-68% rtl:bg-linear-to-l" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-white via-white/80 to-transparent" />
        </div>

        <div className="hero-min wrap relative flex flex-col justify-center pt-[calc(1.5rem+env(safe-area-inset-top,0px))] pb-8 sm:pb-10 lg:pt-32">
          <div className="max-w-xl rounded-3xl bg-white/70 p-5 backdrop-blur-[2px] sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
            <p className="eyebrow tracking-[0.18em] text-[#75797a]">{h.eyebrow}</p>
            <h1 className="h1 mt-4 text-navy">
              {h.h1a} <span className="accent-blue">{h.h1b}</span>.
              <span className="mt-1 block sm:mt-2">
                {h.h1c} <span className="accent-green">{h.h1d}</span>.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#75797a] sm:mt-6 sm:text-lg">{h.lead}</p>
            <div className="btn-row mt-7 flex flex-wrap gap-3 sm:mt-8">
              <Link href="/group" className="btn btn-blue">
                {h.ctaGroup}
              </Link>
              <Link href="/sectors" className="btn btn-green">
                {h.ctaSectors}
              </Link>
            </div>
          </div>
        </div>

        <ul className="wrap relative grid grid-cols-2 gap-x-4 gap-y-5 border-t border-orange/30 py-7 sm:flex sm:items-stretch sm:gap-0 sm:py-10">
          {stats.map((item, index) => (
            <li key={item.label} className={`min-w-0 sm:min-w-[9.5rem] sm:px-8 ${index === 0 ? "sm:ps-0" : "sm:border-s sm:border-orange"}`}>
              <span className="block text-[1.75rem] font-medium tracking-tight text-navy sm:text-[2.4rem]">{item.value}</span>
              <span className="text-xs leading-snug text-[#75797a] sm:text-sm">{statLabels[index]}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative z-10 section bg-navy text-white">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-xl">
            <p className="eyebrow text-[#9ec0d4]">{h.whoEyebrow}</p>
            <h2 className="h2 mt-3">
              {h.whoTitleA} <span className="accent-blue">{h.whoTitleB}</span>. {h.whoTitleC} <span className="accent-green">{h.whoTitleD}</span>.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[#c6c6c6]">{h.whoP1}</p>
            <p className="mt-4 text-[#c6c6c6]">{h.whoP2}</p>
            <Link href="/group" className="btn btn-blue mt-8">
              {h.whoCta}
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] ring-1 ring-white/10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)]">
            <Image src="/media/site/who-we-are.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 45vw" className="object-cover object-[center_35%]" />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <p className="eyebrow">{h.whatEyebrow}</p>
          <h2 className="h2 mt-3 max-w-4xl">
            {h.whatTitleA} <span className="accent-blue">{h.whatTitleB}</span>. {h.whatTitleC} <span className="accent-green">{h.whatTitleD}</span>.
          </h2>
          <p className="lead mt-4 max-w-3xl">{h.whatLead}</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((item) => {
              const copy = t.sectorsUi[item.id as keyof typeof t.sectorsUi];
              return (
                <article key={item.id} className="card flex h-full flex-col shadow-[0_10px_30px_-24px_rgba(5,25,45,0.35)]">
                  <div className="relative aspect-[16/10]">
                    <Image src={item.image} alt="" fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="h3">{copy.name}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{copy.homeText}</p>
                    <Link href={`/sectors#${item.id}`} className="btn btn-navy mt-5 w-full">
                      {copy.homeCta}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap">
          <p className="eyebrow">{h.advEyebrow}</p>
          <h2 className="h2 mt-3 max-w-3xl">
            {h.advTitleA} <span className="accent-blue">{h.advTitleB}</span>. {h.advTitleC} <span className="accent-green">{h.advTitleD}</span>.
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {experience.map((item) => (
              <article key={item.title} className="card grid gap-4 p-4 sm:grid-cols-[120px_1fr] sm:items-center">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-square">
                  <Image src={item.image} alt="" fill sizes="120px" className="object-cover" />
                </div>
                <div>
                  <h3 className="h3">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{h.journeyEyebrow}</p>
            <h2 className="h2 mt-3">
              {h.journeyTitleA} <span className="accent-green">{h.journeyTitleB}</span>. {h.journeyTitleC} <span className="accent-blue">{h.journeyTitleD}</span>.
            </h2>
            <p className="lead mt-4">{h.journeyLead}</p>
            <Link href="/group" className="btn btn-green mt-8">
              {h.journeyCta}
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/history.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-[1.5rem] lg:order-1">
            <Image src="/media/site/better-resource-use.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow">{h.growthEyebrow}</p>
            <h2 className="h2 mt-3">
              {h.growthTitleA} <span className="accent-blue">{h.growthTitleB}</span>.
            </h2>
            <p className="lead mt-4">{h.growthLead}</p>
            <Link href="/impact" className="btn btn-blue mt-8">
              {h.growthCta}
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{h.talkEyebrow}</p>
            <h2 className="h2 mt-3">
              {h.talkTitleA} <span className="accent-green">{h.talkTitleB}</span>.
            </h2>
            <p className="lead mt-4">{h.talkLead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-green">
                {h.talkCta}
              </Link>
              <Link href="/companies" className="btn btn-blue">
                {h.talkCompanies}
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/conversation.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap">
          <p className="eyebrow">{h.clientsEyebrow}</p>
          <h2 className="h2 mt-3">
            {h.clientsTitleA} <span className="accent-green">{h.clientsTitleB}</span>.
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {companies.map((company) => (
              <Link
                key={company.id}
                href="/companies"
                className="flex h-28 items-center justify-center overflow-hidden rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-line transition hover:ring-brand/35 hover:shadow-md sm:h-32 sm:p-3"
              >
                <Image
                  src={company.logo}
                  alt={company.short}
                  width={220}
                  height={100}
                  className={`h-16 w-full object-contain sm:h-[4.75rem] ${"logoClass" in company && company.logoClass ? company.logoClass : ""}`}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
