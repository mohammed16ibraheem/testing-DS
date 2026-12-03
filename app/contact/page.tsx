"use client";

import { FormEvent, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PageHero } from "../components/page-hero";
import { companies, sectors } from "../data";

function InterestSelect() {
  const params = useSearchParams();
  const interest = params.get("interest") ?? "";
  const selected = sectors.some((item) => item.id === interest) ? interest : "";

  return (
    <label className="block text-sm font-medium">
      Area of interest *
      <select required name="interest" defaultValue={selected} className="mt-2 min-h-12 w-full rounded-2xl border border-line px-4 text-base outline-none focus:border-brand">
        <option value="" disabled>
          Select one from the list
        </option>
        {sectors.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function ContactPage() {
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
        eyebrow="Contact Diamond Star Group"
        title={
          <>
            Let’s discuss your next <span className="accent-blue">requirement</span>.
          </>
        }
        body="Tell us what your business needs. We will help connect your enquiry with the relevant company or specialist team within Diamond Star Group."
      />

      <section className="section bg-white">
        <div className="wrap max-w-4xl">
          <h2 className="h2">
            How can we <span className="accent-green">help</span>?
          </h2>
          {sent ? (
            <p className="mt-8 rounded-3xl bg-pale p-6 text-muted">
              Thank you. Your enquiry has been recorded on this page for now. Use the email below if you need a direct
              reply today.
            </p>
          ) : (
            <form className="mt-8 space-y-4" onSubmit={onSubmit} onReset={onReset}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  Your name *
                  <input required name="name" autoComplete="name" className="mt-2 min-h-12 w-full rounded-2xl border border-line px-4 text-base outline-none focus:border-brand" />
                </label>
                <label className="block text-sm font-medium">
                  Company name *
                  <input required name="company" autoComplete="organization" className="mt-2 min-h-12 w-full rounded-2xl border border-line px-4 text-base outline-none focus:border-brand" />
                </label>
                <label className="block text-sm font-medium">
                  Business email *
                  <input required type="email" name="email" autoComplete="email" className="mt-2 min-h-12 w-full rounded-2xl border border-line px-4 text-base outline-none focus:border-brand" />
                </label>
                <label className="block text-sm font-medium">
                  Phone number *
                  <input required name="phone" autoComplete="tel" inputMode="tel" className="mt-2 min-h-12 w-full rounded-2xl border border-line px-4 text-base outline-none focus:border-brand" />
                </label>
              </div>
              <Suspense fallback={null}>
                <InterestSelect />
              </Suspense>
              <label className="block text-sm font-medium">
                Requirement *
                <textarea
                  required
                  name="requirement"
                  rows={5}
                  placeholder="Tell us about your requirement"
                  className="mt-2 w-full rounded-2xl border border-line px-4 py-3 text-base outline-none focus:border-brand"
                />
              </label>
              <div className="btn-row flex flex-wrap gap-3 pt-2">
                <button type="submit" className="btn btn-green">
                  Send enquiry
                </button>
                <button type="reset" className="btn btn-red">
                  Discard / reset
                </button>
              </div>
              <p className="text-sm text-muted">
                A useful brief includes: the product, material or service you need; your location; estimated quantity or
                project scope; and preferred timing.
              </p>
            </form>
          )}
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap">
          <h2 className="h2">
            Connect with our <span className="accent-blue">teams</span>.
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {companies
              .filter((company) => company.id === "dsarabia" || company.id === "dstfzc")
              .map((company) => (
                <article key={company.id} className="card p-6">
                  <h3 className="h3">{company.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{company.location}</p>
                  <a href={`mailto:${company.email}`} className="mt-3 block text-sm font-medium text-brand hover:underline">
                    {company.email}
                  </a>
                  <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm font-medium text-brand hover:underline">
                    {company.phone}
                  </a>
                </article>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
