// Every word on the site, in three languages. Facts only: nothing here is invented, and no client is named.
const t = (en, uz, ru) => ({ en, uz, ru })

export const SITE = 'https://iskandari.com'
export const LANGS = ['en', 'uz', 'ru']
export const LANG_NAMES = { en: 'English', uz: 'O‘zbekcha', ru: 'Русский' }

export const LINKS = {
  write: 'https://t.me/kodirov_iskandar', // the button "Write to me" everywhere on the site
  github: 'https://github.com/itsdotnet',
  linkedin: 'https://www.linkedin.com/in/itsdotnet/',
  x: 'https://x.com/its_dotnet',
  company: 'https://tamalsoft.uz/',
}

export const NAME = t('Iskandar Qodirov', 'Iskandar Qodirov', 'Искандар Кодиров')
export const OTHER_SPELLINGS = ['Iskandar Kodirov', 'Искандар Кодиров', 'Искандар Қодиров', 'Iskandar Qodirov']

export const ui = {
  role: t('Software developer · Tashkent', 'Dasturchi · Toshkent', 'Разработчик · Ташкент'),
  skip: t('Skip to the text', 'Asosiy qismga o‘tish', 'К основному содержанию'),
  work: t('Work', 'Loyihalar', 'Проекты'),
  skills: t('What I do', 'Xizmatlar', 'Услуги'),
  about: t('About', 'Men haqimda', 'Обо мне'),
  cv: t('CV', 'Rezyume', 'Резюме'),
  write: t('Write to me', 'Menga yozing', 'Написать мне'),
  writeShort: t('Write', 'Yozish', 'Написать'),
  home: t('Home', 'Bosh sahifa', 'Главная'),
  menu: t('Main menu', 'Asosiy menyu', 'Главное меню'),
  language: t('Language', 'Til', 'Язык'),
  theme: t('Light or dark', 'Kunduzgi yoki tungi rejim', 'Светлая или тёмная тема'),
  seeWork: t('See projects', 'Loyihalarni ko‘rish', 'Смотреть проекты'),
  now: t('now', 'hozir', 'сейчас'),
  hour: t('Time of day in Tashkent', 'Toshkentdagi vaqt', 'Время в Ташкенте'),
  pause: t('Stop the movement', 'Animatsiyani to‘xtatish', 'Остановить анимацию'),
  play: t('Start the movement', 'Animatsiyani davom ettirish', 'Включить анимацию'),
  tryDemo: t('Try the demo', 'Demoni sinab ko‘rish', 'Открыть демо'),
  site: t('Its site', 'Saytga o‘tish', 'Открыть сайт'),
  more: t('Read more', 'Batafsil', 'Подробнее'),
  newTab: t('opens in a new tab', 'yangi oynada ochiladi', 'откроется в новой вкладке'),
  alsoWritten: t('Also written', 'Boshqacha yozilishi', 'Другие варианты имени'),
  counted: t(
    'Visits are counted without cookies, on our own server: which page, which button, phone or computer. Never who you are. To count devices, your browser keeps the day of your last visit; it is not sent to us.',
    'Tashriflar cookie’siz, o‘z serverimizda hisoblanadi: qaysi sahifa ochildi, qaysi tugma bosildi, telefondanmi yoki kompyuterdan. Kim ekaningiz yozib olinmaydi. Nechta qurilmadan kirilganini sanash uchun brauzeringizda oxirgi marta kirgan kuningiz saqlanadi, u bizga yuborilmaydi.',
    'Посещения считаются без cookie, на нашем сервере: какую страницу открыли, какую кнопку нажали, с телефона или компьютера. Кто вы, не записывается. Чтобы считать устройства, браузер хранит день вашего последнего визита, нам он не отправляется.',
  ),
  lost: t('This street isn’t on the map', 'Bu ko‘cha xaritada yo‘q', 'Такой улицы на карте нет'),
  lostText: t('The page moved or never existed.', 'Sahifa ko‘chirilgan yoki bunday sahifa bo‘lmagan.', 'Страница переехала, или её никогда не было.'),
}

export const stages = {
  aytpos: t('The seller says it aloud, the receipt fills itself', 'Sotuvchi aytadi, chek avtomatik to‘ldiriladi', 'Продавец диктует, чек заполняется автоматически'),
  xatla: t('Counted on a phone, the manager sees it at once', 'Tovar telefonda sanaladi, natija darrov rahbarda', 'Считают телефоном, результат на компьютере'),
  karvon: t('The route follows real roads, the driver sees it in Telegram', 'Haydovchi o‘z marshrutini Telegramda ko‘radi', 'Водитель видит свой маршрут в Telegram'),
  deskpilot: t('Every delivery note is checked, day and night', 'Kirim hujjatlarini kechayu kunduz tekshiradi', 'Проверяет приходы круглосуточно'),
  me: t('And this window is mine. Probably deploying something', 'Bu mening derazam. Yana nimanidir deploy qilyapman shekilli', 'Это моё окно. Кажется, опять что-то деплою'),
}

