"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Check, Globe, Menu, Search, X } from "lucide-react";
import { brand, companies, sectors } from "../data";
import { useLang } from "../i18n";
import { answerQuestion } from "../yousef-answers";

type Panel = "menu" | "search" | "ask" | null;
type ChatMessage = { who: "yousef" | "you"; text: string; href?: string; label?: string };

const navHrefs = [
  { href: "/", key: "home" as const },
  { href: "/group", key: "group" as const },
  { href: "/companies", key: "companies" as const },
  { href: "/sectors", key: "sectors" as const },
  { href: "/impact", key: "impact" as const },
  { href: "/contact", key: "contact" as const },
];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang, setLang, t, companyCopy } = useLang();
  const [panel, setPanel] = useState<Panel>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setChat([{ who: "yousef", text: t.chrome.askHello }]);
  }, [t.chrome.askHello]);

  useEffect(() => {
    setRecent(lang === "ar" ? ["إعادة التدوير", "MDBC", "اليقين"] : ["Recycling", "MDBC", "Al Yaqeen"]);
  }, [lang]);

  const searchIndex = useMemo(() => {
    return [
      ...navHrefs.map((item) => ({ label: t.nav[item.key], href: item.href, kind: t.chrome.page })),
      ...companies.map((item) => {
        const copy = companyCopy(item.id, item);
        return { label: copy.name, href: "/companies", kind: t.chrome.company };
      }),
      ...sectors.map((item) => ({
        label: t.sectorsUi[item.id as keyof typeof t.sectorsUi].name,
        href: `/sectors#${item.id}`,
        kind: t.chrome.sector,
      })),
    ];
  }, [t, companyCopy]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchIndex.filter((item) => item.label.toLowerCase().includes(q)).slice(0, 8);
  }, [query, searchIndex]);

  useEffect(() => {
    function onDoc(event: MouseEvent) {
      if (!langRef.current?.contains(event.target as Node)) setLangOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => {
    setPanel(null);
    setLangOpen(false);
  }, [pathname]);

  function open(next: Panel) {
    setPanel((current) => (current === next ? null : next));
    setLangOpen(false);
  }

  function runSearch(value: string) {
    const clean = value.trim();
    if (!clean) return;
    setQuery(clean);
    setRecent((list) => [clean, ...list.filter((item) => item !== clean)].slice(0, 5));
    setPanel("search");
  }

  function ask(event: FormEvent) {
    event.preventDefault();
    const q = draft.trim();
    if (!q) return;
    const reply = answerQuestion(q);
    setChat((list) => [
      ...list,
      { who: "you", text: q },
      { who: "yousef", text: reply.text, href: reply.href, label: reply.label },
    ]);
    setDraft("");
  }

  function pickLang(next: "en" | "ar") {
    setLang(next);
    setLangOpen(false);
  }

  const year = new Date().getFullYear();

  return (
    <div className="min-h-dvh bg-white pb-[calc(6.75rem+env(safe-area-inset-bottom,0px))] lg:pb-0">
      <header className="fixed inset-x-0 top-0 z-50 hidden pt-[env(safe-area-inset-top,0px)] lg:block">
        <div className="wrap flex items-center justify-between gap-2 py-3 sm:gap-3 sm:py-5">
          <Link
            href="/"
            className="inline-flex max-w-[min(100%,16rem)] shrink-0 items-center gap-2 rounded-full bg-white px-3 py-2 shadow-[0_10px_30px_-18px_rgba(5,25,45,0.55)] ring-1 ring-black/5"
            aria-label="Diamond Star Group home"
            onClick={() => setPanel(null)}
          >
            <Image src={brand.color} alt="" width={794} height={600} className="h-8 w-auto" />
            <span className="truncate px-1 text-[13px] font-medium tracking-tight text-navy">Diamond Star Group</span>
          </Link>

          <nav
            className="hidden items-center gap-1 rounded-full bg-white px-3 py-2 shadow-[0_10px_30px_-18px_rgba(5,25,45,0.55)] ring-1 ring-black/5 lg:flex"
            aria-label="Primary"
          >
            {navHrefs.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors ${
                    active ? "text-navy underline decoration-leaf decoration-2 underline-offset-[10px]" : "text-[#888b8d] hover:text-navy"
                  }`}
                >
                  {t.nav[item.key]}
                </Link>
              );
            })}
          </nav>

          <div className="relative hidden lg:block" ref={langRef}>
            <div className="flex items-center gap-1 rounded-full bg-white px-2 py-1.5 shadow-[0_10px_30px_-18px_rgba(5,25,45,0.55)] ring-1 ring-black/5">
              <button
                type="button"
                className={`inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium ${
                  lang === "en" ? "bg-orange text-white" : "text-navy hover:bg-pale"
                }`}
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                onClick={() => setLangOpen((open) => !open)}
              >
                <Globe className="h-4 w-4" />
                {lang === "en" ? t.chrome.english : t.chrome.arabic}
              </button>
              <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-pale" aria-label={t.chrome.search} onClick={() => open("search")}>
                <Search className="h-4 w-4 text-navy" />
              </button>
            </div>

            {langOpen ? (
              <div className="absolute top-[calc(100%+0.55rem)] end-0 min-w-[150px] overflow-hidden rounded-2xl bg-white p-2 shadow-[0_18px_40px_-20px_rgba(5,25,45,0.55)] ring-1 ring-black/5" role="listbox">
                <button
                  type="button"
                  role="option"
                  aria-selected={lang === "ar"}
                  className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-start text-sm font-medium ${
                    lang === "ar" ? "bg-orange text-white" : "text-navy hover:bg-pale"
                  }`}
                  style={{ fontFamily: "var(--font-arabic-fallback), var(--font-arabic)" }}
                  onClick={() => pickLang("ar")}
                >
                  <Globe className="h-4 w-4" />
                  {t.chrome.arabic}
                </button>
                <button
                  type="button"
                  role="option"
                  aria-selected={lang === "en"}
                  className={`mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-start text-sm font-bold tracking-wide uppercase ${
                    lang === "en" ? "bg-orange text-white" : "text-navy hover:bg-pale"
                  }`}
                  onClick={() => pickLang("en")}
                >
                  <Globe className="h-4 w-4" />
                  {t.chrome.english}
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="bg-navy text-white">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Image src={brand.white} alt="Diamond Star Group" width={794} height={600} className="h-12 w-auto sm:h-14" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#c6c6c6]">{t.chrome.footerBlurb}</p>
          </div>
          <div>
            <h2 className="text-sm font-medium tracking-[0.14em] uppercase">{t.chrome.connect}</h2>
            <p className="mt-4 text-sm text-[#c6c6c6]">{t.chrome.presence}</p>
            <a href={`mailto:${brand.email}`} className="mt-2 block text-sm text-white hover:underline">
              {brand.email}
            </a>
            <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm text-white hover:underline">
              {brand.phone}
            </a>
          </div>
          <div>
            <h2 className="text-sm font-medium tracking-[0.14em] uppercase">{t.chrome.sectorsTitle}</h2>
            <ul className="mt-4 space-y-2 text-sm text-[#c6c6c6]">
              {sectors.map((item) => (
                <li key={item.id}>
                  <Link href={`/sectors#${item.id}`} className="hover:text-white hover:underline">
                    {t.sectorsUi[item.id as keyof typeof t.sectorsUi].name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="wrap flex flex-col gap-2 py-4 text-xs text-[#8fa6b5] sm:flex-row sm:items-center sm:justify-between">
            <p>{t.chrome.copyright.replace("{year}", String(year))}</p>
            <p>{t.chrome.privacy}</p>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 lg:hidden">
        <div className="dock-scrim absolute inset-x-0 bottom-0 h-24" aria-hidden="true" />
        <div className="relative px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 sm:px-8">
          <nav className="dock mx-auto flex h-14 max-w-[20rem] items-center justify-between rounded-full px-7" aria-label="Mobile">
            <button type="button" aria-label={t.chrome.menu} className="relative inline-flex h-11 w-11 items-center justify-center touch-manipulation text-navy" onClick={() => open("menu")}>
              <Menu className="h-5 w-5" strokeWidth={2.25} />
              {panel === "menu" ? <span className="absolute bottom-0.5 h-0.5 w-4 rounded bg-orange" /> : null}
            </button>
            <button type="button" aria-label={t.chrome.ask} className="relative inline-flex h-11 w-11 items-center justify-center touch-manipulation" onClick={() => open("ask")}>
              <Image src={brand.color} alt="" width={40} height={40} className="h-8 w-8 object-contain" />
              {panel === "ask" ? <span className="absolute bottom-0.5 h-0.5 w-4 rounded bg-orange" /> : null}
            </button>
            <button type="button" aria-label={t.chrome.search} className="relative inline-flex h-11 w-11 items-center justify-center touch-manipulation text-navy" onClick={() => open("search")}>
              <Search className="h-5 w-5" strokeWidth={2.25} />
              {panel === "search" ? <span className="absolute bottom-0.5 h-0.5 w-4 rounded bg-orange" /> : null}
            </button>
          </nav>
        </div>
      </div>

      <button
        type="button"
        aria-label={t.chrome.ask}
        className="fixed end-5 bottom-[max(2rem,env(safe-area-inset-bottom))] z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_16px_40px_-18px_rgba(5,25,45,0.55)] ring-1 ring-black/5 lg:flex"
        onClick={() => open("ask")}
      >
        <Image src={brand.color} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
      </button>

      {panel ? (
        <div className="fixed inset-0 z-[60] bg-black/35 p-3 backdrop-blur-[2px] sm:p-4 lg:p-8" role="dialog" aria-modal="true">
          <button type="button" className="absolute inset-0 cursor-default" aria-label="Close" onClick={() => setPanel(null)} />
          <div className="relative mx-auto mt-[max(4.5rem,env(safe-area-inset-top))] flex max-h-[min(78dvh,720px)] w-full max-w-md flex-col overflow-hidden rounded-[1.75rem] border border-navy/15 bg-[#f3f4f6]/95 glass">
            {panel === "menu" ? (
              <div className="flex h-full flex-col p-6">
                <ul className="space-y-5">
                  {navHrefs.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`text-xl font-medium tracking-wide uppercase ${active ? "text-navy underline decoration-orange decoration-4 underline-offset-8" : "text-[#9aa3ad]"}`}
                          onClick={() => setPanel(null)}
                        >
                          {t.nav[item.key]}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-auto flex flex-wrap gap-2 pt-8">
                  <button
                    type="button"
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${lang === "ar" ? "bg-orange text-white" : "bg-white text-navy ring-1 ring-navy/15"}`}
                    style={{ fontFamily: "var(--font-arabic-fallback), var(--font-arabic)" }}
                    onClick={() => pickLang("ar")}
                  >
                    <Globe className="h-4 w-4" />
                    {t.chrome.arabic}
                  </button>
                  <button
                    type="button"
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold uppercase ${lang === "en" ? "bg-orange text-white" : "bg-white text-navy ring-1 ring-navy/15"}`}
                    onClick={() => pickLang("en")}
                  >
                    <Globe className="h-4 w-4" />
                    {t.chrome.english}
                  </button>
                </div>
              </div>
            ) : null}

            {panel === "search" ? (
              <div className="flex h-full flex-col p-5">
                <h2 className="text-center text-lg font-medium text-navy">{t.chrome.results}</h2>
                <div className="mt-4 min-h-40 flex-1 overflow-auto">
                  {results.length ? (
                    <ul className="space-y-2">
                      {results.map((item) => (
                        <li key={`${item.href}-${item.label}`}>
                          <Link href={item.href} className="block rounded-2xl bg-white px-4 py-3 text-sm font-medium text-navy ring-1 ring-line" onClick={() => setPanel(null)}>
                            <span className="text-xs font-medium text-muted uppercase">{item.kind}</span>
                            <span className="mt-1 block">{item.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-2 text-center text-sm text-muted">{query ? t.chrome.noMatch : t.chrome.typeSearch}</p>
                  )}
                </div>
                <div className="border-t border-navy/10 pt-4">
                  <p className="text-sm font-medium text-navy">{t.chrome.recently}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {recent.map((item) => (
                      <button key={item} type="button" className="rounded-full border border-navy/30 bg-white px-3 py-1.5 text-xs font-medium text-navy" onClick={() => runSearch(item)}>
                        {item}
                      </button>
                    ))}
                  </div>
                  <form
                    className="mt-4 flex items-center gap-2"
                    onSubmit={(event) => {
                      event.preventDefault();
                      runSearch(query);
                    }}
                  >
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder={t.chrome.searchPh}
                      className="min-h-12 flex-1 rounded-full border border-navy/20 bg-white px-5 text-base outline-none placeholder:text-[#b0b8c0]"
                    />
                    <button type="button" aria-label="Close search" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-navy/30 bg-white" onClick={() => setPanel(null)}>
                      <X className="h-5 w-5" />
                    </button>
                  </form>
                </div>
              </div>
            ) : null}

            {panel === "ask" ? (
              <div className="flex h-full flex-col p-5">
                <h2 className="text-center text-lg font-medium text-orange">{t.chrome.ask}</h2>
                <div className="mt-4 flex-1 space-y-3 overflow-auto">
                  {chat.map((message, index) => (
                    <div key={`${message.who}-${index}`} className={`flex ${message.who === "you" ? "justify-end" : "justify-start"}`}>
                      <div className="max-w-[90%] rounded-2xl border border-navy/15 bg-white px-3 py-2 text-sm text-navy">
                        {message.who === "yousef" ? (
                          <span className="mb-1 inline-flex items-center gap-2 text-xs font-medium text-muted">
                            <Image src={brand.color} alt="" width={20} height={20} className="h-5 w-5 rounded-full object-contain" />
                            Yousef
                          </span>
                        ) : null}
                        <p>{message.text}</p>
                        {message.who === "yousef" && message.href && message.label ? (
                          <Link href={message.href} className="mt-2 inline-flex text-xs font-medium text-brand underline-offset-2 hover:underline" onClick={() => setPanel(null)}>
                            {message.label}
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
                <form className="mt-4 flex items-center gap-2" onSubmit={ask}>
                  <input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder={t.chrome.typeHere}
                    className="min-h-12 flex-1 rounded-full border border-navy/20 bg-white px-5 text-base outline-none placeholder:text-[#b0b8c0]"
                  />
                  <button type="submit" aria-label="Send" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-navy/30 bg-white">
                    <Check className="h-5 w-5" />
                  </button>
                </form>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
