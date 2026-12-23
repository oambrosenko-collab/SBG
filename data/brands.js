/* Дані брендів. Демо-наповнення — замінюється на реальні бренди клієнта.
   Верстка сторінки бренду генерується з цього файла: новий бренд = новий об'єкт,
   правок у коді шаблону не потрібно. Пізніше легко переїжджає в CMS / JSON API.
   glass / cap / label — не окремі відтінки, а щаблі осі #221010 → #FFFDFA з референсу.
   logoStyle — накреслення назви в логотипній смузі; logo — шлях до реального лого,
   коли він з'явиться (смуга тоді показує <img> замість напису). */

export const BRANDS = [
  {
    id: 'maison-davray',
    logoStyle: 'italic', logo: null,
    photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Wetracorp-bottles.jpg',
    heroPhoto: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Wetracorp-bottles2.jpg',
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
          { name: 'European Standard — Silky Velvet', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/5.jpg', kind: { ru: 'Silky Velvet', en: 'Silky Velvet' }, abv: 40.0, vol: 700, volExtra: '1 L', color: '#1C2A42',
            desc: { ru: 'European Standard производится в регионе Коньяк (Франция) из французского сырья. Для создания этого премиального спирта используется высококачественная пшеница, выращенная в Пикардии на севере Франции, а также вода из подземного источника Жансак-ля-Паллю, обеспечивающая кристальную чистоту и хорошую насыщенность кальцием. От поля до розлива главный эксперт European Standard контролирует процесс производства, гарантируя, что напиток сохраняет тонкий аромат исходных компонентов.',
                    en: 'The European Standard is produced in the Cognac region (France), from French raw materials. To create this premium spirit, high-quality wheat grown in Picardy in northern France is used, as well as water from the underground source of Jansac-la-Pallu, which provides crystal purity and good calcium saturation. From the field to bottling, the Chief Expert of European Standard monitors the production process, ensuring the drink embodies the subtle aroma of the original components.' } },
          { name: 'European Standard — Limited Edition', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/3.jpg', kind: { ru: 'Лимитированная серия', en: 'Limited Edition' }, abv: 40.0, vol: 700, volExtra: '1 L', color: '#45523A',
            desc: { ru: 'European Standard Organic — премиальный спирт, производимый в строгом соответствии со строгими международными стандартами органической сертификации. От свободных от пестицидов полей Пикардии до нашей винокурни в Коньяке — каждый этап тщательно проверяется. Изготовленный из 100% пшеницы без ГМО и чистой родниковой воды, он предлагает превосходную чистоту без синтетических добавок, полностью отвечая ожиданиям самых взыскательных экологически сознательных потребителей.',
                    en: 'The European Standard Organic is a premium spirit strictly produced in accordance with rigorous international organic certification standards. From the pesticide-free fields of Picardy to our Cognac distillery, every step is meticulously audited. Made with 100% non-GMO wheat and pure spring water, it offers superior purity, without any synthetic additives, fully meeting the expectations of the most discerning eco-conscious consumers.' } },
          { name: 'European Standard — Platinum Edition', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/4.jpg', kind: { ru: 'Платиновое издание', en: 'Platinum Edition' }, abv: 40.0, vol: 700, volExtra: '1 L', color: '#3A3A3D',
            desc: { ru: 'European Standard Platinum отличается дополнительной очисткой. Помимо пятиступенчатой дистилляции, определяющим этапом производства является финальная очистка платиновыми фильтрами, что поднимает напиток до уровня Ultra-Premium. Выступая мощным катализатором, платина устраняет микропримеси и окисляет альдегиды на молекулярном уровне, полностью нейтрализуя резкий запах и горечь. Результат — исключительные органолептические свойства: шелковистая текстура, безупречная прозрачность и изысканное послевкусие.',
                    en: 'The European Standard Platinum vodka is distinguished by its additional purification. Beyond its five-step distillation, the defining stage of production is a final purification through platinum filters, which brings the drink to the Ultra-Premium level. Acting as a powerful catalyst, platinum eliminates micro-impurities and oxidizes aldehydes at a molecular level, completely neutralizing any harsh odor and bitterness. This results in exceptional organoleptic properties: a silky texture, perfect clarity, and sophisticated aftertaste.' } },
          { name: "L'Étranger Vodka", photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/6.jpg', kind: { ru: 'Премиальная водка', en: 'Premium Vodka' }, abv: 40.0, vol: 700, volExtra: '1 L', color: '#C9CDD2',
            desc: { ru: 'L’Étranger передаёт загадочный дух путешественника, открывающего для себя вневременную элегантность Парижа. Разделяя то же престижное коньячное наследие и французское мастерство, что и European Standard, эта водка отличается исключительно утончённым вкусом и шелковистым, лёгким финишем. Созданная для тех, кто ценит тонкие нюансы премиального спирта, она дарит изысканный вкусовой опыт, отражающий очарование французского «art de vivre».',
                    en: 'L’Étranger captures the enigmatic spirit of a traveler exploring the timeless elegance of Paris. While sharing the same prestigious Cognac heritage and French craftsmanship as European Standard, this vodka is defined by an exceptionally refined palate and a silky, light finish. Crafted for those who appreciate the subtle nuances of a premium spirit, it offers a sophisticated taste experience that mirrors the charm of French "art de vivre."' } },
          { name: 'American Grade Vodka', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/2.jpg', kind: { ru: 'Американский дух', en: 'American Spirit' }, abv: 40.0, vol: 700, volExtra: '1 L', color: '#2B3A5C',
            desc: { ru: 'American Grade — водка пятикратной дистилляции из премиальной пшеницы, произведённая и разлитая в США. Чистый, смелый и мягкий характер в каждом глотке передаёт дух американского духа.',
                    en: 'American Grade Vodka is five times distilled from premium wheat and bottled in the U.S.A. Bold, clean and smooth, it carries the confident character of American spirit in every pour.' } }
        ]
      },
      {
        name: 'Tequila',
        items: [
          { name: 'El Poder del Sol — Ed. Shaman', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/11.jpg', shotWidth: 187, shotHeight: 274, kind: { ru: 'Текила Бланко', en: 'Tequila Blanco' }, abv: 38.0, vol: 700, color: '#918785',
            desc: { ru: 'El Poder del Sol, Ed. Shaman — эксклюзивная текила Бланко, созданная в Мексике по традиционным методам из голубой агавы высочайшего качества. Керамическая бутылка не только сохраняет исключительный вкус напитка, но и сама по себе является коллекционным предметом дизайна.',
                    en: 'El Poder del Sol, Ed. Shaman is an exclusive Tequila Blanco crafted in Mexico using traditional methods and the highest quality blue agave. The ceramic bottle not only preserves the spirit’s exceptional taste but also stands out as a collectible design piece.' } },
          { name: 'El Poder del Sol — Ed. Lord of Wind', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/12.jpg', shotWidth: 187, shotHeight: 274, kind: { ru: 'Текила Бланко', en: 'Tequila Blanco' }, abv: 38.0, vol: 700, color: '#7A6F6E',
            desc: { ru: 'El Poder del Sol, Ed. Lord of Wind — эксклюзивная текила Бланко, созданная в Мексике по традиционным методам из голубой агавы высочайшего качества. Керамическая бутылка не только сохраняет исключительный вкус напитка, но и сама по себе является коллекционным предметом дизайна.',
                    en: 'El Poder del Sol, Ed. Lord of Wind is an exclusive Tequila Blanco crafted in Mexico using traditional methods and the highest quality blue agave. The ceramic bottle not only preserves the spirit’s exceptional taste but also stands out as a collectible design piece.' } }
        ]
      }
    ]
  },

  {
    id: 'helsinki-group',
    logoStyle: 'plain', logo: null,
    photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/1-helsinki-vodka.jpg',
    name: 'Helsinki Group',
    country: { ru: '[країна]', en: '[country]' },
    cat: 'spirits',
    glass: '#857A79', cap: '#DED9D7', label: '#FFFDFA',
    tagline: {
      ru: '[опис бренду Helsinki Group]',
      en: '[Helsinki Group description]'
    },
    story: {
      ru: ['[Історія бренду Helsinki Group — додамо, коли буде матеріал.]'],
      en: ['[Helsinki Group story — to be added.]']
    },
    lines: [
      {
        name: 'Vodka',
        items: [
          { name: 'Helsinki Pure', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/1-helsinki-vodka.jpg', kind: { ru: 'Флагман бренда, с 2004 года', en: 'Brand flagship, since 2004' }, abv: 40.0, vol: 700, volExtra: '1 L',  color: '#9AA6AD',
            desc: { ru: 'Произведена из сверхтонкого пшеничного дистиллята, кристально чистой воды и проходит шестиступенчатую фильтрацию по финской рецептуре. Выпущена в 2004 году — это первая и самая продаваемая водка бренда Helsinki как в Чехии, так и на экспортных рынках.',
                    en: "Produced using ultra-fine wheat distillate, crystal-clear water and a meticulous six-stage filtration process based on a Finnish recipe. Launched in 2004, Helsinki Pure is the brand's original flagship vodka and its best-selling product across the Czech Republic and export markets." } },
          { name: 'Helsinki Raspberry', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/2-helsinki-malinova-vodka.jpg', kind: { ru: 'Best Vodka 2025, Prague CNSC', en: 'Best Vodka 2025, Prague CNSC' }, abv: 40.0, vol: 700, volExtra: '1 L', color: '#B23A6B',
            desc: { ru: 'Создана на той же основе, что и Helsinki Pure — тонкий пшеничный дистиллят, чистая вода и шестиступенчатая фильтрация — с добавлением вкуса и цвета свежей малины. Победитель Best Vodka 2025 на Prague CNSC, второй по продажам продукт бренда.',
                    en: "Built on the same foundation as Helsinki Pure — fine wheat distillate, pure water and six-stage filtration — finished with the colour and flavour of fresh raspberries. Winner of Best Vodka 2025 at Prague CNSC, it is the brand's second best-selling product." } },
          { name: 'Blue Edition', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/3-helsinki-vodka-blue-edition1.jpg', kind: { ru: '8-ступенева фільтрація, Best Vodka 2025/2026', en: '8x filtered, Best Vodka 2025 & 2026' }, abv: 40.0, vol: 700, volExtra: '0.5 L', color: '#2B4A6B',
            desc: { ru: 'Премиальная водка восьмиступенчатой фильтрации в бутылке с характерным синим градиентом и стеклом повышенного качества. Тонкий пшеничный спирт, чистая вода и увеличенный период отдыха перед розливом дают исключительно мягкий, чистый вкус — победитель Best Vodka 2025 и 2026 на Prague CNSC.',
                    en: 'An eight-stage filtered premium vodka in a redesigned bottle with a distinctive blue-gradient finish and higher-quality glass. Fine wheat spirit, pure water and extended resting before bottling result in an exceptionally smooth, clean vodka — winner of Best Vodka 2025 and 2026 at Prague CNSC.' } },
          { name: 'Blue Edition Metallic', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/4-helsinki-vodka-blue-edition-metalic1.jpg', kind: { ru: '8-ступенева фільтрація, Best Vodka 2025/2026', en: '8x filtered, Best Vodka 2025 & 2026' }, abv: 40.0, vol: 700, color: '#1C3A52',
            desc: { ru: 'Та же премиальная Blue Edition восьмиступенчатой фильтрации, в альтернативном металлизированном оформлении бутылки.',
                    en: 'The same premium, eight-stage filtered Blue Edition vodka, presented in an alternative metallic bottle finish.' } },
          { name: 'Forest Strawberry', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/5-helsinki-vodka-forest-strawberry1.jpg', kind: { ru: 'Ароматизована, на базі Blue Edition', en: 'Flavoured, Blue Edition base' }, abv: 40.0, vol: 700, color: '#B23A6B',
            desc: { ru: 'Современная премиальная водка, сочетающая мягкость Helsinki Vodka Blue Edition со свежим вкусом лесной земляники. Восьмиступенчатая фильтрация обеспечивает чистый, элегантный характер с лёгкой фруктовой сладостью.',
                    en: 'A modern premium vodka combining the smoothness of Helsinki Vodka Blue Edition with the fresh flavour of wild strawberries — eight-stage filtered for a clean, elegant character with a gentle fruity sweetness.' } },
          { name: 'Red Orange', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/6-helsinki-vodka-red-orange1.jpg', kind: { ru: 'Ароматизована, смак кров.апельсина', en: 'Flavoured, blood orange' }, abv: 40.0, vol: 700, color: '#C0392B',
            desc: { ru: 'Яркое сочетание сочных цитрусовых и характерной лёгкой горчинки кровавого апельсина на основе тонкого пшеничного спирта с восьмиступенчатой фильтрацией и натуральными фруктовыми эссенциями. Идеальна со льдом или в современных лонг-дринках.',
                    en: 'A vibrant blend of juicy citrus and the characteristic subtle bitterness of blood orange, built on fine wheat spirit and eight-stage filtration with natural fruit essences. Ideal served over ice or in modern long drinks.' } },
          { name: 'Banana Clean', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/7_helsinki-vodka-banana-clean1.jpg', kind: { ru: 'Ароматизована, смак банана', en: 'Flavoured, banana' }, abv: 40.0, vol: 700, color: '#D9B23C',
            desc: { ru: 'Оригинальная ароматизированная водка, сочетающая премиальную мягкость Helsinki Vodka со вкусом и ароматом спелых бананов — смелое, самобытное направление во вкусовых водках, с восьмиступенчатой фильтрацией.',
                    en: 'An original flavoured vodka combining the premium smoothness of Helsinki Vodka with the taste and aroma of ripe bananas — a bold, distinctive new direction in flavoured vodka, eight-stage filtered for exceptional smoothness.' } },
          { name: 'Vanilla Clean', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/8_helsinki-vodka-vanilla-clean1.jpg', kind: { ru: 'Ароматизована, ваніль з Папуа-Нової Гвінеї', en: 'Flavoured, Papua New Guinea vanilla' }, abv: 40.0, vol: 700, color: '#D8C79A',
            desc: { ru: 'Премиальная водка с ванильной эссенцией и натуральным мацератом стручков ванили из Папуа — Новой Гвинеи: деликатные пряные, сливочные и древесные ноты с долгим бархатистым послевкусием.',
                    en: 'Premium vodka layered with vanilla essence and a natural maceration of vanilla pods from Papua New Guinea, giving delicate spicy, creamy and subtly woody notes with a long, velvety finish.' } }
        ]
      },
      {
        name: 'Gin',
        items: [
          { name: 'H GIN Frozen Heaven', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/9-gin-blue1.jpg', shotWidth: 146, kind: { ru: 'Купажований джин', en: 'Blended gin' }, abv: 40.0, vol: 700, color: '#2E7D7A',
            desc: { ru: 'Премиальный купажированный джин на основе двух дистиллятов — английского происхождения и из небольшой винокурни в горах Моравской Валахии — с выраженными цитрусовыми нотами, особенно мандарином, и сбалансированным травяно-пряным букетом.',
                    en: 'A premium blended gin combining two distillates — one of English origin, the other from a small distillery in the mountains of Moravian Wallachia — with pronounced citrus notes, particularly tangerine, balanced by herbal and spicy botanicals.' } },
          { name: 'H GIN Pink Heaven', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/10-gin-pink1.jpg', kind: { ru: 'Купажований джин з ягодами', en: 'Blended gin with berries' }, abv: 40.0, vol: 700, color: '#C24A82',
            desc: { ru: 'Розовая версия H GIN на той же основе, что и Frozen Heaven, но с большей долей красных ягод — малины, лесной земляники и других — поверх выраженного можжевелового характера.',
                    en: 'The pink expression of H GIN, built on the same base as Frozen Heaven but with a greater share of red fruit — raspberries, wild strawberries and other berries — layered over the distinct character of juniper.' } },
          { name: 'H GIN London Dry', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/11-black-decoration1.jpg', shotWidth: 139, kind: { ru: 'Класичний Лондон Драй', en: 'Classic London Dry' }, abv: 40.0, vol: 700, color: '#232323',
            desc: { ru: 'Классический Лондон Драй Джин в стиле H GIN, оформлен в чёрном цвете с контрастной белой графикой. Чистый, интенсивный можжевельник в сопровождении травяных, пряных и лёгких цитрусовых нот — сухой, полнотелый и сбалансированный вкус.',
                    en: 'A classic London Dry Gin in the H GIN style, finished in elegant black with contrasting white graphics. Clean, intense juniper leads, complemented by herbal, spicy and subtle citrus notes, with a dry, full-bodied, well-balanced palate.' } },
          /* нижче — фото з папки клієнта, на етикетці бренд "Little Sin", не Helsinki;
             лишаємо за проханням клієнта. Офіційного каталогу на ці 3 позиції нема,
             описи — загальні, за стилем смаку, зчитаним з етикетки (London Dry /
             Blood Orange / Wild Strawberry), без вигаданих фактів про бренд. */
          { name: 'Little Sin London Dry', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/12-gin-darkblue1.jpg', shotWidth: 178, kind: { ru: 'Классический джин, 40%', en: 'Classic gin, 40%' }, abv: 40.0, vol: 500, color: '#1F3A5F',
            taste: { ru: 'Можжевельник, цитрусовая цедра, травяные нотки', en: 'Juniper, citrus zest, herbal notes' },
            pair: { ru: 'Джин-тоник, классические коктейли', en: 'Gin & tonic, classic cocktails' } },
          { name: 'Little Sin Blood Orange', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/13-gin-orange1.jpg', shotWidth: 189, kind: { ru: 'Цитрусовий джин, 40%', en: 'Citrus gin, 40%' }, abv: 40.0, vol: 500, color: '#C0392B',
            taste: { ru: 'Кровавый апельсин, можжевельник, лёгкая терпкость', en: 'Blood orange, juniper, a light tartness' },
            pair: { ru: 'Со льдом, лонг-дринки', en: 'Over ice, long drinks' } },
          { name: 'Little Sin Wild Strawberry', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/14-gin-berry1.jpg', shotWidth: 158, kind: { ru: 'Ягідний джин, 40%', en: 'Berry gin, 40%' }, abv: 40.0, vol: 500, color: '#9B2342',
            taste: { ru: 'Лесная земляника, можжевельник, мягкая сладость', en: 'Wild strawberry, juniper, gentle sweetness' },
            pair: { ru: 'Со льдом, фруктовые коктейли', en: 'Over ice, fruity cocktails' } }
        ]
      }
    ]
  },

  {
    id: 'bayadera-group',
    logoStyle: 'sans', logo: null,
    hideFromStrip: true, /* у стрічці вже є справжнє лого Bayadera з logos.js — текстовий дубль зайвий */
    photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/HLIBNY%20DAR1.jpg',
    name: 'Bayadera International Group',
    country: { ru: 'Україна', en: 'Ukraine' },
    cat: 'spirits',
    glass: '#857A79', cap: '#DED9D7', label: '#FFFDFA',
    tagline: {
      ru: 'Украинский производитель водки, джина, бренди и вина — Hlibny Dar, Kozak, Guardian, St. Andrew’s Gin и Koblevo.',
      en: 'Ukrainian spirits house behind Hlibny Dar, Kozak and Guardian vodkas, St. Andrew’s Gin and Koblevo wine and brandy.'
    },
    story: {
      ru: [
        'Bayadera International Group — украинский производитель и дистрибьютор, портфель которого охватывает водку, джин, бренди, вино, вермут и игристое, представленные более чем в 20 странах.',
        'Среди флагманских водок — Hlibny Dar (зерновой спирт, пятиступенчатая фильтрация), Kozak (историческое украинское имя, с 1492 года) и Guardian, а также более экспериментальные линии — обогащённая кислородом Blue Springs и голландская устричная G1 & Oyester.',
        'Портфель также включает St. Andrew’s Gin, бренди и вино Koblevo с черноморского побережья, а также вермут и игристое Marengo, которое производит винодельня Decordi в Италии.'
      ],
      en: [
        'Bayadera International Group is a Ukrainian producer and distributor spanning vodka, gin, brandy, wine, vermouth and sparkling wine, sold across more than 20 countries.',
        'Flagship vodkas include Hlibny Dar (pure grain spirit, five-stage filtration), Kozak (a historic Ukrainian name, dating back to 1492) and Guardian, alongside more experimental lines like oxygen-infused Blue Springs and the Dutch oyster spirit G1 Oyster.',
        'The portfolio also covers St. Andrew’s Gin, Koblevo brandy and wine from the Black Sea coast, and Marengo vermouth and sparkling wines produced by the Decordi winery in Italy.'
      ]
    },
    lines: [
      {
        name: 'Vodka',
        items: [
          { name: 'G1 Oyster', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Oyester1.jpg', kind: { ru: 'Нідерланди, органічна, 44%', en: 'Netherlands, organic, 44%' }, abv: 44.0, vol: 700, color: '#1C2A42',
            desc: { ru: 'Создана в Нидерландах — премиальный спирт, отражающий свежесть моря: гармоничное сочетание цитрусовой яркости и благородного характера. Органический пшеничный спирт и очищенная вода раскрывают морские акценты — солоноватую ноту устриц, минеральность раковин и мягкую солёность морской воды, дополненные лимоном, лемонграссом, морской спаржей и лёгкой пряностью.',
                    en: 'Crafted in the Netherlands, a premium spirit that reflects the freshness of the sea — a smooth fusion of citrus brightness and refined character. Organic wheat spirit and purified water reveal marine accents: the briny note of organic oysters, the mineral touch of their shells and the gentle salinity of seawater, lifted by lemon, lemongrass, sea asparagus and a hint of spice.' } },
          { name: 'Hlibny Dar', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/HLIBNY%20DAR1.jpg', kind: { ru: 'Зернова горілка, 40%', en: 'Pure grain vodka, 40%' }, abv: 40.0, vol: 500, color: '#8A1F2B',
            desc: { ru: 'Произведена исключительно из натуральных ингредиентов и спирта класса «Люкс» на воде из артезианских скважин, из 100% лучшего пшеничного зерна. Пятиступенчатая фильтрация обеспечивает бриллиантовую чистоту, а фирменная бутылка с тиснением — дань уважения рукам и сердцам, которые не останавливают мир.',
                    en: 'Produced exclusively from natural ingredients and Lux-class spirit, on water from artesian wells, from 100% of the best wheat grain. Five stages of in-depth filtration give diamond clarity, carried in a unique embossed bottle that pays tribute to the hands and hearts that keep the world moving.' } },
          { name: 'Kozak Classic', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Kozak-red2.jpg', kind: { ru: 'Українська горілка з 1492 року', en: 'Ukrainian vodka since 1492' }, abv: 40.0, vol: 700, color: '#7A1620',
            desc: { ru: 'Kozak — дань свободолюбивому украинскому казацкому духу: премиальная водка из спирта класса «Люкс», созданная по традиционным казацким рецептам с хлебным спиртом. Входит в топ-15 водок мира по объёму продаж, продаётся в 20 странах, узнаваема по бутылке с четырьмя равными гранями.',
                    en: 'Kozak pays tribute to the free-spirited Ukrainian cossack tradition — a premium vodka made from Lux-class spirit, crafted using traditional Kozak recipes infused with bread spirit. Ranked among the world’s top-15 vodkas by volume and sold in 20 countries, with a distinctive four-sided bottle.' } },
          { name: 'Kozak Ice', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/KozakIce1.jpg', kind: { ru: 'Українська горілка з 1492 року', en: 'Ukrainian vodka since 1492' }, abv: 40.0, vol: 700, color: '#1C3A6B',
            desc: { ru: 'Та же казацкая традиция в версии Ice — премиальная водка из спирта класса «Люкс» по традиционным рецептам с хлебным спиртом, в узнаваемой четырёхгранной бутылке.',
                    en: 'The same cossack tradition in the Ice expression — a premium vodka made from Lux-class spirit using traditional Kozak recipes, in the brand’s distinctive four-sided bottle.' } },
          { name: 'Blue Springs', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Bluespr1.jpg', kind: { ru: 'Киснева водка з Карпат, 40%', en: 'Oxygen-infused Carpathian vodka, 40%' }, abv: 40.0, vol: 700, color: '#2E4A6B',
            desc: { ru: 'Рождена в сердце украинских Карпат, создана на кристально чистой родниковой воде с инновационным процессом насыщения кислородом — сверхлёгкий, гладкий вкус в элегантной бутылке с тройной защитой крышки.',
                    en: 'Born from the heart of the Ukrainian Carpathians, crafted with crystal-clear spring water and an innovative air-infusion process that fills the vodka with oxygen for an ultra-light, smooth taste — housed in a sleek bottle with a triple-secured cap.' } },
          { name: 'Guardian Classic', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Gardian1.jpg', kind: { ru: 'Імпортна горілка, 40%', en: 'Imported vodka, 40%' }, abv: 40.0, vol: 1000, color: '#8A1620',
            desc: { ru: 'Guardian — это больше, чем водка: с культовым воином на коне на этикетке, создана из высококачественного спирта и кристально чистой воды. Classic — гладкая, чистая и безупречно сбалансированная классика.',
                    en: 'Guardian is more than a vodka — with its iconic warrior on horseback, it is crafted from high-quality alcohol and crystal-clear water for bold purity in every drop. The Classic expression is smooth, clean and timelessly balanced.' } }
        ]
      }
    ]
  },

  {
    id: 'alta-azul',
    logoStyle: 'serif', logo: null,
    photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/1AAblue.jpg',
    name: 'Alta Azul Tequila',
    country: { ru: 'Мексика · Халиско', en: 'Mexico · Jalisco' },
    cat: 'spirits',
    since: 1908,
    glass: '#857A79', cap: '#DED9D7', label: '#FFFDFA',
    tagline: {
      ru: 'Текила из 100% голубой агавы Blue Weber с высокогорий Халиско — сертификация NOM и CRT.',
      en: '100% Blue Weber agave tequila from the highlands of Jalisco, Mexico — NOM and CRT certified.'
    },
    story: {
      ru: [
        'Alta Azul производится из 100% голубой агавы Blue Weber, выращенной на высокогорьях Халиско, где богатая вулканическая почва придаёт агаве природную сладость и минеральную глубину.',
        'Каждая бутылка изготовлена по традиционным методам и сертифицирована NOM и CRT — это гарантия подлинности и качества.',
        'Линейка включает два варианта — Blanco и Reposado — в бутылках 375, 750, 1000 и 1750 мл, крепостью 40%.'
      ],
      en: [
        'Alta Azul is crafted from 100% Blue Weber agave grown in the highlands of Jalisco, where rich volcanic soil gives the agave natural sweetness and mineral depth.',
        'Every bottle is produced using traditional methods and carries official NOM and CRT certification, guaranteeing authenticity and quality.',
        'The range spans two expressions — Blanco and Reposado — bottled in 375, 750, 1000 and 1750 ml, all at 40% ABV.'
      ]
    },
    lines: [
      {
        name: 'Tequila',
        items: [
          { name: 'Alta Azul Blanco', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/1AAblue.jpg', kind: { ru: 'Текила Бланко', en: 'Tequila Blanco' }, abv: 40.0, vol: 750, volExtra: '375 / 1000 / 1750 ml', color: '#2C5F8A',
            desc: { ru: 'Blanco — самое чистое выражение агавы: свежее, яркое и элегантное. Травяные ноты, лёгкая цитрусовая искра и кристальная чистота — идеально и для чистой подачи, и для изысканных коктейлей.',
                    en: 'Blanco is the purest expression of agave — fresh, bright, and elegant. Expect crisp herbal notes, a hint of citrus sparkle, and crystal clarity, making it perfect both for sipping neat and for refined cocktails.' } },
          { name: 'Alta Azul Reposado', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/2AAred.jpg', kind: { ru: 'Текила Репосадо', en: 'Tequila Reposado' }, abv: 40.0, vol: 750, volExtra: '375 / 1000 / 1750 ml', color: '#7A3B2E',
            desc: { ru: 'Reposado выдержан для идеальной гармонии и баланса — тёплый и глубокий, с мягкими нотами дуба, лёгкой ванилью и штрихом специй, которые складываются в мягкий, выразительный вкус с долгим послевкусием.',
                    en: 'Reposado is aged to achieve perfect harmony and balance, captivating with warmth and depth — soft oak tones, gentle vanilla, and a touch of spice weave into a smooth, expressive profile that lingers long after the last sip.' } }
        ]
      }
    ]
  },

  {
    id: 'carlevana',
    logoStyle: 'sans', logo: null,
    photo: null, /* фото пляшок Carlevana додамо окремо, поки заглушка-бутафорія з даних бренду */
    name: 'Carlevana Winery',
    country: { ru: 'Молдова · Кодры', en: 'Moldova · Codru' },
    cat: 'wine',
    since: 1959,
    glass: '#4A3B3A', cap: '#BEB6B4', label: '#FFFDFA',
    tagline: {
      ru: 'Молдавская винодельня с 1959 года: виноградники региона Кодры и награды международных конкурсов.',
      en: 'Moldovan winery established in 1959, with vineyards in the Codru region and awards from international competitions.'
    },
    story: {
      ru: [
        'История Carlevana Winery начинается в 1959 году, в селе Мерений Ной в регионе Кодры — одном из главных винодельческих районов Молдовы.',
        'Хозяйство возделывает 151 гектар собственных виноградников на высоте 70–100 м, на плодородном чернозёме, сочетая местные и международные сорта винограда.',
        'Вина выдерживаются во французских дубовых бочках и отмечены медалями Concours Mondial de Bruxelles, Mundus Vini, Decanter и других международных конкурсов.'
      ],
      en: [
        "Carlevana Winery has its roots in 1959, in the village of Merenii Noi in Moldova's Codru region — one of the country's defining wine districts.",
        'The estate farms 151 hectares of its own vineyards at 70–100 m altitude, on fertile chernozem soil, combining native and international grape varieties.',
        'Wines are aged in French oak barrels and have earned medals at Concours Mondial de Bruxelles, Mundus Vini, Decanter and other international competitions.'
      ]
    },
    lines: [
      {
        name: 'Old Vintage · Limited Edition',
        note: { ru: 'BIN Collection — колекційні вина обмеженого тиражу', en: 'BIN Collection — limited-edition collector wines' },
        items: [
          { name: 'Cabernet Sauvignon, Black Raven', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/BR1.jpg', kind: { ru: 'Красное сухое, 2002, лимит 3300 бутылок', en: 'Red dry, 2002, limited to 3300 bottles' }, abv: 13.5, vol: 750, color: '#3D2C2C',
            desc: { ru: 'Винодельня Carlevana расположена в живописном месте, среди многовековых деревьев — на одном из них живёт чёрный ворон, который наблюдает за нами уже больше 20 лет. Со временем в нас выросло желание отдать дань уважения этому гостю — так появился Black Raven Cabernet Sauvignon 2002.',
                    en: 'Carlevana Winery is set in a picturesque place, surrounded by centuries-old trees — one of them is home to the black raven that has watched over us for more than 20 years. Over time we felt a growing wish to honor our guest, and that is how Black Raven Cabernet Sauvignon 2002 was born.' } },
          { name: 'Cabernet Sauvignon, Wolf', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/CabSovW1.jpg', kind: { ru: 'Красное сухое, 2003, лимит 1900 бутылок', en: 'Red dry, 2003, limited to 1900 bottles' }, abv: 13.5, vol: 750, color: '#342323',
            desc: { ru: 'Cabernet Sauvignon 2003 — выдающееся коллекционное вино, выдержанное в кавказских и французских дубовых бочках. Выпущено лимитированной серией и вошло в топ-1000 вин мира по версии конкурса Vinalies Internationales — пример безупречного мастерства и утончённого вкуса.',
                    en: 'Cabernet Sauvignon 2003 is a remarkable collection wine, aged in Caucasian and French oak barrels. Produced in a limited edition, it earned a place among the world’s top 1,000 wines at the Vinalies Internationales competition, showcasing exceptional craftsmanship and refined taste.' } },
          { name: 'Cabernet Sauvignon, Owl', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/CabSovO1.jpg', kind: { ru: 'Красное сухое, 2005, лимит 3800 бутылок', en: 'Red dry, 2005, limited to 3800 bottles' }, abv: 13.5, vol: 750, color: '#2F1E1E',
            desc: { ru: 'Cabernet Sauvignon 2005 — изысканное коллекционное вино, выдержанное во французских дубовых бочках. Лимитированная серия раскрывает утончённый характер со слоями насыщенных, многогранных вкусов и мягким финалом — вино, в котором видно мастерство выдержки и стремление к совершенству.',
                    en: 'Cabernet Sauvignon 2005 is a distinguished collection wine, matured in French oak barrels. This limited edition reveals a sophisticated profile, with layers of rich, nuanced flavors and a smooth finish. It’s a wine that speaks to the artistry of careful aging and the pursuit of perfection in winemaking.' } },
          { name: 'Malbec', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Malbec1.jpg', kind: { ru: 'Красное сухое, 2020, лимит 1990 бутылок', en: 'Red dry, 2020, limited to 1990 bottles' }, abv: 13.5, vol: 750, color: '#241C1C',
            desc: { ru: 'Вино выдержкой 12 месяцев, произведённое из винограда сорта Малбек урожая Carlevana — сложный ягодный вкус с тонкими нотами ванили и специй.',
                    en: 'A wine aged for 12 months and made from Malbec grapes grown by Carlevana, featuring complex berry flavors with subtle notes of vanilla and spice.' } }
        ]
      },
      {
        name: 'Reserve',
        note: { ru: 'Выдержка у французских дубовых барриках', en: 'Matured in French oak barriques' },
        items: [
          { name: 'Le Soreq', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/LeSoreq1.jpg', kind: { ru: 'Малбек и Мерло, 12 мес. в дубе', en: 'Malbec & Merlot, 12 months in oak' }, abv: 13.5, vol: 750, color: '#453030',
            taste: { ru: 'Слива, чёрная вишня, шоколад', en: 'Plum, black cherry, and chocolate' },
            pair: { ru: 'Красное мясо, печёный лосось, овощи на гриле', en: 'Red meat, baked salmon, roasted vegetables' } },
          { name: 'Merlotage', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Merlotage1.jpg', kind: { ru: 'Мерло, Малбек, Каберне, 18 мес. в дубе', en: 'Merlot, Malbec, Cabernet, 18 months in oak' }, abv: 13.5, vol: 750, color: '#3A2A2A',
            taste: { ru: 'Ежевика, слива, какао', en: 'Blackberry, plum, and cocoa' },
            pair: { ru: 'Стейк на гриле, барбекю, твёрдые сыры', en: 'Grilled steak, barbecue, and hard cheeses' } },
          { name: 'Rhein Riesling Old Vine', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Resl1.jpg', kind: { ru: 'Рислинг, лоза старше 25 лет, 3 мес. в дубе', en: 'Riesling, vines over 25 years old, 3 months in oak' }, abv: 12.0, vol: 750, color: '#C9CDB8',
            taste: { ru: 'Цветочные тона с лёгкой древесной ноткой', en: 'Floral accents and subtle woody notes' },
            pair: { ru: 'Рыба и морепродукты', en: 'Fish and seafood dishes' } }
        ]
      }
    ]
  },

  {
    id: 'vita-orhei-vit',
    logoStyle: 'rule', logo: null,
    photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Apple1.jpg',
    name: 'Vita Orhei-Vit',
    country: { ru: 'Молдова', en: 'Moldova' },
    cat: 'juice',
    glass: '#382827', cap: '#DED9D7', label: '#FFFDFA',
    tagline: {
      ru: 'Соки и нектары линейки Vita — 100% фруктовые и овощные соки, без красителей и ароматизаторов.',
      en: 'Juices and nectars from the Vita range — 100% fruit and vegetable juices, with no added colorants or flavourings.'
    },
    story: {
      ru: [
        'Vita — широкая линейка соков и нектаров: от чистых монофруктовых соков (яблоко, апельсин, томат) до купажей и нектаров на основе пюре персика, манго, абрикоса и других фруктов.',
        'Соки производятся без красителей и ароматизаторов, разливаются в тетра-пак и стеклянные бутылки объёмом от 0,2 до 1 литра, срок годности — от 18 до 36 месяцев в зависимости от формата.',
        'На сайте пока представлены четыре бестселлера линейки: яблочный, яблочно-виноградный, апельсиновый и томатный соки.'
      ],
      en: [
        'Vita is a wide range of juices and nectars — from pure single-fruit juices like apple, orange and tomato to fruit blends and nectars made with purees of peach, mango, apricot and more.',
        'The juices contain no added colorants or flavourings, are packed in Tetra Pak cartons and glass bottles from 0.2 to 1 litre, with a shelf life of 18 to 36 months depending on the format.',
        'The line-up currently on the site covers four of the range’s bestsellers: apple, apple & grape, orange and tomato juice.'
      ]
    },
    lines: [
      {
        name: 'Juices & Nectars',
        note: { ru: '100% сік, Tetra Pak 1 л', en: '100% juice, 1 L Tetra Pak' },
        items: [
          { name: 'Vita Apple', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Apple1.jpg', kind: { ru: '100% сік, 1 л', en: '100% juice, 1 L' }, abv: 0.0, vol: 1000, color: '#D9A441',
            desc: { ru: '100% яблочный сок без добавления сахара, красителей и ароматизаторов. Упаковка Tetra Pak 1 л, срок годности 18 месяцев.',
                    en: '100% apple juice with no added sugar, colorants or flavourings. 1 L Tetra Pak carton, 18-month shelf life.' } },
          { name: 'Vita Apple & Grape', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Grape1.jpg', kind: { ru: '100% сік, 1 л', en: '100% juice, 1 L' }, abv: 0.0, vol: 1000, color: '#6B2C5F',
            desc: { ru: 'Купаж яблочного и виноградного соков, 100% сок без красителей и ароматизаторов. Tetra Pak 1 л, срок годности 18 месяцев.',
                    en: 'A blend of apple and grape juice, 100% juice with no added colorants or flavourings. 1 L Tetra Pak carton, 18-month shelf life.' } },
          { name: 'Vita Orange', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Orange1.jpg', kind: { ru: '100% сік, 1 л', en: '100% juice, 1 L' }, abv: 0.0, vol: 1000, color: '#E07A1F',
            desc: { ru: '100% апельсиновый сок без красителей и ароматизаторов. Tetra Pak 1 л, срок годности 18 месяцев.',
                    en: '100% orange juice with no added colorants or flavourings. 1 L Tetra Pak carton, 18-month shelf life.' } },
          { name: 'Vita Tomato', photo: 'https://pub-e676f29659e544159aac8f00f55e8b73.r2.dev/Tomato1.jpg', kind: { ru: '100% сік, 1 л', en: '100% juice, 1 L' }, abv: 0.0, vol: 1000, color: '#C0392B',
            desc: { ru: '100% томатный сок без добавок. Tetra Pak 1 л, срок годности 18 месяцев.',
                    en: '100% tomato juice with no additives. 1 L Tetra Pak carton, 18-month shelf life.' } }
        ]
      }
    ]
  }
];
