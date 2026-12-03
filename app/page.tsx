import Image from "next/image";
import Link from "next/link";
import { companies, sectors, stats } from "./data";

const sectorCopy: Record<string, { text: string; cta: string }> = {
  recycling: {
    text: "Metal, paper and plastic recovery, recycling and trading that help return valuable materials to productive use.",
    cta: "Explore recycling",
  },
  engineering: {
    text: "Industrial processing, aluminium fabrication, electrical cabling, contracting, dismantling and elevator-related activities.",
    cta: "Explore industrial capabilities",
  },
  trading: {
    text: "Materials sourcing and trading, transportation, logistics and operational support connecting suppliers, customers and markets.",
    cta: "Explore trading & logistics",
  },
  technology: {
    text: "IT products and support, business software, systems integration and developing fintech capabilities through MDBC.",
    cta: "Explore digital solutions",
  },
  realestate: {
    text: "Property and development activities through the Group’s real estate division.",
    cta: "Explore real estate",
  },
  consumer: {
    text: "Fragrance manufacturing and trading, alongside food processing and commercial food-product activities.",
    cta: "Explore consumer businesses",
  },
};

const experience = [
  {
    title: "A multi-sector perspective",
    text: "A portfolio spanning industrial materials, engineering, technology and consumer markets gives customers access to a broad range of specialist business capabilities.",
    image: "/media/site/multi-sector.jpg",
  },
  {
    title: "Connected operating capabilities",
    text: "Our businesses bring together materials, processing, trading, transport and support functions to address requirements across the value chain.",
    image: "/media/site/connected-operating.jpg",
  },
  {
    title: "A foundation built over time",
    text: "The Group’s history includes construction and civil engineering roots dating to 1975 and recycling origins dating to 1986.",
    image: "/media/site/foundation.jpg",
  },
  {
    title: "Quality, safety and responsibility",
    text: "Relevant Group companies maintain certified management systems covering quality, environmental management and occupational health and safety, within their stated certification scopes.",
    image: "/media/site/quality.jpg",
  },
];

