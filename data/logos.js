/* Компанії в логотипній смузі, у яких немає власної сторінки бренду
   (постачальники, холдинги, торгові партнери). Бренди з портфеля
   потрапляють у смугу автоматично з brands.js.

   УВАГА: `logo: null` означає, що справжнього файла логотипа ще немає і смуга
   показує просто набрану назву. Це НЕ логотип компанії. Щойно буде файл —
   logo: 'assets/logos/<file>.svg' і смуга підставить <img>.
   h — множник висоти відносно базової: широкі написи просять менше за
   високі локапи, інакше в ряду вони важать по-різному. */

export const EXTRA_LOGOS = [
  { name: 'Bayadera Group', logoStyle: 'plain', logo: 'assets/logos/bayadera.png', h: 0.62 },
  { name: 'Wetracorp — West East Trading Corporation', logoStyle: 'plain', logo: 'assets/logos/wetracorp.png', h: 1 },
  { name: 'Nemiroff', logoStyle: 'plain', logo: 'assets/logos/nemiroff.png', h: 1.15 }
];
