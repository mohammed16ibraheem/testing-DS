"use client";

import { FormEvent, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PageHero } from "../components/page-hero";
import { companies, sectors } from "../data";
import { useLang } from "../i18n";

function InterestSelect() {
  const params = useSearchParams();
  const { t } = useLang();
  const interest = params.get("interest") ?? "";
  const selected = sectors.some((item) => item.id === interest) ? interest : "";

  return (
    <label className="block text-sm font-medium">
      {t.contactPage.interest}
      <select required name="interest" defaultValue={selected} className="mt-2 min-h-12 w-full rounded-2xl border border-line px-4 text-base outline-none focus:border-brand">
        <option value="" disabled>
          {t.contactPage.select}
        </option>
        {sectors.map((item) => (
          <option key={item.id} value={item.id}>
            {t.sectorsUi[item.id as keyof typeof t.sectorsUi].name}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function ContactPage() {
  const { t, companyCopy } = useLang();
  const p = t.contactPage;
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  function onReset() {
    setSent(false);
  }

  return (
    <>
      <PageHero
        image="/media/site/conversation.jpg"
        eyebrow={p.eyebrow}
        title={
          <>
            {p.titleA} <span className="accent-blue">{p.titleB}</span>.
          </>
        }
        body={p.body}
      />

      <section className="section bg-white">
        <div className="wrap max-w-4xl">
          <h2 className="h2">
            {p.helpA} <span className="accent-green">{p.helpB}</span>?
          </h2>
          {sent ? (
            <p className="mt-8 rounded-3xl bg-pale p-6 text-muted">{p.thanks}</p>
          ) : (
            <form className="mt-8 space-y-4" onSubmit={onSubmit} onReset={onReset}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  {p.name}
                  <input required name="name" autoComplete="name" className="mt-2 min-h-12 w-full rounded-2xl border border-line px-4 text-base outline-none focus:border-brand" />
                </label>
                <label className="block text-sm font-medium">
                  {p.company}
                  <input required name="company" autoComplete="organization" className="mt-2 min-h-12 w-full rounded-2xl border border-line px-4 text-base outline-none focus:border-brand" />
                </label>
                <label className="block text-sm font-medium">
                  {p.email}
                  <input required type="email" name="email" autoComplete="email" className="mt-2 min-h-12 w-full rounded-2xl border border-line px-4 text-base outline-none focus:border-brand" />
                </label>
                <label className="block text-sm font-medium">
                  {p.phone}
                  <input required name="phone" autoComplete="tel" inputMode="tel" className="mt-2 min-h-12 w-full rounded-2xl border border-line px-4 text-base outline-none focus:border-brand" />
                </label>
              </div>
              <Suspense fallback={null}>
                <InterestSelect />
              </Suspense>
              <label className="block text-sm font-medium">
                {p.message}
                <textarea required name="requirement" rows={5} className="mt-2 w-full rounded-2xl border border-line px-4 py-3 text-base outline-none focus:border-brand" />
              </label>
              <div className="btn-row flex flex-wrap gap-3 pt-2">
                <button type="submit" className="btn btn-green">
                  {p.send}
                </button>
                <button type="reset" className="btn btn-red">
                  {p.reset}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap">
          <h2 className="h2">
            {p.direct}
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {companies
              .filter((company) => company.id === "dsarabia" || company.id === "dstfzc")
              .map((company) => {
                const copy = companyCopy(company.id, company);
                return (
                  <article key={company.id} className="card p-6">
                    <h3 className="h3">{copy.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{company.location}</p>
                    <a href={`mailto:${company.email}`} className="mt-3 block text-sm font-medium text-brand hover:underline">
                      {company.email}
                    </a>
                    <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm font-medium text-brand hover:underline">
                      {company.phone}
                    </a>
                  </article>
                );
              })}
          </div>
        </div>
      </section>
    </>
  );
}
