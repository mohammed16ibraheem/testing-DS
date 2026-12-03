import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "../components/page-hero";
import { stats, timeline, values } from "../data";

export const metadata: Metadata = { title: "The Group" };

export default function GroupPage() {
  return (
    <>
      <PageHero
        light
        image="/media/site/different-capabilities.jpg"
        eyebrow="One Group"
        title={
          <>
            One <span className="accent-blue">Group</span>, specialist <span className="accent-green">businesses</span>. Shared ambition.
          </>
        }
        body="Diamond Star Group brings together specialist companies across recycling, industry, trading, technology, real estate and consumer products, with operating and trading presence in Saudi Arabia and the UAE."
      />

      <section className="bg-navy text-white">
        <div className="wrap grid gap-8 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="h2">
              Different <span className="accent-blue">capabilities</span>. A common <span className="accent-green">direction</span>.
            </h2>
            <ul className="mt-8 grid grid-cols-2 gap-5">
              {stats.map((item) => (
                <li key={item.label}>
                  <span className="block text-3xl font-medium">{item.value}</span>
                  <span className="text-sm text-[#c6c6c6]">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/different-capabilities.jpg" alt="Group industrial capability" fill sizes="(max-width:1024px) 100vw, 45vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <h2 className="h2">A history of building and adapting</h2>
          <ol className="mt-10 space-y-6 border-l-2 border-line pl-6">
            {timeline.map((item) => (
              <li key={item.when} className="relative">
                <span className="absolute -left-[1.9rem] top-1 h-3.5 w-3.5 rounded-full bg-brand" />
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
            <p className="eyebrow">Leadership</p>
            <h2 className="h2 mt-3">Mr. Basharat Ali Tanwar</h2>
            <p className="mt-2 font-medium text-brand">Managing Director</p>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Diamond Star Group is led by its Managing Director, Mr. Basharat Ali Tanwar. From roots in wastepaper trading
              in 1986, the Group has grown into a portfolio of companies across recycling, industry, trading, technology,
              real estate and consumer products.
            </p>
            <Link href="/companies" className="btn btn-blue mt-8">
              Meet our businesses
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/who-we-are.jpg" alt="Group industrial site" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <h2 className="h2">
            Progress with <span className="accent-green">purpose</span>.
          </h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <article className="card overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image src="/media/site/vision.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="h3">Our vision</h3>
                <p className="mt-3 text-muted">
                  To be a leading Saudi business group recognised for dependable industrial capabilities and a connected
                  portfolio of specialist companies.
                </p>
              </div>
            </article>
            <article className="card overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image src="/media/site/mission.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="h3">Our mission</h3>
                <p className="mt-3 text-muted">
                  To deliver materials, engineering, trading, technology and consumer capabilities through the right company
                  for each customer requirement.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap">
          <h2 className="h2">Principles behind the way we work</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((item) => (
              <article key={item.title} className="card overflow-hidden">
                <div className="relative aspect-[16/10]">
                  <Image src={item.image} alt="" fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="h3">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
