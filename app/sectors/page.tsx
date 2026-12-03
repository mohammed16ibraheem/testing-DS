import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "../components/page-hero";
import { sectors } from "../data";

export const metadata: Metadata = { title: "Our Sectors" };

export default function SectorsPage() {
  return (
    <>
      <PageHero
        light
        image="/media/site/the-sectors.jpg"
        eyebrow="Our business portfolio"
        title={
          <>
            Capabilities across connected <span className="accent-blue">industries</span>.
          </>
        }
        body="Material recovery, industrial services, trading, technology, real estate and consumer products — each sector links to the companies that deliver it."
      />

      <section className="bg-navy text-white">
        <div className="wrap grid items-center gap-8 py-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow text-[#9ec0d4]">The sectors</p>
            <h2 className="h2 mt-3">
              Find the capability you <span className="accent-orange">need</span>.
            </h2>
            <p className="mt-4 max-w-xl text-[#c6c6c6]">
              Six connected areas of work. Open a sector to see what the Group offers, then enquire with the right team.
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] ring-1 ring-white/10">
            <Image src="/media/site/recycling.jpg" alt="Material recovery at a Diamond Star facility" fill sizes="(max-width:1024px) 100vw, 45vw" className="object-cover" />
          </div>
        </div>
      </section>

      {sectors.map((sector, index) => {
        const imageLeft = index % 2 === 0;
        return (
          <section key={sector.id} id={sector.id} className={`section scroll-mt-28 ${index % 2 ? "bg-pale" : "bg-white"}`}>
            <div className="wrap grid items-center gap-10 lg:grid-cols-2">
              <div className={`relative aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-[0_18px_40px_-28px_rgba(5,25,45,0.45)] ${imageLeft ? "" : "lg:order-2"}`}>
                <Image src={sector.image} alt={sector.name} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className={imageLeft ? "" : "lg:order-1"}>
                <p className="eyebrow">Sector {String(index + 1).padStart(2, "0")}</p>
                <h2 className="h2 mt-2">{sector.name}</h2>
                <p className="mt-4 text-muted">{sector.text}</p>
                <ul className="mt-5 list-disc space-y-1.5 pl-5 text-sm text-muted">
                  {sector.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link href={`/contact?interest=${sector.id}`} className={`btn mt-8 ${sector.accent === "green" ? "btn-green" : "btn-blue"}`}>
                  {sector.cta}
                </Link>
              </div>
            </div>
          </section>
        );
      })}

      <section className="section bg-pale">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Our companies</p>
            <h2 className="h2 mt-3">
              The right <span className="accent-green">expertise</span> starts with the right <span className="accent-blue">team</span>.
            </h2>
            <p className="lead mt-4">Browse the portfolio companies that deliver each sector capability.</p>
            <Link href="/companies" className="btn btn-green mt-8">
              Explore our companies
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/right-expertise.jpg" alt="" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap grid items-center gap-6 rounded-[1.75rem] bg-pale p-5 sm:gap-8 sm:p-10 lg:grid-cols-[160px_1fr_auto] lg:gap-10">
          <div className="relative mx-auto aspect-square w-28 overflow-hidden rounded-2xl sm:w-36 lg:mx-0 lg:w-full">
            <Image src="/media/site/get-in-touch.jpg" alt="" fill sizes="160px" className="object-cover" />
          </div>
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2 className="h2 mt-2 text-[1.75rem] sm:text-[2.1rem]">Have a specific requirement?</h2>
            <p className="mt-3 max-w-xl text-muted">
              Share your project, material or service need and we will connect you with the relevant Diamond Star team.
            </p>
          </div>
          <Link href="/contact" className="btn btn-green w-full lg:w-auto">
            Contact the team
          </Link>
        </div>
      </section>
    </>
  );
}