export const home = {
  title: t(
    'Iskandar Qodirov: software developer in Tashkent (1C, .NET, Telegram, web)',
    'Iskandar Qodirov: dasturchi, Toshkent (1C, .NET, Telegram botlar, web)',
    'Искандар Кодиров: программист в Ташкенте (1С, .NET, Telegram-боты, веб)',
  ),
  description: t(
    'Iskandar Qodirov (Kodirov), developer at Tamal Soft in Tashkent. Software for shops, warehouses and delivery: 1C, .NET, Telegram, web apps. Projects, CV, contacts.',
    'Iskandar Qodirov, Tamal Soft jamoasidagi dasturchi. Do‘kon, ombor va yetkazib berish uchun dasturlar: 1C, .NET, Telegram botlar, web. Loyihalar, rezyume, aloqa.',
    'Искандар Кодиров, разработчик в команде Tamal Soft, Ташкент. Программы для магазинов, складов и доставки: 1С, .NET, Telegram, веб. Проекты, резюме, контакты.',
  ),
  lead: t(
    'I’m a developer on the Tamal Soft team. We make software for shops, warehouses and delivery.',
    'Tamal Soft jamoasida dasturchiman. Do‘kon, ombor va yetkazib berish xizmatlari uchun dasturlar ishlab chiqamiz.',
    'Я разработчик в команде Tamal Soft. Мы делаем программы для магазинов, складов и доставки.',
  ),
  workTitle: t('Projects I’ve contributed to', 'Ishtirok etgan loyihalarim', 'Проекты, над которыми я работаю'),
  workText: t(
    'All of them are team work, most at Tamal Soft, a software company in Tashkent. Four of them are on the street above.',
    'Hammasi jamoaviy ish, ko‘pchiligi Toshkentdagi Tamal Soft kompaniyasida qilingan. To‘rttasini yuqoridagi ko‘chada ham ko‘rasiz.',
    'Всё это командная работа, большая часть сделана в ташкентской компании Tamal Soft. Четыре проекта есть и на улице выше.',
  ),
  skillsTitle: t('What I can help with', 'Qanday yordam bera olaman', 'С чем могу помочь'),
  aboutTitle: t('How I got here', 'Men haqimda', 'Обо мне'),
  aboutText: t(
    'I work on software that takes over the dull part of the day: counting, checking, typing the same number twice.',
    'Sanash, tekshirish, bitta raqamni ikki joyga yozish kabi qo‘l ishlarini avtomatlashtiraman.',
    'Автоматизирую ручную работу: пересчёт, проверки, ввод одних и тех же цифр в две программы.',
  ),
  contactTitle: t('What should run by itself in your business?', 'Biznesingizda nimani avtomatlashtiramiz?', 'Что автоматизируем в вашем бизнесе?'),
  contactText: t(
    'Two sentences are enough. I’ll answer with how it could be done.',
    'Qisqacha yozib yuboring, qanday qilsa bo‘lishini aytaman.',
    'Напишите в двух словах, отвечу, как это можно сделать.',
  ),
}

export const work = [
  {
    key: 'milliymock', name: 'MilliyMock', shape: 'wide', own: true,
    kind: t('Online mock exams', 'Onlayn mock imtihonlar', 'Пробные экзамены онлайн'),
    text: t(
      'School leavers rehearse the national certificate exam: tests against the clock, essays checked, an explanation for every answer. My part: the question bank, signing in, the Russian version. We also made an importer that reads PDF and Word files, prepares the questions and puts them into the bank.',
      'Milliy sertifikatga tayyorlanayotgan o‘quvchilar uchun: vaqtga ishlanadigan testlar, insho tekshiruvi, har bir javobga izoh. Men savollar banki, avtorizatsiya va ruscha versiya ustida ishladim. Yana importer yozdik: PDF va Word fayllardagi savollarni o‘qib, bankka yuklaydi.',
      'Для тех, кто готовится к национальному сертификату: тесты на время, проверка эссе, пояснение к каждому ответу. Я работал над банком вопросов, авторизацией и русской версией. Ещё мы написали импорт: программа читает вопросы из PDF и Word и загружает их в банк.',
    ),
    stack: ['.NET 8', 'PostgreSQL', 'Vue 3', 'Tailwind CSS'],
    shot: 'milliymock-home', phone: 'milliymock-phone', languages: 'uz-ru',
    alt: t('MilliyMock: the first page with a student’s results', 'MilliyMock: bosh sahifa va o‘quvchi natijalari', 'MilliyMock: главная страница с результатами ученика'),
    phoneAlt: t('MilliyMock on a phone', 'MilliyMock telefonda', 'MilliyMock на телефоне'),
    links: [{ key: 'site', url: 'https://milliymock.uz/' }],
  },
  {
    key: 'karvon', name: 'Karvon', shape: 'wide',
    kind: t('Delivery platform', 'Yetkazib berish platformasi', 'Платформа доставки'),
    text: t(
      'Invoices arrive from 1C, one button plans the day, and every driver gets the trip in Telegram. The office watches the cars on a live map. 364 tests run before each change goes out.',
      'Fakturalar 1C’dan keladi, kunlik reyslar bitta tugma bilan taqsimlanadi, haydovchi o‘z reysini Telegramda ko‘radi. Ofisda mashinalar xaritada jonli ko‘rinib turadi. Har bir yangilanishdan oldin 364 ta test o‘tkaziladi.',
      'Накладные приходят из 1С, рейсы на день распределяются одной кнопкой, водитель видит свой рейс в Telegram. В офисе видно машины на карте в реальном времени. Перед каждым обновлением проходят 364 теста.',
    ),
    stack: ['.NET 10', 'PostgreSQL', 'React 19', 'Telegram Mini App', 'VROOM + OSRM'],
    shot: 'karvon-today', phone: 'karvon-driver', languages: 'all',
    alt: t('Karvon: the day’s trips, orders and a map of Tashkent with routes', 'Karvon: kunlik reyslar, buyurtmalar va marshrutlar chizilgan Toshkent xaritasi', 'Karvon: рейсы дня, заказы и карта Ташкента с маршрутами'),
    phoneAlt: t('The driver’s trip on a phone', 'Haydovchi telefonidagi reys', 'Рейс водителя на телефоне'),
    links: [{ key: 'more', url: { en: 'https://tamalsoft.uz/en/work/karvon/', uz: 'https://tamalsoft.uz/work/karvon/', ru: 'https://tamalsoft.uz/ru/work/karvon/' } }],
  },
  {
    key: 'xatla', name: 'Xatla', shape: 'phone',
    kind: t('A program for the whole warehouse', 'Butun ombor uchun dastur', 'Программа для всего склада'),
    text: t(
      'Receiving, putting away, picking orders, checking, shipping and stock counts in one program. People see on the phone which cell to go to and how much to take, and the manager follows the work on a computer. It doesn’t need 1C, but 1C can connect.',
      'Tovarni qabul qilish, joylashtirish, buyurtma yig‘ish, tekshirish, jo‘natish va inventarizatsiya bitta dasturda. Xodim qaysi yacheykaga borishni va nechta olishni telefonda ko‘radi, rahbar hamma ishni kompyuterda kuzatib turadi. 1C shart emas, kerak bo‘lsa ulanadi.',
      'Приёмка, размещение, сборка заказов, контроль, отгрузка и инвентаризация в одной программе. Сотрудник видит на телефоне, к какой ячейке идти и сколько взять, а руководитель следит за работой с компьютера. 1С не нужна, но подключить её можно.',
    ),
    stack: ['Node.js', 'PostgreSQL', 'React', 'TypeScript'],
    phone: 'xatla-pick', languages: 'all',
    phoneAlt: t('Xatla: a picking job on the phone, cell by cell', 'Xatla: telefonda buyurtma yig‘ish, olinadigan tovarlar va yacheykalari', 'Xatla: сборка заказа на телефоне, товары и их ячейки'),
    links: [{ key: 'tryDemo', url: 'https://demo.xatla.uz/' }, { key: 'site', url: 'https://xatla.uz/' }],
  },
  {
    key: 'aytpos', name: 'Aytpos', shape: 'screen',
    kind: t('Till, stock and debt book', 'Kassa, ombor va nasiya daftari', 'Касса, склад и книга долгов'),
    text: t(
      'The seller says “10 bags of cement, 20 metres of rebar”, and the receipt fills itself. The till keeps selling when the internet is gone.',
      'Sotuvchi «10 qop sement, 20 metr armatura» deydi, chek avtomatik to‘ldiriladi. Internet uzilsa ham savdo to‘xtamaydi.',
      'Продавец говорит «10 мешков цемента, 20 метров арматуры», и чек заполняется автоматически. Без интернета продажи не останавливаются.',
    ),
    stack: ['React', 'PostgreSQL', 'IndexedDB', 'Web Speech'],
    shot: 'aytpos-till', languages: 'uz-ru',
    alt: t('Aytpos: goods on the left, the receipt on the right', 'Aytpos: chapda tovarlar, o‘ngda chek', 'Aytpos: слева товары, справа чек'),
    links: [{ key: 'tryDemo', url: 'https://demo.aytpos.uz/' }, { key: 'site', url: 'https://aytpos.uz/' }],
  },
  {
    key: 'deskpilot', name: 'Deskpilot', shape: 'phone',
    kind: t('Checks delivery notes by itself', 'Kirimlarni avtomatik tekshiradi', 'Автоматически проверяет приходы'),
    text: t(
      'Every five minutes it looks for new goods receipts in 1C, runs seven checks on each and sends the result to Telegram with an Excel file.',
      'Har 5 daqiqada 1C’dagi yangi kirimlarni topadi, 7 ta tekshiruvdan o‘tkazadi va natijani Excel bilan Telegramga yuboradi.',
      'Каждые 5 минут находит в 1С новые приходы, проводит 7 проверок и отправляет результат в Telegram с файлом Excel.',
    ),
    stack: ['Python', '1C COM', 'Telegram Bot API'],
    phone: 'deskpilot-chat', languages: 'one',
    phoneAlt: t('Deskpilot’s report in Telegram, with sample data', 'Deskpilotning Telegramdagi hisoboti, namuna', 'Отчёт Deskpilot в Telegram на примере данных'),
    links: [],
  },
  {
    key: 'savodim', name: 'Savodim', shape: 'screen',
    kind: t('Learning to read Arabic · made to order', 'Arab tili kursi · buyurtma asosida', 'Курс арабского языка · на заказ'),
    text: t(
      'The site of a book that teaches Arabic from zero, with free video lessons beside every letter.',
      'Arab tilini noldan o‘rgatadigan kitob uchun sayt. Har bir harfning bepul videodarsi bor.',
      'Сайт книги, которая учит арабскому с нуля. К каждой букве есть бесплатный видеоурок.',
    ),
    stack: ['React', 'TypeScript', 'PostgreSQL'],
    shot: 'savodim-home', languages: 'all',
    alt: t('Savodim: the first page with the book covers', 'Savodim: bosh sahifa va kitob muqovalari', 'Savodim: главная страница с обложками книг'),
    links: [{ key: 'site', url: 'https://savodim.uz/' }, { key: 'tryDemo', url: 'https://demo.savodim.uz/' }],
  },
]

