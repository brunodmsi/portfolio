"use client";

import Image from "next/image";
import { Assembly } from "./assembly";
import { RiverSky } from "./river-sky";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, CloudRain, Moon, Sun } from "lucide-react";
import { useLanguage } from "./language";
import { copy } from "./copy";

const localTime = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit", minute: "2-digit", timeZone: "America/Belem",
});

function useCityClock() {
  const [clock, setClock] = useState("");
  useEffect(() => {
    function update() { setClock(localTime.format(new Date())); }
    update();
    const timer = window.setInterval(update, 10000);
    return () => window.clearInterval(timer);
  }, []);
  return clock;
}

const skies = [
  { value: "day", icon: Sun },
  { value: "rain", icon: CloudRain },
  { value: "night", icon: Moon },
] as const;
export type Sky = (typeof skies)[number]["value"];

export function OrlaHero() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const clock = useCityClock();
  const [selection, setSelection] = useState<Sky | null>(null);
  const localNight = clock && (clock < "06:00" || clock >= "18:00");
  const sky = selection ?? (localNight ? "night" : "day");
  return (
    <section className="river" data-sky={sky}>
      <div className="city-heading wrap">
        <div className="city-copy">
          <div className="city-controls">
            <span>Belém, PA</span>
            <time aria-label={`${t.city.clock} ${clock}`}>{clock}</time>
            <div className="skies" role="group" aria-label={t.city.sky}>
              {skies.map(({ value, icon: Icon }) => (
                <button key={value} type="button" aria-pressed={value === sky}
                  title={t.city[value]} aria-label={t.city[value]} onClick={() => setSelection(value)}>
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
          <h1>{t.city.title[0]}<br /><em>{t.city.title[1]}.</em></h1>
          <div className="hero-actions">
            <a className="action" href="#contact">{t.start}<ArrowUpRight /></a>
            <a href="#services" className="simple-link">{t.see}<ArrowDown /></a>
          </div>
        </div>
        <Assembly lang={lang} />
      </div>
      <div className="waterfront">
        <Image unoptimized loading="eager" fetchPriority="high" src="/company/belem.webp"
          alt={t.city.image} width={2172} height={724} />
      </div>
      <RiverSky sky={sky} />
    </section>
  );
}
