/* Дані брендів. Демо-наповнення — замінюється на реальні бренди клієнта.
   Верстка сторінки бренду генерується з цього файла: новий бренд = новий об'єкт,
   правок у коді шаблону не потрібно. Пізніше легко переїжджає в CMS / JSON API.
   glass / cap / label — не окремі відтінки, а щаблі осі #221010 → #FFFDFA з референсу.
   logoStyle — накреслення назви в логотипній смузі; logo — шлях до реального лого,
   коли він з'явиться (смуга тоді показує <img> замість напису). */

export const BRANDS = [
  {
    id: 'villa-orsini',
    logoStyle: 'rule', logo: null,
    hideFromStrip: true, /* у стрічці вже є справжнє лого Wetracorp з logos.js — текстовий дубль із рисками зайвий */
    photo: 'assets/brands/wetracorp-bottles.jpg',
    name: 'Wetracorp Group',
    cat: 'wine',
    since: 1934,
    glass: '#382827', cap: '#DED9D7', label: '#FFFDFA',
    tagline: {
      ru: 'Premium vodka produced in France and tequila of the highest quality from Mexico.',
      en: 'Premium vodka produced in France and tequila of the highest quality from Mexico.'
    },
    story: {
      ru: [
        'Villa Orsini — 42 гектара на юге Кьянти, во владении одной семьи с 1934 года.',
        'Урожай собирают вручную, брожение идёт на диких дрожжах, выдержка — в бочках из славонского дуба.',
        'Годовой объём — 180 тысяч бутылок: достаточно мало, чтобы контролировать каждую партию.'
      ],
      en: [
        'Villa Orsini farms 42 hectares in southern Chianti, held by the same family since 1934.',
        'Grapes are picked by hand, fermented with native yeast and aged in Slavonian oak.',
        'Output is 180,000 bottles a year — small enough to control every lot.'
      ]
    },
    lines: [
      {
        name: 'Classico',
        note: { ru: 'Базовая линия для винной карты', en: 'Everyday range for the wine list' },
        items: [
          { name: 'Orsini Rosso', kind: { ru: 'Красное сухое', en: 'Dry red' }, abv: 13.5, vol: 750, color: '#3D2C2C',
            taste: { ru: 'Вишня, сухие травы, мягкий танин', en: 'Cherry, dried herbs, soft tannin' },
            pair: { ru: 'Гриль, паста с томатами', en: 'Grilled meat, tomato pasta' } },
          { name: 'Orsini Bianco', kind: { ru: 'Белое сухое', en: 'Dry white' }, abv: 12.5, vol: 750, color: '#918785',
            taste: { ru: 'Зелёное яблоко, цедра', en: 'Green apple, citrus zest' },
            pair: { ru: 'Рыба, белые сыры', en: 'Fish, fresh cheese' } }
        ]
      },
      {
        name: 'Riserva',
        note: { ru: 'Для шеф-карты и подарка', en: 'For chef pairings and gifting' },
        items: [
          { name: 'Orsini Riserva', kind: { ru: 'Красное сухое, 24 мес.', en: 'Dry red, 24 months' }, abv: 14.0, vol: 750, color: '#342323',
            taste: { ru: 'Чёрная вишня, табак, долгий финал', en: 'Black cherry, tobacco, long finish' },
            pair: { ru: 'Бистекка, выдержанные сыры', en: 'Bistecca, aged cheese' } },
          { name: 'Vigna Alta', kind: { ru: 'Одиночный виноградник, 36 мес.', en: 'Single vineyard, 36 months' }, abv: 14.5, vol: 750, color: '#2F1E1E',
            taste: { ru: 'Черника, кедр, минеральность', en: 'Blackberry, cedar, mineral' },
            pair: { ru: 'Дичь, трюфель', en: 'Game, truffle' } }
        ]
      }
    ]
  },

  {
    id: 'maison-davray',
    logoStyle: 'italic', logo: null,
    photo: 'assets/brands/wetracorp-bottles.jpg',
    heroPhoto: 'assets/brands/wetracorp-bottles3.jpg',
    name: 'Wetracorp Group',
    country: { ru: 'Франция · Шампань', en: 'France · Champagne' },
    cat: 'sparkling',
    since: 1908,
    glass: '#695C5B', cap: '#FFFDFA', label: '#FFFDFA',
    tagline: {
      ru: 'Premium vodka produced in France and tequila of the highest quality from Mexico.',
      en: 'Premium vodka produced in France and tequila of the highest quality from Mexico.'
    },
    story: {
      ru: [
        'Wetracorp создаёт портфель премиальных спиртных напитков в сотрудничестве с отобранными производителями со всего мира.',
        'От французской водки, созданной из тщательно отобранной пшеницы и чистой подземной воды, до мексиканской текилы из голубой агавы — каждый бренд отражает традиции и производственное мастерство своего региона происхождения.',
        'Компания делает акцент на качестве сырья, устоявшихся стандартах производства и уникальной идентичности каждого продукта.'
      ],
      en: [
        'Wetracorp develops a portfolio of premium spirits in collaboration with selected producers from around the world.',
        'From French vodka crafted with carefully sourced wheat and pure underground water to Mexican tequila made from blue agave, each brand reflects the traditions and production expertise of its region of origin.',
        'The company focuses on quality ingredients, established production standards, and distinctive product identities.'
      ]
    },
    lines: [
      {
        name: 'Vodka',
        items: [
          { name: 'European Standard — Silky Velvet', photo: 'assets/brands/vodka-5.jpg', kind: { ru: 'Silky Velvet', en: 'Silky Velvet' }, abv: 40.0, vol: 700, volExtra: '1 L', color: '#1C2A42',
            desc: { ru: 'European Standard производится в регионе Коньяк (Франция) из французского сырья. Для создания этого премиального спирта используется высококачественная пшеница, выращенная в Пикардии на севере Франции, а также вода из подземного источника Жансак-ля-Паллю, обеспечивающая кристальную чистоту и хорошую насыщенность кальцием. От поля до розлива главный эксперт European Standard контролирует процесс производства, гарантируя, что напиток сохраняет тонкий аромат исходных компонентов.',
                    en: 'The European Standard is produced in the Cognac region (France), from French raw materials. To create this premium spirit, high-quality wheat grown in Picardy in northern France is used, as well as water from the underground source of Jansac-la-Pallu, which provides crystal purity and good calcium saturation. From the field to bottling, the Chief Expert of European Standard monitors the production process, ensuring the drink embodies the subtle aroma of the original components.' } },
          { name: 'European Standard — Limited Edition', photo: 'assets/brands/vodka-3.jpg', kind: { ru: 'Лимитированная серия', en: 'Limited Edition' }, abv: 40.0, vol: 700, volExtra: '1 L', color: '#45523A',
            desc: { ru: 'European Standard Organic — премиальный спирт, производимый в строгом соответствии со строгими международными стандартами органической сертификации. От свободных от пестицидов полей Пикардии до нашей винокурни в Коньяке — каждый этап тщательно проверяется. Изготовленный из 100% пшеницы без ГМО и чистой родниковой воды, он предлагает превосходную чистоту без синтетических добавок, полностью отвечая ожиданиям самых взыскательных экологически сознательных потребителей.',
                    en: 'The European Standard Organic is a premium spirit strictly produced in accordance with rigorous international organic certification standards. From the pesticide-free fields of Picardy to our Cognac distillery, every step is meticulously audited. Made with 100% non-GMO wheat and pure spring water, it offers superior purity, without any synthetic additives, fully meeting the expectations of the most discerning eco-conscious consumers.' } },
          { name: 'European Standard — Platinum Edition', photo: 'assets/brands/vodka-4.jpg', kind: { ru: 'Платиновое издание', en: 'Platinum Edition' }, abv: 40.0, vol: 700, volExtra: '1 L', color: '#3A3A3D',
            desc: { ru: 'European Standard Platinum отличается дополнительной очисткой. Помимо пятиступенчатой дистилляции, определяющим этапом производства является финальная очистка платиновыми фильтрами, что поднимает напиток до уровня Ultra-Premium. Выступая мощным катализатором, платина устраняет микропримеси и окисляет альдегиды на молекулярном уровне, полностью нейтрализуя резкий запах и горечь. Результат — исключительные органолептические свойства: шелковистая текстура, безупречная прозрачность и изысканное послевкусие.',
                    en: 'The European Standard Platinum vodka is distinguished by its additional purification. Beyond its five-step distillation, the defining stage of production is a final purification through platinum filters, which brings the drink to the Ultra-Premium level. Acting as a powerful catalyst, platinum eliminates micro-impurities and oxidizes aldehydes at a molecular level, completely neutralizing any harsh odor and bitterness. This results in exceptional organoleptic properties: a silky texture, perfect clarity, and sophisticated aftertaste.' } },
          { name: "L'Étranger Vodka", photo: 'assets/brands/vodka-6.jpg', kind: { ru: 'Премиальная водка', en: 'Premium Vodka' }, abv: 40.0, vol: 700, volExtra: '1 L', color: '#C9CDD2',
            desc: { ru: 'L’Étranger передаёт загадочный дух путешественника, открывающего для себя вневременную элегантность Парижа. Разделяя то же престижное коньячное наследие и французское мастерство, что и European Standard, эта водка отличается исключительно утончённым вкусом и шелковистым, лёгким финишем. Созданная для тех, кто ценит тонкие нюансы премиального спирта, она дарит изысканный вкусовой опыт, отражающий очарование французского «art de vivre».',
                    en: 'L’Étranger captures the enigmatic spirit of a traveler exploring the timeless elegance of Paris. While sharing the same prestigious Cognac heritage and French craftsmanship as European Standard, this vodka is defined by an exceptionally refined palate and a silky, light finish. Crafted for those who appreciate the subtle nuances of a premium spirit, it offers a sophisticated taste experience that mirrors the charm of French "art de vivre."' } },
          { name: 'American Grade Vodka', photo: 'assets/brands/vodka-2.jpg', kind: { ru: 'Американский дух', en: 'American Spirit' }, abv: 40.0, vol: 700, volExtra: '1 L', color: '#2B3A5C',
            desc: { ru: 'American Grade — водка пятикратной дистилляции из премиальной пшеницы, произведённая и разлитая в США. Чистый, смелый и мягкий характер в каждом глотке передаёт дух американского духа.',
                    en: 'American Grade Vodka is five times distilled from premium wheat and bottled in the U.S.A. Bold, clean and smooth, it carries the confident character of American spirit in every pour.' } }
        ]
      },
      {
        name: 'Tequila',
        items: [
          { name: 'El Poder del Sol — Ed. Shaman', photo: 'assets/brands/tequila-shaman-v2.jpg', shotWidth: 187, shotHeight: 274, kind: { ru: 'Текила Бланко', en: 'Tequila Blanco' }, abv: 38.0, vol: 700, color: '#918785',
            desc: { ru: 'El Poder del Sol, Ed. Shaman — эксклюзивная текила Бланко, созданная в Мексике по традиционным методам из голубой агавы высочайшего качества. Керамическая бутылка не только сохраняет исключительный вкус напитка, но и сама по себе является коллекционным предметом дизайна.',
                    en: 'El Poder del Sol, Ed. Shaman is an exclusive Tequila Blanco crafted in Mexico using traditional methods and the highest quality blue agave. The ceramic bottle not only preserves the spirit’s exceptional taste but also stands out as a collectible design piece.' } },
          { name: 'El Poder del Sol — Ed. Lord of Wind', photo: 'assets/brands/tequila-lordofwind-v2.jpg', shotWidth: 187, shotHeight: 274, kind: { ru: 'Текила Бланко', en: 'Tequila Blanco' }, abv: 38.0, vol: 700, color: '#7A6F6E',
            desc: { ru: 'El Poder del Sol, Ed. Lord of Wind — эксклюзивная текила Бланко, созданная в Мексике по традиционным методам из голубой агавы высочайшего качества. Керамическая бутылка не только сохраняет исключительный вкус напитка, но и сама по себе является коллекционным предметом дизайна.',
                    en: 'El Poder del Sol, Ed. Lord of Wind is an exclusive Tequila Blanco crafted in Mexico using traditional methods and the highest quality blue agave. The ceramic bottle not only preserves the spirit’s exceptional taste but also stands out as a collectible design piece.' } }
        ]
      }
    ]
  },

  {
    id: 'roble-negro',
    logoStyle: 'sans', logo: null,
    photo: 'assets/brands/wetracorp-bottles.jpg',
    name: 'Wetracorp Group',
    country: { ru: 'Испания · Риоха', en: 'Spain · Rioja' },
    cat: 'wine',
    since: 1971,
    glass: '#4A3B3A', cap: '#BEB6B4', label: '#FFFDFA',
    tagline: {
      ru: 'Premium vodka produced in France and tequila of the highest quality from Mexico.',
      en: 'Premium vodka produced in France and tequila of the highest quality from Mexico.'
    },
    story: {
      ru: [
        'Roble Negro начинался в 1971 году как кооператив в Риоха-Баха, сегодня это 11 виноградарей.',
        'Стиль узнаваемый: спелый фрукт, ваниль, тёплый дуб — для баров и мяса на углях.',
        'Это наш самый объёмный партнёр: 1,2 миллиона бутылок в год.'
      ],
      en: [
        'Roble Negro started in 1971 as a co-op in Rioja Baja and now works with 11 growers.',
        'The style is recognisable: ripe fruit, vanilla, warm oak — built for bars and grilled food.',
        'It is our highest-volume partner at 1.2 million bottles a year.'
      ]
    },
    lines: [
      {
        name: 'Crianza',
        note: { ru: 'Оборотная линия', en: 'Volume range' },
        items: [
          { name: 'Negro Crianza', kind: { ru: 'Красное, 12 мес.', en: 'Red, 12 months' }, abv: 13.5, vol: 750, color: '#433433',
            taste: { ru: 'Слива, ваниль, сладкая специя', en: 'Plum, vanilla, sweet spice' },
            pair: { ru: 'Шашлык, овощи на углях', en: 'Kebab, charred vegetables' } },
          { name: 'Negro Rosado', kind: { ru: 'Розовое сухое', en: 'Dry rosé' }, abv: 13.0, vol: 750, color: '#857A79',
            taste: { ru: 'Земляника, гранат', en: 'Strawberry, pomegranate' },
            pair: { ru: 'Летняя терраса, закуски', en: 'Summer terrace, small plates' } }
        ]
      },
      {
        name: 'Reserva',
        note: { ru: 'Верхний сегмент', en: 'Upper tier' },
        items: [
          { name: 'Negro Reserva', kind: { ru: 'Красное, 24 мес.', en: 'Red, 24 months' }, abv: 14.0, vol: 750, color: '#382827',
            taste: { ru: 'Чёрный фрукт, какао, кожа', en: 'Dark fruit, cocoa, leather' },
            pair: { ru: 'Баранина, мангал', en: 'Lamb, open fire' } }
        ]
      }
    ]
  },

  {
    id: 'glen-arran',
    logoStyle: 'serif', logo: null,
    photo: 'assets/brands/wetracorp-bottles.jpg',
    name: 'Wetracorp Group',
    country: { ru: 'Шотландия · Спейсайд', en: 'Scotland · Speyside' },
    cat: 'spirits',
    since: 1886,
    glass: '#857A79', cap: '#DED9D7', label: '#FFFDFA',
    tagline: {
      ru: 'Premium vodka produced in France and tequila of the highest quality from Mexico.',
      en: 'Premium vodka produced in France and tequila of the highest quality from Mexico.'
    },
    story: {
      ru: [
        'Glen Arran работает в верховьях реки Спей с 1886 года, два медных куба.',
        'Выдержка в бочках из-под олоросо и бурбона, розлив 46% без холодной фильтрации.',
        'Для барной карты: работает и в коктейле, и как отдельная позиция.'
      ],
      en: [
        'Glen Arran has run two copper stills on the upper Spey since 1886.',
        'Maturation is in oloroso and bourbon casks; bottled at 46%, non-chill-filtered.',
        'For bar lists it works both as a cocktail base and as a pour on its own.'
      ]
    },
    lines: [
      {
        name: 'Core',
        note: { ru: 'Постоянная линия', en: 'Core range' },
        items: [
          { name: 'Glen Arran 10', kind: { ru: 'Односолодовый, 10 лет', en: 'Single malt, 10 years' }, abv: 46.0, vol: 700, color: '#9C9391',
            taste: { ru: 'Мёд, груша, солод', en: 'Honey, pear, malt' },
            pair: { ru: 'Хайбол, с содовой', en: 'Highball, with soda' } },
          { name: 'Glen Arran 15', kind: { ru: 'Олоросо, 15 лет', en: 'Oloroso, 15 years' }, abv: 46.0, vol: 700, color: '#7A6F6E',
            taste: { ru: 'Сухофрукты, орех, корица', en: 'Dried fruit, nut, cinnamon' },
            pair: { ru: 'Чистый, с крупным льдом', en: 'Neat, or one large cube' } }
        ]
      },
      {
        name: 'Cask Selection',
        note: { ru: 'Подарок и лимитированные партии', en: 'Gifting and limited lots' },
        items: [
          { name: 'Arran Single Cask', kind: { ru: 'Одна бочка, крепость бочки', en: 'Single cask, cask strength' }, abv: 57.2, vol: 700, color: '#645756',
            taste: { ru: 'Плотный, смолистый, тёплый', en: 'Thick, resinous, warm' },
            pair: { ru: 'Корпоративный подарок, коллекция', en: 'Corporate gifting, collectors' } }
        ]
      }
    ]
  }
];
