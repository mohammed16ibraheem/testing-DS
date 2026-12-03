import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "../components/page-hero";
import { impactPillars } from "../data";

export const metadata: Metadata = { title: "Impact" };

export default function ImpactPage() {
  return (
    <>
      <PageHero
        image="/media/site/practical-approach.jpg"
        imageClassName="object-cover object-center"
        overlayClassName="bg-linear-to-r from-[#05192d]/92 via-[#05192d]/55 to-[#05192d]/15"
        eyebrow="Responsible business"
        title={
          <>
            Progress that puts <span className="accent-green">resources</span> to better use.
          </>
        }
        body="Industrial progress, careful resource use and long-term value sit together in how Diamond Star Group operates."
      />

      <section className="bg-navy text-white">
        <div className="wrap grid items-center gap-8 py-14 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/impact-begins.jpg" alt="Impact begins with how work is done" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <h2 className="h2">
              Our approach: impact begins with how business is <span className="accent-orange">done</span>.
            </h2>
            <p className="mt-5 text-[#c6c6c6]">
              Impact shows up in the materials recovered, the way plants are run, and the people who do the work.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap grid gap-5 sm:grid-cols-2">
          {impactPillars.map((item) => (
            <article key={item.title} className="card overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image src={item.image} alt="" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-1 bg-orange" />
              </div>
              <div className="p-5">
                <h3 className="h3">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h2">
              Looking ahead: building capability for a changing <span className="accent-blue">economy</span>.
            </h2>
            <p className="lead mt-4">
              The Group continues to develop industrial and recycling capability that supports long-term business needs in
              Saudi Arabia and the UAE.
            </p>
            <Link href="/group" className="btn btn-blue mt-8">
              Learn about the Group
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/capability-development.jpg" alt="Building industrial capability" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
