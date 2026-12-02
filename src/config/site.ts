export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  minBudgetUsd: 100,

  // Номер счётчика Яндекс Метрики. Пока 0 — счётчик на сайт не ставится.
  metrikaId: 0 as number,

  // Коды подтверждения прав в вебмастерских кабинетах. Удалять нельзя: проверка повторяется.
  verification: {
    bing: "402758D4C69F82946FC7C88A9A81DCE8",
    yandex: "460334921bb21f50" as string,
  },

  contacts: {
    telegram: {
      label: "@sino0on",
      href: "https://t.me/sino0on",
    },
    whatsapp: {
      label: "+996 707 945 462",
      href: "https://wa.me/996707945462",
    },
    instagram: {
      label: "@dastan.it",
      href: "https://instagram.com/dastan.it",
    },
  },

  // Часы, в которые Дастан на связи. По ним считается статус рядом с часами.
  availability: {
    timeZone: "Asia/Bishkek",
    fromHour: 10,
    toHour: 20,
  },
} as const;

export type ContactChannel = keyof typeof site.contacts;
