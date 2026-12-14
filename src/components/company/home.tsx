"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowUp, ArrowUpRight, Blocks,
  Cable, ChevronDown, Globe2, Menu, Minus, Plus, Workflow, X,
} from "lucide-react";
import { company } from "@/lib/portfolio";
import { ContactForm } from "./contact-form";
import { OrlaHero } from "./orla";
import { useLanguage } from "./language";
import { copy, type Language } from "./copy";
import "./home.css";
import "./studio.css";
import "./orla.css";

const anchors = ["#services", "#method", "#about"];
const serviceIcons = [Blocks, Cable, Workflow];

function Mark() {
  return (
    <a className="company-mark" href="#top" aria-label="De Masi Software">
      DE MASI<span className="company-dot" aria-hidden="true" /> SOFTWARE
    </a>
  );
}

function Header() {
  const { lang, setLang } = useLanguage();
  const [menu, setMenu] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const t = copy[lang];
  return (
    <header className="studio-head wrap" data-menu={menu}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
      }}
      onKeyDown={(e) => {
        if (menu && e.key === "Escape") {
          setMenu(false);
          toggle.current?.focus();
        }
      }}
    >
      <Mark />
      <div className="studio-actions">
        <label className="locale">
          <Globe2 size={17} strokeWidth={1.65} />
          {lang.toUpperCase()}
          <ChevronDown size={13} />
          <select aria-label={t.language} value={lang}
            onChange={(event) => setLang(event.target.value as Language)}>
            <option value="pt">Português</option>
            <option value="en">English</option>
          </select>
        </label>
        <a className="action contact-link" href="#contact">{t.talk}<ArrowUpRight /></a>
        <button className="menu-toggle" ref={toggle} type="button" aria-controls="company-menu"
          aria-expanded={menu} aria-label={menu ? t.close : t.menu} onClick={() => setMenu(!menu)}>
          {menu ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="company-menu" aria-label={t.menu} onClick={() => setMenu(false)}>
        {t.nav.map((title, index) => <a key={title} href={anchors[index]}>{title}</a>)}
        <a className="mobile-contact" href="#contact">{t.talk}<ArrowUpRight /></a>
      </nav>
    </header>
  );
}

function Services() {
  const [active, select] = useState(0);
  const { lang } = useLanguage();
  const t = copy[lang];
  return (
    <section className="services wrap section-pad" id="services">
      <div>
        <h2>{t.services}<span className="stop">.</span></h2>
        <a href="#contact" className="simple-link">{t.start} <ArrowUpRight /></a>
      </div>
      <div>
        {t.offers.map((offer, index) => {
          const Icon = serviceIcons[index];
          const open = active === index;
          return (
            <article className="service" key={index}>
              <h3>
                <button type="button" aria-expanded={open} aria-controls={`offer-${index}`}
                  onClick={() => select(open ? -1 : index)}>
                  <Icon strokeWidth={1.5} />{offer.title}
                  {open ? <Minus /> : <Plus />}
                </button>
              </h3>
              <div id={`offer-${index}`} hidden={!open}>
                <p>{offer.body}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Method() {
  const { lang } = useLanguage();
  const t = copy[lang];
  return (
    <section id="method" className="method section-pad">
      <div className="wrap">
        <h2>{t.nav[1]}<span className="stop">.</span></h2>
        <ol>
          {t.process.map(([title, text], index) => (
            <li key={title}>
              <span aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CompanyDetails() {
  const { lang } = useLanguage();
  const t = copy[lang];
  return (
    <>
      <section className="about wrap section-pad" id="about">
        <div>
          <h2>{t.about}<span className="stop">.</span></h2>
          <Link href="/founder" className="portrait">
            <Image src="/founder/bruno-400.jpg" width={86} height={86} alt="Bruno De Masi" />
            <span>{t.founder} <ArrowUpRight /></span>
          </Link>
        </div>
        <div>
          <p>{t.biography}</p>
          <p>{t.career}</p>
        </div>
      </section>
      <section className="inquiry" id="contact">
        <div className="wrap section-pad">
          <div>
            <h2>{t.formTitle}</h2>
            <p>{t.formBody}</p>
            <a href="mailto:bruno@demasi.dev" className="simple-link">bruno@demasi.dev<ArrowUpRight /></a>
          </div>
          <ContactForm lang={lang} />
        </div>
      </section>
    </>
  );
}

function Footer() {
  const { lang } = useLanguage();
  const t = copy[lang];
  return (
    <footer className="studio-foot wrap">
      <div><Mark /><a href="#top" className="to-top" aria-label={t.top}><ArrowUp size={20} /></a></div>
      <p>{company.name}<br />{company.registry} · {t.place}</p>
    </footer>
  );
}

export function CompanyHome() {
  return (
    <div id="top" className="studio orla">
      <Header />
      <main>
        <OrlaHero />
        <Services />
        <Method />
        <CompanyDetails />
      </main>
      <Footer />
    </div>
  );
}