export const story = [
  { year: '2022', text: t('I start learning to program at Najot Ta’lim in Tashkent. First C, then Python.', 'Najot Ta’limda dasturlashni o‘rgana boshladim: avval C, keyin Python.', 'Начал учиться программированию в Najot Ta’lim: сначала C, потом Python.') },
  { year: '2023', text: t('Half a year of the .NET course there, and the first job: .NET developer at Neetron.', 'O‘sha yerda yarim yil .NET o‘qidim. Birinchi ishim: Neetron, .NET dasturchi.', 'Там же полгода учил .NET. Первая работа: .NET-разработчик в Neetron.') },
  { year: '2024', text: t('Since November, 1C specialist at Pharma Cosmos, a chain of pharmacies: invoices, marking codes, stock differences.', 'Noyabrdan beri Pharma Cosmos dorixonalar tarmog‘ida 1C mutaxassisi bo‘lib ishlayman: fakturalar, markirovka, kirimdagi farqlar.', 'С ноября работаю специалистом по 1С в аптечной сети Pharma Cosmos: фактуры, маркировка, расхождения в приходе.') },
  { year: '2026', text: t('Deskpilot takes over the checks from that work. In teams: MilliyMock, and at Tamal Soft Karvon, Xatla and Aytpos.', 'Shu ishdagi tekshiruvlarni Deskpilot bilan avtomatlashtirdim. Jamoa bilan MilliyMock ustida, Tamal Soft’da Karvon, Xatla va Aytpos ustida ishlayapman.', 'Автоматизировал эти проверки с помощью Deskpilot. С командой делаю MilliyMock, в Tamal Soft — Karvon, Xatla и Aytpos.') },
]

/* ---------- pages for each kind of work ---------- */

