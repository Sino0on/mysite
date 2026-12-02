import { site } from "@/config/site";

// Цели в Яндекс Метрике. Те же идентификаторы нужно завести в настройках счётчика
// («Цели» → «JavaScript-событие»), иначе Метрика их не покажет.
export type Goal = "whatsapp_click" | "telegram_click" | "instagram_click" | "order_sent";

type Ym = (id: number, method: string, ...args: unknown[]) => void;

export function reachGoal(goal: Goal) {
  const ym = (window as unknown as { ym?: Ym }).ym;
  if (!site.metrikaId || !ym) return;
  ym(site.metrikaId, "reachGoal", goal);
}

// По адресу ссылки понимаем, в какой мессенджер ушёл посетитель.
export function goalForHref(href: string): Goal | null {
  if (href.startsWith(site.contacts.whatsapp.href) || href.includes("wa.me/")) return "whatsapp_click";
  if (href.startsWith(site.contacts.telegram.href) || href.includes("t.me/")) return "telegram_click";
  if (href.includes("instagram.com/")) return "instagram_click";
  return null;
}
