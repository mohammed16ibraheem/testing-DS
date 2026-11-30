import Image from "next/image";

export default function WorkingOnItPage() {
  return (
    <section className="page-shell relative isolate flex items-center overflow-x-clip overflow-y-hidden bg-deep text-white">
      <div
        aria-hidden="true"
        className="ambient-wash pointer-events-none absolute -z-20"
      />
      <div
        aria-hidden="true"
        className="ring-breathe pointer-events-none absolute -top-28 -right-24 -z-10 h-[min(420px,70vw)] w-[min(420px,70vw)] rounded-full border border-brand/20 shadow-[0_0_0_48px_rgba(0,113,186,0.04),0_0_0_96px_rgba(37,154,71,0.03)]"
      />
      <div
        aria-hidden="true"
        className="ring-breathe-slow pointer-events-none absolute -bottom-36 -left-20 -z-10 h-[min(360px,65vw)] w-[min(360px,65vw)] rounded-full border border-leaf/15"
      />
      <div className="brand-line absolute inset-x-0 top-0 -z-10 h-1" />

      <div className="wrap rise px-4 py-[max(4rem,env(safe-area-inset-top))] pb-[max(4rem,env(safe-area-inset-bottom))] text-center sm:px-0 sm:py-28">
        <Image
          src="/logos/ds-white.png"
          alt="Diamond Star Group"
          width={794}
          height={600}
          preload
          sizes="(max-width: 640px) 180px, 220px"
          className="logo-float mx-auto h-16 w-auto max-w-[70vw] object-contain sm:h-24"
        />
        <p className="eyebrow eyebrow-light mt-8 sm:mt-10">
          Coming soon
          <span className="dots" aria-hidden="true">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </p>
        <h1 className="h1 mt-3 sm:mt-4">We&apos;re working on it</h1>
        <div className="pulse-bar mx-auto mt-8 sm:mt-10" aria-hidden="true" />
      </div>

      <div className="brand-line absolute inset-x-0 bottom-0 -z-10 h-1" />
    </section>
  );
}
