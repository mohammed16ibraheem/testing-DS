import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  body,
  image,
  light = false,
  imageClassName = "object-cover",
  overlayClassName,
}: {
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  image?: string;
  light?: boolean;
  imageClassName?: string;
  overlayClassName?: string;
}) {
  return (
    <section className={`relative isolate overflow-hidden ${light ? "bg-pale text-ink" : "bg-navy text-white"}`}>
      {image ? (
        <>
          <Image src={image} alt="" fill sizes="100vw" className={imageClassName} />
          <div
            className={`absolute inset-0 ${
              overlayClassName ??
              (light
                ? "bg-linear-to-r from-white via-white/85 to-white/35 rtl:bg-linear-to-l"
                : "bg-linear-to-r from-[#05192d] via-[#05192d]/88 to-[#05192d]/45 rtl:bg-linear-to-l")
            }`}
          />
        </>
      ) : null}
      <div className="wrap relative py-16 pt-[calc(1.5rem+env(safe-area-inset-top,0px))] sm:pb-28 sm:pt-16 lg:py-28 lg:pt-32">
        <p className={`eyebrow ${light ? "" : "text-[#9ec0d4]"}`}>{eyebrow}</p>
        <h1 className="h1 mt-3 max-w-4xl">{title}</h1>
        <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${light ? "text-muted" : "text-[#d0dee7]"}`}>{body}</p>
      </div>
    </section>
  );
}
