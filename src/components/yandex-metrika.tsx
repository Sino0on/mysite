"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { site } from "@/config/site";
import { goalForHref, reachGoal } from "@/lib/analytics";

type Ym = (id: number, method: string, ...args: unknown[]) => void;

// Счётчик Яндекс Метрики: просмотры при переходах внутри сайта и клики по мессенджерам.
export function YandexMetrika() {
  const id = site.metrikaId;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const firstHit = useRef(true);

  // Первый просмотр Метрика считает сама при init; дальше сайт меняет страницы без перезагрузки.
  useEffect(() => {
    if (!id) return;
    if (firstHit.current) {
      firstHit.current = false;
      return;
    }
    const ym = (window as unknown as { ym?: Ym }).ym;
    const query = searchParams.toString();
    ym?.(id, "hit", window.location.origin + pathname + (query ? `?${query}` : ""));
  }, [id, pathname, searchParams]);

  // Один слушатель на весь документ вместо обработчика на каждой ссылке.
  useEffect(() => {
    if (!id) return;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const goal = goalForHref(link.getAttribute("href") ?? "");
      if (goal) reachGoal(goal);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [id]);

  if (!id) return null;

  return (
    <>
      <Script id="yandex-metrika" strategy="afterInteractive">
        {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}
k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");
ym(${id},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});`}
      </Script>
      <noscript>
        <div>
          {/* Пиксель для посетителей без JavaScript: next/image тут не нужен. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://mc.yandex.ru/watch/${id}`} style={{ position: "absolute", left: "-9999px" }} alt="" />
        </div>
      </noscript>
    </>
  );
}
