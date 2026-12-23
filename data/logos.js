/* Компанії в логотипній смузі, у яких немає власної сторінки бренду
   (постачальники, холдинги, торгові партнери). Бренди з портфеля
   потрапляють у смугу автоматично з brands.js.

   УВАГА: `logo: null` означає, що справжнього файла логотипа ще немає і смуга
   показує просто набрану назву. Це НЕ логотип компанії. Щойно буде файл —
   logo: 'assets/logos/<file>.svg' і смуга підставить <img>.
   h — множник висоти відносно базової: широкі написи просять менше за
   високі локапи, інакше в ряду вони важать по-різному. */

export const EXTRA_LOGOS = [
  { name: 'Bayadera International Group', logoStyle: 'plain', logo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/bayadera.png', h: 0.62 },
  { name: 'Wetracorp — West East Trading Corporation', logoStyle: 'plain', logo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/wetracorp.png', h: 1 },
  { name: 'Nemiroff', logoStyle: 'plain', logo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/nemiroff.png', h: 1.15 }
];