export const skills = [
  {
    key: '1c', icon: 'cylinder', project: 'xatla',
    slug: t('1c-developer', '1c-dasturchi', '1c-programmist'),
    short: t('1C', '1C', '1С'),
    card: t('1C that talks to sites, phones and Telegram', '1C’ni sayt, mobil ilova va Telegram bilan ulash', 'Связь 1С с сайтом, мобильным приложением и Telegram'),
    title: t('1C developer in Tashkent: Iskandar Qodirov', '1C dasturchi Toshkentda: Iskandar Qodirov', '1С-программист в Ташкенте: Искандар Кодиров'),
    description: t(
      '1C developer in Tashkent: extensions, reports, HTTP services, exchange with sites, Telegram bots and phone apps, warehouse work on barcode scanners.',
      'Toshkentda 1C dasturchi: kengaytmalar, hisobotlar, HTTP-servislar, sayt, Telegram bot va mobil ilovalar bilan integratsiya, ombor hisobi, shtrix-kod skaneri.',
      '1С-программист в Ташкенте: расширения, отчёты, HTTP-сервисы, обмен с сайтами, Telegram-ботами и приложениями, складской учёт со сканером.',
    ),
    h1: t('1C developer in Tashkent', 'Toshkentda 1C dasturchi', '1С-программист в Ташкенте'),
    lead: t(
      'Your 1C already knows everything about the business. I make it share that with the people who aren’t sitting in front of it.',
      '1C’dagi ma’lumotni saytga, Telegramga yoki telefonga chiqarib beraman. Xodimlar va mijozlar kerakli raqamni 1C’ga kirmasdan ko‘radi.',
      'Вывожу данные из 1С на сайт, в Telegram или в телефон. Сотрудники и клиенты видят нужные цифры, не заходя в 1С.',
    ),
    does: [
      t('Extensions that add what’s missing and leave the standard configuration alone', 'Kengaytmalar: kerakli funksiya qo‘shiladi, standart konfiguratsiyaga tegilmaydi', 'Расширения, которые добавляют нужное и не трогают типовую конфигурацию'),
      t('HTTP services, so a site, a bot or an app can ask 1C and write back to it', 'HTTP-servislar: sayt, bot yoki ilova 1C bilan ma’lumot almashadi', 'HTTP-сервисы: сайт, бот или приложение обмениваются данными с 1С'),
      t('Reports and printed forms people really read', 'Hisobotlar va bosma shakllar', 'Отчёты и печатные формы'),
      t('Warehouse work: cells, series, expiry dates, counting by barcode', 'Ombor: yacheykalar, seriyalar, yaroqlilik muddati, shtrix-kod bilan inventarizatsiya', 'Склад: ячейки, серии, сроки годности, инвентаризация по штрихкоду'),
      t('Automatic checks that write to Telegram when something doesn’t match', 'Avtomatik tekshiruvlar: xato topilsa, Telegramga xabar boradi', 'Автоматические проверки: если что-то не сходится, приходит сообщение в Telegram'),
    ],
    story: t(
      [
        'The first version of Xatla is a good example. A pharmacy warehouse used to be counted on paper and then typed into 1C. Now people scan the shelf and the box with an ordinary phone, and the numbers arrive in 1C through an HTTP service.',
        'The computer with 1C has no address on the internet. It opens an encrypted connection to the server itself, so nobody can knock on it from outside.',
      ],
      [
        'Masalan, Xatlaning birinchi versiyasi. Oldin dorixona omboridagi tovarlar qog‘ozda sanalib, keyin 1C’ga qo‘lda kiritilardi. Hozir xodim oddiy telefon bilan yacheyka va tovarni skanerlaydi, soni HTTP-servis orqali to‘g‘ridan-to‘g‘ri 1C’ga tushadi.',
        '1C turgan kompyuter internetga ochiq emas. Server bilan shifrlangan ulanishni uning o‘zi o‘rnatadi, shuning uchun tashqaridan kirib bo‘lmaydi.',
      ],
      [
        'Например, первая версия Xatla. Раньше аптечный склад считали на бумаге, а потом вручную вбивали в 1С. Сейчас сотрудник сканирует ячейку и товар обычным телефоном, и количество через HTTP-сервис сразу попадает в 1С.',
        'Компьютер с 1С не открыт в интернет. Он сам устанавливает зашифрованное соединение с сервером, поэтому снаружи к нему не подключиться.',
      ],
    ),
    questions: [
      {
        q: t('Will an update of 1C break it?', '1C yangilansa, ishlamay qolmaydimi?', 'Не сломается ли всё при обновлении 1С?'),
        a: t('I work through extensions, so the standard configuration stays as its maker left it and can be updated as usual. After a big update I check the places where the two meet.', 'Men kengaytmalar orqali ishlayman: standart konfiguratsiya o‘zgarmaydi va odatdagidek yangilanadi. Katta yangilanishdan keyin kengaytmani tekshirib beraman.', 'Я работаю через расширения: типовая конфигурация не меняется и обновляется как обычно. После крупного обновления проверяю, что расширение работает.'),
      },
      {
        q: t('Can you work with our own programmer?', 'O‘zimizning 1C dasturchimiz bor, u bilan birga ishlaysizmi?', 'Сможете работать вместе с нашим программистом?'),
        a: t('Yes. They keep the keys to your 1C, I hand over my part with a description of every request and answer.', 'Ha. 1C’ga kirish huquqi dasturchingizda qoladi, men o‘z qismimni API hujjatlari bilan topshiraman.', 'Да. Доступ к 1С остаётся у него, а я передаю свою часть с документацией по API.'),
      },
    ],
  },
  {
    key: 'telegram', icon: 'plane', project: 'deskpilot',
    slug: t('telegram-bot-developer', 'telegram-bot-dasturchi', 'razrabotchik-telegram-botov'),
    short: t('Telegram', 'Telegram', 'Telegram'),
    card: t('Bots and whole apps inside Telegram', 'Telegram botlar va Mini App', 'Telegram-боты и Mini Apps'),
    title: t('Telegram bot developer in Tashkent: Iskandar Qodirov', 'Telegram bot dasturchi Toshkentda: Iskandar Qodirov', 'Разработчик Telegram-ботов в Ташкенте: Искандар Кодиров'),
    description: t(
      'Telegram bots and Mini Apps by a developer in Tashkent: orders, reports, tools for staff and drivers, connected to 1C and your database.',
      'Telegram bot va Mini App ishlab chiqaman: buyurtma qabul qilish, hisobotlar, xodimlar va haydovchilar uchun botlar. 1C va ma’lumotlar bazasiga ulanadi.',
      'Разрабатываю Telegram-боты и Mini Apps в Ташкенте: приём заказов, отчёты, боты для сотрудников и водителей. Подключаю к 1С и базе данных.',
    ),
    h1: t('Telegram bot developer', 'Telegram bot dasturchisi', 'Разработчик Telegram-ботов'),
    lead: t(
      'Everyone here already has Telegram open. So that’s often the best place to put your program.',
      'Telegram deyarli hammaning telefonida bor. Shuning uchun xodim yoki mijozga alohida ilova o‘rnattirish shart emas, dasturni Telegramning ichida qilsa bo‘ladi.',
      'Telegram есть почти у каждого. Сотрудникам и клиентам не нужно ставить отдельное приложение: программу можно сделать прямо в Telegram.',
    ),
    does: [
      t('Bots that take orders and requests and pass them to the right person', 'Buyurtma va murojaatlarni qabul qilib, kerakli xodimga yuboradigan botlar', 'Боты, которые принимают заказы и заявки и отправляют нужному сотруднику'),
      t('Mini Apps: a full program with maps, photos and forms, opened from a chat', 'Mini App: xarita, rasm va formalari bor dastur, Telegramning ichida ochiladi', 'Mini Apps: программа с картами, фото и формами внутри Telegram'),
      t('Reports in the evening and a message at once when something goes wrong', 'Har kuni kechqurun hisobot, muammo chiqsa, darrov xabar', 'Ежедневный отчёт вечером и мгновенное сообщение, если возникла проблема'),
      t('Excel files made by the bot, not by a person', 'Excel hisobotlar: bot o‘zi tayyorlab yuboradi', 'Отчёты в Excel: бот готовит и отправляет их сам'),
      t('Connection to 1C, your site or your database', '1C, sayt yoki ma’lumotlar bazasiga ulash', 'Подключение к 1С, сайту или базе данных'),
    ],
    story: t(
      [
        'Deskpilot reads new delivery notes in 1C every five minutes. It compares amounts, marking codes, barcodes and expiry dates, and the person responsible gets a message with an Excel file. It only reads: nothing in 1C is changed.',
        'In Karvon the driver’s whole working day is a Mini App: the trip, navigation, a photo at the door, the reason when something wasn’t delivered.',
      ],
      [
        'Deskpilot har 5 daqiqada 1C’dagi yangi kirimlarni tekshiradi: miqdori, markirovka kodlari, shtrix-kodi va yaroqlilik muddatini solishtiradi. Natija mas’ul xodimga Excel fayl bilan boradi. Bot faqat o‘qiydi, 1C’da hech narsani o‘zgartirmaydi.',
        'Karvonda haydovchi hamma ishini Mini App orqali qiladi: reysni ko‘radi, navigatsiyani ochadi, tovarni topshirganda rasmga oladi, topshira olmasa, sababini yozadi.',
      ],
      [
        'Deskpilot каждые 5 минут проверяет новые приходы в 1С: сверяет количество, коды маркировки, штрихкоды и сроки годности. Ответственный получает результат с файлом Excel. Бот только читает данные и ничего в 1С не меняет.',
        'В Karvon водитель работает через Mini App: видит рейс, открывает навигатор, фотографирует доставленный товар, а если доставить не удалось, указывает причину.',
      ],
    ),
    questions: [
      {
        q: t('A bot or a Mini App?', 'Bot yaxshimi yoki Mini App?', 'Что лучше: бот или Mini App?'),
        a: t('If a few buttons and messages are enough, a bot. If people need a list, a map or a form with many fields, a Mini App. You can begin with a bot and add the app later.', 'Bir nechta tugma va xabar yetsa, bot qulay. Ro‘yxat, xarita yoki katta forma kerak bo‘lsa, Mini App. Avval bot qilib, keyin Mini App qo‘shsa ham bo‘ladi.', 'Если хватает нескольких кнопок и сообщений, подойдёт бот. Если нужен список, карта или большая форма, лучше Mini App. Можно начать с бота, а Mini App добавить позже.'),
      },
      {
        q: t('Where does the bot live?', 'Bot qayerda turadi?', 'Где работает бот?'),
        a: t('On a server, ours or yours. It starts again by itself after a restart, and I get a message if it goes quiet.', 'Serverda, bizning yoki sizning serveringizda. Server o‘chib yonsa, bot o‘zi ishga tushadi. Ishlamay qolsa, menga xabar keladi.', 'На сервере, нашем или вашем. После перезагрузки бот запускается сам. Если он перестал работать, мне приходит сообщение.'),
      },
    ],
  },
  {
    key: 'dotnet', icon: 'server', project: 'karvon',
    slug: t('dotnet-developer', 'dotnet-dasturchi', 'dotnet-razrabotchik'),
    short: t('.NET', '.NET', '.NET'),
    card: t('Backends that keep going at night', 'API, ma’lumotlar bazasi va serverlar', 'API, базы данных и серверы'),
    title: t('.NET and C# developer in Tashkent: Iskandar Qodirov', '.NET va C# dasturchi Toshkentda: Iskandar Qodirov', '.NET и C# разработчик в Ташкенте: Искандар Кодиров'),
    description: t(
      'Backend developer in Tashkent: APIs on .NET and C#, PostgreSQL, automatic tests, Docker, Linux servers, monitoring and backups.',
      'Toshkentda .NET backend dasturchi: C#, ASP.NET Core, PostgreSQL, avtotestlar, Docker, Linux serverlar, monitoring va backup.',
      'Бэкенд-разработчик в Ташкенте: API на .NET и C#, PostgreSQL, автотесты, Docker, Linux-серверы, мониторинг и резервные копии.',
    ),
    h1: t('.NET backend developer', '.NET backend dasturchi', 'Бэкенд-разработчик на .NET'),
    lead: t(
      'The part nobody sees: where the data lives, who may touch it, and what happens at three in the morning.',
      'Dasturning ko‘zga ko‘rinmaydigan, lekin hamma narsa bog‘liq bo‘lgan qismi: ma’lumotlar bazasi, kirish huquqlari va kechayu kunduz ishlaydigan server.',
      'Часть программы, которую не видно, но от которой всё зависит: база данных, права доступа и сервер, который работает круглосуточно.',
    ),
    does: [
      t('APIs on ASP.NET Core with a clear description for whoever connects to them', 'ASP.NET Core’da API, tushunarli hujjatlari bilan', 'API на ASP.NET Core с понятной документацией'),
      t('PostgreSQL: a schema that survives growth, and queries that stay fast', 'PostgreSQL: ma’lumot ko‘paysa ham tez ishlaydigan baza', 'PostgreSQL: база, которая работает быстро и при большом объёме данных'),
      t('Several companies in one system, each seeing only its own data', 'Bitta tizimda bir nechta kompaniya, har biri faqat o‘z ma’lumotini ko‘radi', 'Несколько компаний в одной системе, каждая видит только свои данные'),
      t('Automatic tests before every change', 'Har bir o‘zgarishdan oldin avtotestlar', 'Автотесты перед каждым изменением'),
      t('Linux servers: Docker, nginx, HTTPS, monitoring, backups', 'Linux serverlar: Docker, nginx, HTTPS, monitoring, backup', 'Linux-серверы: Docker, nginx, HTTPS, мониторинг, бэкапы'),
    ],
    story: t(
      [
        'Karvon’s API runs on .NET 10 and PostgreSQL. It takes invoices from 1C, asks a route planner for the best order of stops on real roads, sends trips to drivers and returns the results to 1C.',
        '364 tests go through the API before a change goes out. Personal data is stored encrypted.',
      ],
      [
        'Karvonning API qismi .NET 10 va PostgreSQL’da ishlaydi. Fakturalarni 1C’dan oladi, real yo‘llar bo‘yicha eng qulay marshrutni hisoblaydi, reyslarni haydovchilarga yuboradi va natijani 1C’ga qaytaradi.',
        'Har bir yangilanishdan oldin API 364 ta testdan o‘tadi. Shaxsiy ma’lumotlar shifrlangan holda saqlanadi.',
      ],
      [
        'API Karvon работает на .NET 10 и PostgreSQL. Он получает накладные из 1С, рассчитывает оптимальный маршрут по реальным дорогам, отправляет рейсы водителям и возвращает результат в 1С.',
        'Перед каждым обновлением API проходит 364 теста. Персональные данные хранятся в зашифрованном виде.',
      ],
    ),
    questions: [
      {
        q: t('Can you take over a system someone else wrote?', 'Boshqa dasturchi yozgan tizimni davom ettira olasizmi?', 'Возьмётесь за систему, которую писал другой разработчик?'),
        a: t('Usually yes. First I read the code and tell you honestly what’s sound and what isn’t. After that you decide.', 'Ko‘pincha ha. Avval kodni o‘qib chiqaman, nimasi yaxshi, nimasini qayta yozish kerakligini ochiq aytaman. Qarorni o‘zingiz qabul qilasiz.', 'Чаще всего да. Сначала читаю код и прямо говорю, что в нём хорошо, а что нужно переписать. Решение остаётся за вами.'),
      },
      {
        q: t('Do you also set up the server?', 'Serverni ham sozlab berasizmi?', 'Сервер тоже настроите?'),
        a: t('Yes: the server, the domain, HTTPS, monitoring with alerts in Telegram, and backups.', 'Ha: server, domen, HTTPS, backup va monitoring. Muammo chiqsa, Telegramga xabar keladi.', 'Да: сервер, домен, HTTPS, бэкапы и мониторинг с оповещениями в Telegram.'),
      },
    ],
  },
  {
    key: 'web', icon: 'window', project: 'aytpos',
    slug: t('web-developer', 'veb-dasturchi', 'veb-razrabotchik'),
    short: t('Web', 'Web', 'Web'),
    card: t('Sites, panels and apps in the browser', 'Saytlar, admin panellar va web ilovalar', 'Сайты, админ-панели и веб-приложения'),
    title: t('Web and React developer in Tashkent: Iskandar Qodirov', 'Web va React dasturchi Toshkentda: Iskandar Qodirov', 'Веб- и React-разработчик в Ташкенте: Искандар Кодиров'),
    description: t(
      'Web developer in Tashkent: company sites in three languages, admin panels, React and TypeScript apps that also work on a phone and without internet.',
      'Toshkentda web dasturchi: uch tildagi kompaniya saytlari, admin panellar, telefonda va internetsiz ham ishlaydigan React va TypeScript ilovalar.',
      'Веб-разработчик в Ташкенте: сайты компаний на трёх языках, админ-панели, приложения на React и TypeScript, которые работают с телефона и без интернета.',
    ),
    h1: t('Web developer in Tashkent', 'Toshkentda web dasturchi', 'Веб-разработчик в Ташкенте'),
    lead: t(
      'Sites that open at once, and programs that live in the browser so nobody has to install anything.',
      'Tez ochiladigan saytlar va brauzerda ishlaydigan dasturlar. Kompyuterga hech narsa o‘rnatish shart emas.',
      'Быстрые сайты и программы, которые работают в браузере. Устанавливать ничего не нужно.',
    ),
    does: [
      t('Company sites in Uzbek, Russian and English that Google can read', 'Kompaniya saytlari: o‘zbek, rus va ingliz tillarida, Google qidiruviga moslangan', 'Сайты компаний на узбекском, русском и английском, с оптимизацией под Google'),
      t('Panels for owners and managers: sales, stock, orders, reports', 'Rahbar va menejerlar uchun panellar: savdo, ombor, buyurtmalar, hisobotlar', 'Панели для руководителей и менеджеров: продажи, склад, заказы, отчёты'),
      t('Apps on React and TypeScript that use the camera, barcodes and maps', 'Kamera, shtrix-kod va xarita bilan ishlaydigan React ilovalar', 'Приложения на React и TypeScript с камерой, штрихкодами и картами'),
      t('Work without internet, with everything sent later', 'Internetsiz ishlash: ma’lumot internet paydo bo‘lganda yuboriladi', 'Работа без интернета: данные отправляются, когда связь появится'),
      t('Light and dark, phone and computer, checked on both', 'Kunduzgi va tungi rejim, telefonda ham, kompyuterda ham tekshirilgan', 'Светлая и тёмная тема, проверка на телефоне и компьютере'),
    ],
    story: t(
      [
        'Aytpos is a cash register in the browser. The seller speaks, types or scans, and the receipt fills itself. When the internet goes, the till keeps the sales on the computer and sends them later.',
        'The street on this site’s first page is drawn by code in the browser too. The sky there follows the real sun over Tashkent.',
      ],
      [
        'Aytpos brauzerda ishlaydigan kassa dasturi. Sotuvchi tovarni ovoz bilan aytadi, yozadi yoki skanerlaydi, chek avtomatik to‘ldiriladi. Internet uzilsa, savdolar kompyuterda saqlanadi va keyin serverga yuboriladi.',
        'Shu saytning bosh sahifasidagi ko‘cha ham rasm emas, kod bilan chizilgan. Osmoni Toshkentdagi vaqtga qarab o‘zgaradi.',
      ],
      [
        'Aytpos — кассовая программа в браузере. Продавец называет товар голосом, набирает или сканирует, чек заполняется автоматически. Если пропал интернет, продажи сохраняются на компьютере и позже уходят на сервер.',
        'Улица на главной странице этого сайта — тоже не картинка, она нарисована кодом. Небо меняется по ташкентскому времени.',
      ],
    ),
    questions: [
      {
        q: t('Will my site be found on Google?', 'Saytim Google’da chiqadimi?', 'Мой сайт найдут в Google?'),
        a: t('I build it so Google can read it: fast pages, clear titles, a version for each language. Which place it gets depends on the competition, and nobody can honestly promise the first one.', 'Saytni Google uchun to‘g‘ri tayyorlayman: tez ochiladigan sahifalar, aniq sarlavhalar, har bir til uchun alohida versiya. Nechanchi o‘rinda chiqishi raqobatga bog‘liq, birinchi o‘ringa hech kim kafolat bera olmaydi.', 'Я готовлю сайт под Google: быстрые страницы, понятные заголовки, отдельная версия для каждого языка. Место в выдаче зависит от конкуренции, гарантировать первое не может никто.'),
      },
      {
        q: t('Can I change the texts myself later?', 'Keyin matnlarni o‘zim o‘zgartira olamanmi?', 'Смогу ли я потом сам менять тексты?'),
        a: t('If you need that, I add a small panel for it. For a site that changes once a year it’s simpler to send me a message.', 'Ha, kerak bo‘lsa, kichik admin panel qilib beraman. Sayt yilda bir-ikki marta o‘zgarsa, menga yozib yuborganingiz osonroq.', 'Да, если нужно, сделаю небольшую админ-панель. Если сайт меняется раз-два в год, проще написать мне.'),
      },
    ],
  },
]

