/* Словники RU / EN. Тексти відокремлені від верстки:
   додати мову = додати ключ у LANGS і об'єкт у T, шаблони не змінюються. */

export const LANGS = ['ru', 'en'];
export const DEFAULT_LANG = 'en';

export const T = {
  ru: {
    html: 'ru',
    company: 'Spirit Bridge Group',
    tagline: 'Luxury Trading Company',
    gate: {
      title: 'Вам есть 18 лет?',
      sub: 'Сайт о профессиональной дистрибуции алкогольных напитков.',
      yes: 'Да, мне есть 18',
      no: 'Нет',
      remember: 'Запомнить на этом устройстве',
      note: 'Употребляйте ответственно. Продажа лицам до 18 лет запрещена.',
      denied: 'Доступ к сайту открыт только совершеннолетним.'
    },
    nav: {
      menu: 'МЕНЮ', close: 'ЗАКРЫТЬ',
      items: ['О нас', 'География', 'Бренды', 'Контакты'],
      cta: 'Связаться с нами', call: 'Позвонить', wa: 'WhatsApp'
    },
    hero: {
      headline: ['Безупречный отбор.', 'От истока до рынка.'],
      cta2: 'Бренды',
      scroll: 'Вниз'
    },
    strip: { aria: 'Бренды в нашем портфеле' },
    brands: {
      label: 'Портфель',
      title: 'Бренды',
      lead: 'В Spirit Bridge Group качество начинается с отбора. Мы формируем портфель из премиальных вин и крепких напитков от признанных производителей со всего мира, отдавая приоритет лучшему сырью, подлинному происхождению и стабильному качеству.',
      open: 'Смотреть бренд'
    },
    about: {
      label: 'О нас',
      title: 'Кто мы',
      statement: [
        { t: 'Мы соединяем', hl: true },
        { t: ' ' },
        { t: 'отобранных производителей', hl: true },
        { t: ' со всего мира с ' },
        { t: 'рынками, которые знаем', hl: true },
        { t: ', и берём на себя всё, что между ними.' }
      ]
    },
    why: {
      title: 'Почему стоит работать с нами',
      cta: 'Связаться с нашими экспертами',
      items: [
        { t: 'Тщательно отобранный портфель', d: 'Мы выбираем премиальные вина и крепкий алкоголь по происхождению, качеству сырья и стандартам производства.' },
        { t: 'Надёжные партнёрства с производителями', d: 'Мы работаем с отобранными производителями со всего мира, выстраивая долгосрочные отношения и выводя их бренды на новые рынки.' },
        { t: 'Знание локального рынка', d: 'Мы понимаем рынки, на которых работаем, их требования и потребности оптовых и розничных партнёров.' },
        { t: 'Полный цикл дистрибуции', d: 'От таможенного оформления и акцизных процедур до логистики и доставки — мы ведём весь процесс поставки.' }
      ]
    },
    map: {
      label: 'География',
      title: 'Соединяем производителей с вашей картой напитков',
      titleLines: ['Соединяем', 'производителей с', 'вашей картой напитков'],
      pinPlaceholder: 'Текст скоро появится.',
      lead: 'Мы работаем за пределами границ, чтобы премиальные вина и крепкий алкоголь были доступны оптовым, розничным партнёрам и партнёрам в сфере гостеприимства. Наш фокус — стабильные поставки, прозрачные процессы и долгосрочное сотрудничество.'
    },
    form: {
      label: 'Контакты',
      title: 'Связаться с нами',
      name: 'Имя',
      place: 'Компания',
      phone: 'Телефон',
      submit: 'Заказать звонок',
      sending: 'Отправляем…',
      ok: 'Заявка принята. Перезвоним сегодня.',
      err: 'Заполните все поля.'
    },
    brandPage: {
      back: 'Все бренды',
      story: 'Производитель',
      lines: 'Линейки и бутылки',
      abv: 'Крепость',
      vol: 'Объём',
      taste: 'Вкус',
      pair: 'Сочетания',
      cta: 'Прайс и дегустация',
      ctaLead: 'Цены не публикуются на сайте. Пришлём персональный прайс под вашу карту.',
      price: 'Запросить прайс',
      tasting: 'Заказать дегустацию',
      pdf: 'Каталог бренда (PDF)',
      since: 'Основан',
      next: 'Следующий бренд'
    },
    footer: {
      addr: 'Баку, [адрес]',
      resp: 'Употребляйте ответственно. Продажа лицам до 18 лет запрещена.',
      demo: 'Демо-наполнение: бренды, партнёры, тексты и цифры — примеры.',
      rights: '© 2026 Spirit Bridge Group'
    }
  },

  en: {
    html: 'en',
    company: 'Spirit Bridge Group',
    tagline: 'Luxury Trading Company',
    gate: {
      title: 'Are you 18 or older?',
      sub: 'This site is about professional distribution of alcoholic drinks.',
      yes: 'Yes, I am 18+',
      no: 'No',
      remember: 'Remember me on this device',
      note: 'Please drink responsibly. Sale to persons under 18 is prohibited.',
      denied: 'This site is open to adults only.'
    },
    nav: {
      menu: 'MENU', close: 'CLOSE',
      items: ['About', 'Reach', 'Brands', 'Contact'],
      cta: 'Contact us', call: 'Call us', wa: 'WhatsApp'
    },
    hero: {
      headline: ['The finest selection.', 'From origin to market.'],
      cta2: 'Brands',
      scroll: 'Scroll'
    },
    strip: { aria: 'Brands in our portfolio' },
    brands: {
      label: 'Portfolio',
      title: 'Brands',
      lead: 'At Spirit Bridge Group, quality begins with selection. We build our portfolio around premium wines and spirits from established producers worldwide, prioritizing the finest ingredients, authentic origins, and consistent quality.',
      open: 'View brand'
    },
    about: {
      label: 'About',
      title: 'Who we are',
      statement: [
        { t: 'We connect', hl: true },
        { t: ' ' },
        { t: 'selected producers', hl: true },
        { t: ' from around the world ' },
        { t: 'with the markets we know', hl: true },
        { t: ' and take care of everything in between.' }
      ]
    },
    why: {
      title: 'Why partner with us',
      cta: 'Contact our experts',
      items: [
        { t: 'Carefully selected portfolio', d: 'We choose premium wines and spirits based on their origin, quality of ingredients, and production standards.' },
        { t: 'Strong producer partnerships', d: 'We work with selected producers from around the world, building lasting relationships and bringing their brands to new markets.' },
        { t: 'Local market expertise', d: 'We understand the markets we operate in, their requirements, and the needs of wholesale and retail partners.' },
        { t: 'End-to-end distribution', d: 'From customs clearance and excise procedures to logistics and delivery, we manage every stage of the supply process.' }
      ]
    },
    map: {
      label: 'Reach',
      title: 'Connecting producers with your drink list',
      titleLines: ['Connecting', 'producers with', 'your drink list'],
      pinPlaceholder: 'Text coming soon.',
      lead: 'We work across borders to make premium wines and spirits accessible to wholesale, retail, and hospitality partners. Our focus is on consistent supply, transparent processes, and long-term cooperation.'
    },
    form: {
      label: 'Contact',
      title: 'Contact us',
      name: 'Name',
      place: 'Company',
      phone: 'Phone',
      submit: 'Request a Callback',
      sending: 'Sending…',
      ok: 'Request received. We will call you today.',
      err: 'Please fill in every field.'
    },
    brandPage: {
      back: 'All brands',
      story: 'The producer',
      lines: 'Ranges and bottles',
      abv: 'ABV',
      vol: 'Volume',
      taste: 'Taste',
      pair: 'Pairing',
      cta: 'Price list and tasting',
      ctaLead: 'Prices are not published here. We send a personal list matched to your venue.',
      price: 'Request price list',
      tasting: 'Book a tasting',
      pdf: 'Brand catalogue (PDF)',
      since: 'Established',
      next: 'Next brand'
    },
    footer: {
      addr: 'Baku, [address]',
      resp: 'Please drink responsibly. Sale to persons under 18 is prohibited.',
      demo: 'Demo content: brands, partners, texts and figures are placeholders.',
      rights: '© 2026 Spirit Bridge Group'
    }
  }
};

/* Контакти — єдине місце правки */
export const CONTACT = {
  phone: '+994 12 000 00 00',
  phoneHref: '+994120000000',
  whatsapp: '994500000000',
  telegram: 'example',
  instagram: 'example',
  email: 'hello@example.az'
};