export default function HomePage() {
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
            className="object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 bg-linear-to-r from-white from-0% via-white/80 via-35% to-transparent to-68%" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-white via-white/80 to-transparent" />
        </div>

        <div className="hero-min wrap relative flex flex-col justify-center pt-[calc(1.5rem+env(safe-area-inset-top,0px))] pb-8 sm:pb-10 lg:pt-32">
          <div className="max-w-xl rounded-3xl bg-white/70 p-5 backdrop-blur-[2px] sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
            <p className="eyebrow tracking-[0.18em] text-[#75797a]">Industry / Resources / Technology</p>
            <h1 className="h1 mt-4 text-navy">
              Built for <span className="accent-blue">industry</span>.
              <span className="mt-1 block sm:mt-2">
                Connected for <span className="accent-green">opportunity</span>.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#75797a] sm:mt-6 sm:text-lg">
              Diamond Star Group brings together specialist businesses across recycling, engineering, materials trading,
              logistics, technology, real estate and consumer markets. We connect customers with practical capabilities,
              dependable supply and solutions built around real business needs.
            </p>
            <div className="btn-row mt-7 flex flex-wrap gap-3 sm:mt-8">
              <Link href="/group" className="btn btn-blue">
                Explore the Group
              </Link>
              <Link href="/sectors" className="btn btn-green">
                Our sectors
              </Link>
            </div>
          </div>
        </div>

        <ul className="wrap relative grid grid-cols-2 gap-x-4 gap-y-5 border-t border-orange/30 py-7 sm:flex sm:items-stretch sm:gap-0 sm:py-10">
          {stats.map((item, index) => (
            <li key={item.label} className={`min-w-0 sm:min-w-[9.5rem] sm:px-8 ${index === 0 ? "sm:pl-0" : "sm:border-l sm:border-orange"}`}>
              <span className="block text-[1.75rem] font-medium tracking-tight text-navy sm:text-[2.4rem]">{item.value}</span>
              <span className="text-xs leading-snug text-[#75797a] sm:text-sm">{item.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative z-10 section bg-navy text-white">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-xl">
            <p className="eyebrow text-[#9ec0d4]">Who we are</p>
            <h2 className="h2 mt-3">
              Diverse <span className="accent-blue">Group</span>. Connected <span className="accent-green">approach</span>.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[#c6c6c6]">
              From recovering valuable materials to supporting complex industrial requirements and enabling
              better-connected businesses, Diamond Star Group brings specialist companies together under one shared
              direction.
            </p>
            <p className="mt-4 text-[#c6c6c6]">
              With roots in construction and recycling, the Group has developed a broader portfolio serving industrial
              customers, businesses and consumer markets. Our companies operate across complementary fields, combining
              sector knowledge with the flexibility to respond to different requirements.
            </p>
            <Link href="/group" className="btn btn-blue mt-8">
              Discover the Group
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] ring-1 ring-white/10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)]">
            <Image src="/media/site/who-we-are.jpg" alt="Team at an industrial site" fill sizes="(max-width:1024px) 100vw, 45vw" className="object-cover object-[center_35%]" />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <p className="eyebrow">What we do</p>
          <h2 className="h2 mt-3 max-w-4xl">
            Six areas of <span className="accent-blue">capability</span>. One connected <span className="accent-green">Group</span>.
          </h2>
          <p className="lead mt-4 max-w-3xl">
            Explore the sectors in which our companies work, and find the capabilities relevant to your business.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((item) => {
              const copy = sectorCopy[item.id];
              return (
                <article key={item.id} className="card flex h-full flex-col shadow-[0_10px_30px_-24px_rgba(5,25,45,0.35)]">
                  <div className="relative aspect-[16/10]">
                    <Image src={item.image} alt="" fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="h3">{item.name}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{copy?.text ?? item.text}</p>
                    <Link href={`/sectors#${item.id}`} className="btn btn-navy mt-5 w-full">
                      {copy?.cta ?? "Explore"}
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
          <p className="eyebrow">The Group advantage</p>
          <h2 className="h2 mt-3 max-w-3xl">
            Specialist <span className="accent-blue">experience</span>. Practical <span className="accent-green">solutions</span>.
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
            <p className="eyebrow">Our journey</p>
            <h2 className="h2 mt-3">
              Built on <span className="accent-green">experience</span>. Moving with <span className="accent-blue">industry</span>.
            </h2>
            <p className="lead mt-4">
              From our early work in construction and recycling to a diversified portfolio of specialist businesses, our
              journey reflects a continuing commitment to developing capability and creating lasting value.
            </p>
            <Link href="/group" className="btn btn-green mt-8">
              Our history
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/history.jpg" alt="Industrial recycling yard" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-[1.5rem] lg:order-1">
            <Image src="/media/site/better-resource-use.jpg" alt="Recovered materials" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow">Responsible growth</p>
            <h2 className="h2 mt-3">
              Making better use of <span className="accent-blue">resources</span>.
            </h2>
            <p className="lead mt-4">
              We believe valuable materials should remain in productive use wherever practical. Through recycling,
              responsible operations and ongoing capability development, our businesses contribute to more
              resource-conscious industry.
            </p>
            <Link href="/impact" className="btn btn-blue mt-8">
              Our approach to impact
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2 className="h2 mt-3">
              Tell us what your business <span className="accent-green">needs</span>.
            </h2>
            <p className="lead mt-4">
              Whether your requirement relates to materials, recycling, engineering, trading or technology, we’ll help
              direct your enquiry to the right company within the Group.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-green">
                Connect with us
              </Link>
              <Link href="/companies" className="btn btn-blue">
                View our companies
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src="/media/site/conversation.jpg" alt="Conversation at an industrial site" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap">
          <p className="eyebrow">Our clients</p>
          <h2 className="h2 mt-3">
            Trusted by teams and businesses like <span className="accent-green">yours</span>.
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