export const skillPage = {
  does: t('What I do', 'Nimalar qilaman', 'Что делаю'),
  story: t('From our projects', 'Loyihalarimizdan misol', 'Пример из наших проектов'),
  questions: t('People ask', 'Ko‘p so‘raladigan savollar', 'Частые вопросы'),
  other: t('I also do', 'Boshqa xizmatlar', 'Другие услуги'),
}

/* ---------- CV ---------- */

// The order recruiters read in: role, company, dates, then results that can be checked. Every number is counted, none is rounded up.
export const cv = {
  title: t('CV of Iskandar Qodirov, software developer in Tashkent', 'Iskandar Qodirov rezyumesi: dasturchi, Toshkent', 'Искандар Кодиров, резюме: разработчик, Ташкент'),
  description: t(
    'CV of Iskandar Qodirov: .NET, C#, 1C, PostgreSQL, React, TypeScript, Python, Telegram bots, Linux servers. Experience, skills, PDF.',
    'Iskandar Qodirov rezyumesi: .NET, C#, 1C, PostgreSQL, React, TypeScript, Python, Telegram botlar, Linux serverlar. Ish tajribasi, ko‘nikmalar, PDF.',
    'Резюме Искандара Кодирова: .NET, C#, 1С, PostgreSQL, React, TypeScript, Python, Telegram-боты, Linux-серверы. Опыт, навыки, PDF.',
  ),
  download: t('Download PDF', 'PDF yuklab olish', 'Скачать PDF'),
  role: t('Software developer: .NET, 1C, web', 'Dasturchi: .NET, 1C, web', 'Разработчик: .NET, 1С, web'),
  place: t('Tashkent, Uzbekistan', 'Toshkent, O‘zbekiston', 'Ташкент, Узбекистан'),
  contacts: t('Contacts', 'Aloqa', 'Контакты'),
  summary: t(
    'Two years inside the 1C of a pharmacy chain. I also work on the software that takes this kind of work off people’s hands: the API, the screens, the exchange with 1C, the server.',
    'Ikki yildan beri dorixonalar tarmog‘ida 1C bilan ishlayman. Jamoada ombor, savdo va logistika uchun dasturlar ham ishlab chiqaman: backend, frontend, 1C integratsiyasi.',
    'Два года работаю с 1С в аптечной сети. В команде разрабатываю программы для склада, торговли и доставки: backend, frontend, интеграция с 1С.',
  ),
  experience: t('Experience', 'Ish tajribasi', 'Опыт работы'),
  now: t('now', 'hozir', 'настоящее время'),
  jobs: [
    {
      from: '2026', to: 'now', role: t('Software developer', 'Dasturchi', 'Разработчик'), company: 'MilliyMock',
      about: t('Online mock exams for the national certificate', 'Milliy sertifikat uchun onlayn mock testlar', 'Онлайн-пробники национального сертификата'), link: 'https://milliymock.uz/',
      did: [
        [null, t(
          'Built an importer that turns PDF and Word test papers into ready questions: 2,913 from 33 papers so far.',
          'PDF va Word’dagi testlarni savollar bankiga yuklaydigan importer yozdim: 33 ta fayldan 2 913 ta savol.',
          'Написал импорт тестов из PDF и Word в банк вопросов: 2 913 вопросов из 33 файлов.',
        )],
        [null, t(
          'Built the question bank they go into: the database, the API and the pages where students practise by topic.',
          'Savollar bankini ishlab chiqdim: ma’lumotlar bazasi, API va mavzular bo‘yicha test ishlash sahifalari.',
          'Разработал банк вопросов: база данных, API и страницы для тренировки по темам.',
        )],
        [null, t(
          'Added sign-in that renews itself and a second language: the whole site works in Uzbek and Russian.',
          'Avtorizatsiyaga refresh token qo‘shdim, saytni o‘zbek va rus tillariga o‘tkazdim.',
          'Добавил refresh-токены в авторизацию, перевёл сайт на два языка: узбекский и русский.',
        )],
      ],
      stack: '.NET 8, PostgreSQL, Vue 3, Tailwind CSS',
    },
    {
      from: '2026', to: 'now', role: t('Software developer', 'Dasturchi', 'Разработчик'), company: 'Tamal Soft',
      about: t('Software company, Tashkent. In the team I contribute to:', 'IT kompaniya, Toshkent. Jamoada shu loyihalarda ishlayman:', 'IT-компания, Ташкент. Работаю в команде над проектами:'), link: 'https://tamalsoft.uz/',
      did: [
        ['Karvon', t(
          'Delivery. Takes invoices from 1C, plans the day’s trips with one press and gives every driver theirs in Telegram. 364 automated tests.',
          'Yetkazib berish tizimi. Fakturalar 1C’dan olinadi, kunlik reyslar bitta tugma bilan taqsimlanadi, haydovchi reysini Telegramda ko‘radi. 364 ta avtotest.',
          'Система доставки. Накладные приходят из 1С, рейсы на день распределяются одной кнопкой, водитель видит свой рейс в Telegram. 364 автотеста.',
        ), '.NET 10, React 19'],
        ['Xatla', t(
          'A program for the whole warehouse: receiving, picking, shipping and stock counts with a phone. Its first version, for counting, is in use at a pharmacy warehouse.',
          'Butun ombor uchun dastur: qabul qilish, buyurtma yig‘ish, jo‘natish va inventarizatsiya telefonda bajariladi. Inventarizatsiya uchun qilingan birinchi versiyasi dorixona omborida ishlatilyapti.',
          'Программа для всего склада: приёмка, сборка заказов, отгрузка и инвентаризация с телефона. Первая версия, только для инвентаризации, работает на аптечном складе.',
        ), 'Node.js, React', 'https://demo.xatla.uz/'],
        ['Aytpos', t(
          'A till for building shops. The seller says the order aloud and the receipt fills itself; it keeps selling without internet. 547 automated tests.',
          'Qurilish mollari do‘konlari uchun kassa dasturi. Buyurtmani ovoz bilan kiritsa bo‘ladi, internet yo‘q paytda ham ishlaydi. 547 ta avtotest.',
          'Касса для строительных магазинов. Заказ можно продиктовать голосом, продажи идут и без интернета. 547 автотестов.',
        ), 'React, PostgreSQL', 'https://demo.aytpos.uz/'],
        ['Savodim', t(
          'The site of a course that teaches Arabic from zero, with 77 free video lessons.',
          'Arab tilini noldan o‘rgatadigan kurs sayti, 77 ta bepul videodars.',
          'Сайт курса арабского языка с нуля, 77 бесплатных видеоуроков.',
        ), 'React, TypeScript', 'https://savodim.uz/'],
        [t('Servers', 'Serverlar', 'Серверы'), t(
          'Every update is tried on a copy of the data first and can be taken back. Backups, and an alert in Telegram when something stops.',
          'Yangilanishlar avval nusxada sinaladi, kerak bo‘lsa, orqaga qaytariladi. Backup va Telegram orqali ogohlantirish sozlangan.',
          'Обновления сначала проверяются на копии, при необходимости откатываются. Настроены бэкапы и оповещения в Telegram.',
        ), 'Linux, nginx, Docker'],
      ],
    },
    {
      from: '2024', to: 'now', role: t('1C specialist', '1C mutaxassisi', 'Специалист по 1С'), company: 'Pharma Cosmos',
      about: t('Chain of pharmacies, Tashkent', 'Dorixonalar tarmog‘i, Toshkent', 'Сеть аптек, Ташкент'),
      did: [
        [null, t(
          'Handle invoices, Asl Belgisi marking and IKPU codes in 1C; trace differences between invoice and shelf.',
          '1C’da faktura, Asl Belgisi markirovkasi va MXIK (IKPU) bilan ishlayman, farqlarni aniqlayman.',
          'Работаю в 1С с фактурами, маркировкой Asl Belgisi и ИКПУ, разбираю расхождения в приходе.',
        )],
        ['Deskpilot', t(
          'Turned those checks into a program: it finds every new goods receipt within five minutes, runs seven checks and reports to Telegram with an Excel file.',
          'Shu tekshiruvlarni avtomatlashtirdim: dastur yangi kirimni 5 daqiqada topadi, 7 ta tekshiruvdan o‘tkazadi va Telegramga Excel hisobot yuboradi.',
          'Автоматизировал эти проверки: программа находит новый приход за 5 минут, проводит 7 проверок и отправляет в Telegram отчёт в Excel.',
        ), 'Python, 1C COM'],
      ],
    },
    {
      from: '2023', to: '2024', role: t('.NET developer', '.NET dasturchi', '.NET-разработчик'), company: 'Neetron',
      did: [[null, t(
        'Delivered client projects in C#: web APIs with ASP.NET Core and desktop programs with WPF.',
        'Buyurtmachilar uchun C# loyihalar qildim: ASP.NET Core’da web API, WPF’da desktop dasturlar.',
        'Делал проекты на C# для заказчиков: web API на ASP.NET Core, десктопные программы на WPF.',
      )]],
    },
  ],
  skills: t('Skills', 'Ko‘nikmalar', 'Навыки'),
  groups: [
    [t('Backend', 'Backend', 'Backend'), 'C#, .NET, ASP.NET Core, EF Core, Python, PostgreSQL, SQL Server, MySQL'],
    [t('1C', '1C', '1С'), t('1C:Enterprise (ERP): extensions, HTTP services, reports, exchange in JSON and XML', 'Kengaytmalar, HTTP-servislar, hisobotlar, JSON va XML orqali integratsiya', 'Расширения, HTTP-сервисы, отчёты, интеграция через JSON и XML')],
    [t('Web', 'Web', 'Web'), t('TypeScript, React, Vue, Vite, Tailwind CSS, PWA, Telegram bots and Mini Apps', 'TypeScript, React, Vue, Vite, Tailwind CSS, PWA, Telegram botlar va Mini App', 'TypeScript, React, Vue, Vite, Tailwind CSS, PWA, Telegram-боты и Mini Apps')],
    [t('Servers', 'Serverlar', 'Серверы'), 'Linux, Docker, nginx, GitHub Actions'],
  ],
  studies: t('Education', 'Ta’lim', 'Образование'),
  courses: [
    { from: '2023', role: t('.NET backend', '.NET backend kursi', 'Курс .NET backend'), company: 'Najot Ta’lim' },
    { from: '2022', to: '2023', role: t('Programming foundation (C,\u00a0Python)', 'Dasturlash asoslari (C,\u00a0Python)', 'Основы программирования (C,\u00a0Python)'), company: 'Najot Ta’lim' },
  ],
  languages: t('Languages', 'Tillar', 'Языки'),
  speaks: t('Uzbek. English, comfortable at work. Russian, reads and understands well, speaks simply.', 'O‘zbek tili: ona tilim. Ingliz tili: ishda erkin foydalanaman. Rus tili: yaxshi o‘qiyman va tushunaman, so‘zlashuvim o‘rtacha.', 'Узбекский: родной. Английский: свободно использую в работе. Русский: хорошо читаю и понимаю, разговорный средний.'),
}
