"use client";

import Image from "next/image";
import Link from "next/link";
import { PageHero } from "../components/page-hero";
import { stats, values } from "../data";
import { useLang } from "../i18n";

export default function GroupPage() {
  const { t } = useLang();
  const g = t.group;
  const statLabels = [t.stats.industries, t.stats.companies, t.stats.units, t.stats.presence];
  const timeline = [
    { when: g.tlToday, title: g.tlTodayTitle, text: g.tlTodayText },
    { when: g.tlGrowth, title: g.tlGrowthTitle, text: g.tlGrowthText },
    { when: g.tl1986, title: g.tl1986Title, text: g.tl1986Text },
  ];
  const valueList = [
    t.values.integrity,
    t.values.quality,
    t.values.resource,
    t.values.safety,
    t.values.customer,
    t.values.innovation,
  ];

  return (
    <>
      <PageHero
        light
        image="/media/site/different-capabilities.jpg"
        eyebrow={g.eyebrow}
        title={
          <>
            {g.titleA} <span className="accent-blue">{g.titleB}</span>, {g.titleC} <span className="accent-green">{g.titleD}</span>. {g.titleE}
          </>
        }
        body={g.body}
      />

      <section className="bg-navy text-white">
        <div className="wrap grid gap-8 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="h2">
              {g.diffA} <span className="accent-blue">{g.diffB}</span>. {g.diffC} <span className="accent-green">{g.diffD}</span>.
            </h2>
            <ul className="mt-8 grid grid-cols-2 gap-5">
              {stats.map((item, index) => (
                <li key={item.label}>
                  <span className="block text-3xl font-medium">{item.value}</span>
                  <span className="text-sm text-[#c6c6c6]">{statLabels[index]}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/different-capabilities.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 45vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <h2 className="h2">{g.history}</h2>
          <ol className="mt-10 space-y-6 border-s-2 border-line ps-6">
            {timeline.map((item) => (
              <li key={item.when} className="relative">
                <span className="absolute -start-[1.9rem] top-1 h-3.5 w-3.5 rounded-full bg-brand" />
                <p className="text-sm font-medium tracking-wide text-brand uppercase">{item.when}</p>
                <h3 className="h3 mt-1">{item.title}</h3>
                <p className="mt-2 text-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{g.leadership}</p>
            <h2 className="h2 mt-3">Mr. Basharat Ali Tanwar</h2>
            <p className="mt-2 font-medium text-brand">{g.md}</p>
            <p className="mt-5 text-lg leading-relaxed text-muted">{g.leaderBody}</p>
            <Link href="/companies" className="btn btn-blue mt-8">
              {g.meet}
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/who-we-are.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <h2 className="h2">
            {g.progressA} <span className="accent-green">{g.progressB}</span>.
          </h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <article className="card overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image src="/media/site/vision.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="h3">{g.vision}</h3>
                <p className="mt-3 text-muted">{g.visionBody}</p>
              </div>
            </article>
            <article className="card overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image src="/media/site/mission.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="h3">{g.mission}</h3>
                <p className="mt-3 text-muted">{g.missionBody}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap">
          <h2 className="h2">{g.principles}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((item, index) => (
              <article key={item.title} className="card overflow-hidden">
                <div className="relative aspect-[16/10]">
                  <Image src={item.image} alt="" fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="h3">{valueList[index].title}</h3>
                  <p className="mt-2 text-sm text-muted">{valueList[index].text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
