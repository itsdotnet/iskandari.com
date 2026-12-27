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
  skip: t('Skip to the text', 'Matnga o‘tish', 'К тексту'),
  work: t('Work', 'Ishlar', 'Работы'),
  skills: t('What I do', 'Nima qilaman', 'Чем занимаюсь'),
  about: t('About', 'Men haqimda', 'Обо мне'),
  cv: t('CV', 'Rezyume', 'Резюме'),
  write: t('Write to me', 'Menga yozing', 'Написать мне'),
  writeShort: t('Write', 'Yozish', 'Написать'),
  home: t('Home', 'Bosh sahifa', 'Главная'),
  menu: t('Main menu', 'Asosiy menyu', 'Главное меню'),
  language: t('Language', 'Til', 'Язык'),
  theme: t('Light or dark', 'Yorug‘ yoki qorong‘i', 'Светлая или тёмная тема'),
  seeWork: t('See projects', 'Loyihalar', 'Проекты'),
  now: t('now', 'hozir', 'сейчас'),
  hour: t('Time of day in Tashkent', 'Toshkentdagi vaqt', 'Время в Ташкенте'),
  pause: t('Stop the movement', 'Harakatni to‘xtatish', 'Остановить движение'),
  play: t('Start the movement', 'Harakatni boshlash', 'Запустить движение'),
  tryDemo: t('Try the demo', 'Demoni sinab ko‘rish', 'Открыть демо'),
  site: t('Its site', 'Sayti', 'Сайт'),
  more: t('Read more', 'Batafsil', 'Подробнее'),
  newTab: t('opens in a new tab', 'yangi oynada ochiladi', 'откроется в новой вкладке'),
  alsoWritten: t('Also written', 'Boshqacha yozilishi', 'Пишется и так'),
  counted: t(
    'Visits are counted without cookies, on our own server: which page, which button, phone or computer. Never who you are.',
    'Tashriflar cookie’siz, o‘z serverimizda sanaladi: qaysi sahifa, qaysi tugma, telefon yoki kompyuter. Kimligingiz emas.',
    'Посещения считаются без cookie, на нашем сервере: какая страница, какая кнопка, телефон или компьютер. Но не кто вы.',
  ),
  lost: t('This street isn’t on the map', 'Bunday ko‘cha xaritada yo‘q', 'Такой улицы на карте нет'),
  lostText: t('The page moved or never existed.', 'Sahifa ko‘chgan yoki umuman bo‘lmagan.', 'Страница переехала или её никогда не было.'),
}

export const stages = {
  aytpos: t('The seller says it aloud, the receipt fills itself', 'Sotuvchi aytadi, chek o‘zi to‘ladi', 'Продавец говорит вслух, чек заполняется сам'),
  xatla: t('Shelves are counted on a phone, 1C gets the numbers', 'Javonlar telefonda sanaladi, sonlar 1C’ga boradi', 'Полки считают телефоном, числа уходят в 1С'),
  karvon: t('The route follows real roads, the driver sees it in Telegram', 'Marshrut haqiqiy yo‘llardan, haydovchi uni Telegram’da ko‘radi', 'Маршрут по реальным дорогам приходит водителю в Telegram'),
  deskpilot: t('Every delivery note is checked, day and night', 'Har bir kirim hujjati kechayu kunduz tekshiriladi', 'Каждый приход проверяется днём и ночью'),
  me: t('And this window is mine. Probably deploying something', 'Bu esa mening derazam. Yana nimanidir ishga tushiryapman', 'А это моё окно. Наверное, опять что-то деплою'),
}

export const home = {
  title: t(
    'Iskandar Qodirov: software developer in Tashkent (1C, .NET, Telegram, web)',
    'Iskandar Qodirov: Toshkentdagi dasturchi (1C, .NET, Telegram botlar, veb)',
    'Искандар Кодиров: программист в Ташкенте (1С, .NET, Telegram-боты, веб)',
  ),
  description: t(
    'Iskandar Qodirov (Kodirov), developer at Tamal Soft in Tashkent. Software for shops, warehouses and delivery: 1C, .NET, Telegram, web apps. Projects, CV, contacts.',
    'Iskandar Qodirov, Toshkentdagi Tamal Soft jamoasi dasturchisi. Do‘kon, ombor va yetkazib berish uchun dasturlar: 1C, .NET, Telegram, veb. Loyihalar, rezyume, aloqa.',
    'Искандар Кодиров, разработчик в команде Tamal Soft, Ташкент. Программы для магазинов, складов и доставки: 1С, .NET, Telegram, веб. Проекты, резюме, контакты.',
  ),
  lead: t(
    'I’m a developer on the Tamal Soft team. We make software for shops, warehouses and delivery.',
    'Tamal Soft jamoasida dasturchiman. Do‘kon, ombor va yetkazib berish uchun dasturlar qilamiz.',
    'Я разработчик в команде Tamal Soft. Мы делаем программы для магазинов, складов и доставки.',
  ),
  workTitle: t('Projects I’ve contributed to', 'Men hissa qo‘shgan loyihalar', 'Проекты, в которых я участвую'),
  workText: t(
    'All of them are team work, most at Tamal Soft, a software company in Tashkent. Four of them are on the street above.',
    'Hammasi jamoa ishi, ko‘pi Toshkentdagi Tamal Soft kompaniyasida qilingan. To‘rttasi yuqoridagi ko‘chada turibdi.',
    'Всё это командная работа, большая часть — в Tamal Soft, компании-разработчике из Ташкента. Четыре проекта стоят на улице выше.',
  ),
  skillsTitle: t('What I can help with', 'Nimada yordam bera olaman', 'С чем могу помочь'),
  aboutTitle: t('How I got here', 'Shu yergacha bo‘lgan yo‘l', 'Как я к этому пришёл'),
  aboutText: t(
    'I work on software that takes over the dull part of the day: counting, checking, typing the same number twice.',
    'Kunning zerikarli qismini o‘ziga oladigan dasturlar ustida ishlayman: sanash, tekshirish, bitta sonni ikki marta yozish.',
    'Работаю над программами, которые забирают скучную часть дня: считать, проверять, вбивать одно число дважды.',
  ),
  contactTitle: t('What should run by itself in your business?', 'Biznesingizda nima o‘zi ishlab turishi kerak?', 'Что в вашем деле должно работать само?'),
  contactText: t(
    'Two sentences are enough. I’ll answer with how it could be done.',
    'Ikki og‘iz yozsangiz yetadi. Uni qanday qilish mumkinligini javobida aytaman.',
    'Хватит двух предложений. В ответ расскажу, как это можно сделать.',
  ),
}

export const work = [
  {
    key: 'milliymock', name: 'MilliyMock', shape: 'wide', own: true,
    kind: t('Online mock exams', 'Onlayn sinov imtihonlari', 'Пробные экзамены онлайн'),
    text: t(
      'School leavers rehearse the national certificate exam: tests against the clock, essays checked, an explanation for every answer. My part: the question bank, signing in, the Russian version. We also made an importer that reads PDF and Word files, prepares the questions and puts them into the bank.',
      'Abituriyentlar milliy sertifikat imtihonini oldindan sinab ko‘radi: vaqtli testlar, insho tekshiruvi, har bir javobga izoh. Mening hissam: savollar banki, tizimga kirish, ruscha versiya. Yana importer qildik: PDF va Word fayllarni o‘qiydi, savollarni tayyorlaydi va bankka kiritadi.',
      'Абитуриенты репетируют экзамен на национальный сертификат: тесты на время, проверка эссе, разбор каждого ответа. Моя часть — банк вопросов, вход в систему, русская версия. Ещё мы сделали импортёр: он читает файлы PDF и Word, готовит вопросы и заносит их в банк.',
    ),
    stack: ['.NET 8', 'PostgreSQL', 'Vue 3', 'Tailwind CSS'],
    shot: 'milliymock-home', phone: 'milliymock-phone', languages: 'uz-ru',
    alt: t('MilliyMock: the first page with a student’s results', 'MilliyMock: o‘quvchi natijalari ko‘rsatilgan bosh sahifa', 'MilliyMock: главная страница с результатами ученика'),
    phoneAlt: t('MilliyMock on a phone', 'MilliyMock telefonda', 'MilliyMock на телефоне'),
    links: [{ key: 'site', url: 'https://milliymock.uz/' }],
  },
  {
    key: 'karvon', name: 'Karvon', shape: 'wide',
    kind: t('Delivery platform', 'Yetkazib berish platformasi', 'Платформа доставки'),
    text: t(
      'Invoices arrive from 1C, one button plans the day, and every driver gets the trip in Telegram. The office watches the cars on a live map. 364 tests run before each change goes out.',
      'Fakturalar 1C’dan keladi, bitta tugma butun kunni rejalaydi, har bir haydovchi reysini Telegram’da oladi. Ofis mashinalarni jonli xaritada ko‘radi. Har bir o‘zgarishdan oldin 364 ta test o‘tadi.',
      'Фактуры приходят из 1С, одна кнопка планирует день, каждый водитель получает рейс в Telegram. Офис видит машины на живой карте. Перед каждым изменением проходят 364 теста.',
    ),
    stack: ['.NET 10', 'PostgreSQL', 'React 19', 'Telegram Mini App', 'VROOM + OSRM'],
    shot: 'karvon-today', phone: 'karvon-driver', languages: 'all',
    alt: t('Karvon: the day’s trips, orders and a map of Tashkent with routes', 'Karvon: kunlik reyslar, buyurtmalar va marshrutli Toshkent xaritasi', 'Karvon: рейсы дня, заказы и карта Ташкента с маршрутами'),
    phoneAlt: t('The driver’s trip on a phone', 'Haydovchining telefondagi reysi', 'Рейс водителя на телефоне'),
    links: [{ key: 'more', url: { en: 'https://tamalsoft.uz/en/work/karvon/', uz: 'https://tamalsoft.uz/work/karvon/', ru: 'https://tamalsoft.uz/ru/work/karvon/' } }],
  },
  {
    key: 'xatla', name: 'Xatla', shape: 'phone',
    kind: t('Stock counting on a phone', 'Telefonda inventarizatsiya', 'Инвентаризация с телефона'),
    text: t(
      'Scan the shelf, scan the box, type the number. 1C gets the result, and there is nothing to install.',
      'Katakchani skanerlaysiz, qutini skanerlaysiz, sonini yozasiz. Natija 1C’ga boradi, hech narsa o‘rnatilmaydi.',
      'Сканируете ячейку, сканируете коробку, вводите число. Результат уходит в 1С, устанавливать ничего не нужно.',
    ),
    stack: ['React', 'TypeScript', 'ZXing', '1C HTTP'],
    phone: 'xatla-cells', languages: 'all',
    phoneAlt: t('Xatla: medicines in a cell and their counted number', 'Xatla: katakchadagi dorilar va sanalgan soni', 'Xatla: лекарства в ячейке и посчитанное количество'),
    links: [{ key: 'tryDemo', url: 'https://demo.xatla.uz/' }, { key: 'site', url: 'https://xatla.uz/' }],
  },
  {
    key: 'aytpos', name: 'Aytpos', shape: 'screen',
    kind: t('Till, stock and debt book', 'Kassa, ombor va nasiya daftari', 'Касса, склад и книга долгов'),
    text: t(
      'The seller says “10 bags of cement, 20 metres of rebar”, and the receipt fills itself. The till keeps selling when the internet is gone.',
      'Sotuvchi «10 qop sement, 20 metr armatura» deydi, chek o‘zi to‘ladi. Internet uzilsa ham kassa sotaveradi.',
      'Продавец говорит «10 мешков цемента, 20 метров арматуры», и чек заполняется сам. Касса продаёт и без интернета.',
    ),
    stack: ['React', 'PostgreSQL', 'IndexedDB', 'Web Speech'],
    shot: 'aytpos-till', languages: 'uz-ru',
    alt: t('Aytpos: goods on the left, the receipt on the right', 'Aytpos: chapda tovarlar, o‘ngda chek', 'Aytpos: слева товары, справа чек'),
    links: [{ key: 'tryDemo', url: 'https://demo.aytpos.uz/' }, { key: 'site', url: 'https://aytpos.uz/' }],
  },
  {
    key: 'deskpilot', name: 'Deskpilot', shape: 'phone',
    kind: t('Checks delivery notes by itself', 'Kirimlarni o‘zi tekshiradi', 'Сам проверяет приходы'),
    text: t(
      'Every five minutes it looks for new goods receipts in 1C, runs seven checks on each and sends the result to Telegram with an Excel file.',
      'Har besh daqiqada 1C’dagi yangi kirimlarni topadi, har birini yetti xil tekshiradi va natijani Excel bilan Telegram’ga yuboradi.',
      'Каждые пять минут находит в 1С новые приходы, делает по каждому семь проверок и отправляет итог в Telegram с файлом Excel.',
    ),
    stack: ['Python', '1C COM', 'Telegram Bot API'],
    phone: 'deskpilot-chat', languages: 'one',
    phoneAlt: t('Deskpilot’s report in Telegram, with sample data', 'Deskpilot’ning Telegram’dagi hisoboti, namuna ma’lumotlar bilan', 'Отчёт Deskpilot в Telegram на примере данных'),
    links: [],
  },
  {
    key: 'savodim', name: 'Savodim', shape: 'screen',
    kind: t('Learning to read Arabic · made to order', 'Arab yozuvini o‘rganish · buyurtma', 'Учим арабское письмо · на заказ'),
    text: t(
      'The site of a book that teaches Arabic from zero, with free video lessons beside every letter.',
      'Arab tilini noldan o‘rgatadigan kitobning sayti, har bir harf yonida bepul videodarslar bilan.',
      'Сайт книги, которая учит арабскому с нуля, с бесплатными видеоуроками у каждой буквы.',
    ),
    stack: ['React', 'TypeScript', 'PostgreSQL'],
    shot: 'savodim-home', languages: 'all',
    alt: t('Savodim: the first page with the book covers', 'Savodim: kitob muqovalari turgan bosh sahifa', 'Savodim: главная страница с обложками книг'),
    links: [{ key: 'site', url: 'https://savodim.uz/' }, { key: 'tryDemo', url: 'https://demo.savodim.uz/' }],
  },
]

export const story = [
  { year: '2022', text: t('I start learning to program at Najot Ta’lim in Tashkent. First C, then Python.', 'Toshkentdagi Najot Ta’limda dasturlashni o‘rganishni boshladim. Avval C, keyin Python.', 'Начинаю учиться программированию в Najot Ta’lim, Ташкент. Сначала C, потом Python.') },
  { year: '2023', text: t('Half a year of the .NET course there, and the first job: .NET developer at Neetron.', 'O‘sha yerda yarim yillik .NET kursi va birinchi ish: Neetron’da .NET dasturchi.', 'Там же полгода курса .NET и первая работа: .NET-разработчик в Neetron.') },
  { year: '2024', text: t('Since November, 1C specialist at Pharma Cosmos, a chain of pharmacies: invoices, marking codes, stock differences.', 'Noyabrdan beri Pharma Cosmos dorixonalar tarmog‘ida 1C mutaxassisiman: fakturalar, markirovka kodlari, tovar farqlari.', 'С ноября — специалист по 1С в аптечной сети Pharma Cosmos: фактуры, коды маркировки, расхождения по товару.') },
  { year: '2026', text: t('Deskpilot takes over the checks from that work. In teams: MilliyMock, and at Tamal Soft Karvon, Xatla and Aytpos.', 'Deskpilot shu ishdagi tekshiruvlarni o‘z zimmasiga oldi. Jamoalarda: MilliyMock, Tamal Soft’da esa Karvon, Xatla va Aytpos.', 'Deskpilot берёт на себя проверки из этой работы. В командах: MilliyMock, а в Tamal Soft — Karvon, Xatla и Aytpos.') },
]

/* ---------- pages for each kind of work ---------- */

export const skills = [
  {
    key: '1c', icon: 'cylinder', project: 'xatla',
    slug: t('1c-developer', '1c-dasturchi', '1c-programmist'),
    short: t('1C', '1C', '1С'),
    card: t('1C that talks to sites, phones and Telegram', 'Sayt, telefon va Telegram bilan gaplashadigan 1C', '1С, которая общается с сайтами, телефонами и Telegram'),
    title: t('1C developer in Tashkent: Iskandar Qodirov', '1C dasturchi Toshkentda: Iskandar Qodirov', '1С-программист в Ташкенте: Искандар Кодиров'),
    description: t(
      '1C developer in Tashkent: extensions, reports, HTTP services, exchange with sites, Telegram bots and phone apps, warehouse work on barcode scanners.',
      'Toshkentdagi 1C dasturchi: kengaytmalar, hisobotlar, HTTP-servislar, sayt, Telegram bot va telefon ilovalari bilan almashinuv, ombor ishi.',
      '1С-программист в Ташкенте: расширения, отчёты, HTTP-сервисы, обмен с сайтами, Telegram-ботами и приложениями, складской учёт со сканером.',
    ),
    h1: t('1C developer in Tashkent', '1C dasturchi, Toshkent', '1С-программист в Ташкенте'),
    lead: t(
      'Your 1C already knows everything about the business. I make it share that with the people who aren’t sitting in front of it.',
      '1C’ingiz biznes haqida hammasini biladi. Men uni kompyuter oldida o‘tirmaganlarga ham yetkazaman.',
      'Ваша 1С уже знает о бизнесе всё. Я делаю так, чтобы это видели и те, кто за ней не сидит.',
    ),
    does: [
      t('Extensions that add what’s missing and leave the standard configuration alone', 'Kengaytmalar: yetishmaganini qo‘shadi, asosiy konfiguratsiyaga tegmaydi', 'Расширения, которые добавляют нужное и не трогают типовую конфигурацию'),
      t('HTTP services, so a site, a bot or an app can ask 1C and write back to it', 'HTTP-servislar: sayt, bot yoki ilova 1C’dan so‘raydi va unga yozadi', 'HTTP-сервисы: сайт, бот или приложение спрашивает 1С и пишет в неё'),
      t('Reports and printed forms people really read', 'Odamlar haqiqatan o‘qiydigan hisobot va bosma shakllar', 'Отчёты и печатные формы, которые действительно читают'),
      t('Warehouse work: cells, series, expiry dates, counting by barcode', 'Ombor ishi: katakchalar, seriyalar, muddatlar, shtrix-kod bilan sanash', 'Склад: ячейки, серии, сроки годности, подсчёт по штрихкоду'),
      t('Automatic checks that write to Telegram when something doesn’t match', 'Avtomatik tekshiruvlar: nimadir mos kelmasa, Telegram’ga yozadi', 'Автоматические проверки: если что-то не сходится, приходит сообщение в Telegram'),
    ],
    story: t(
      [
        'Xatla is a good example. A pharmacy warehouse used to be counted on paper and then typed into 1C. Now people scan the shelf and the box with an ordinary phone, and the numbers arrive in 1C through an HTTP service.',
        'The computer with 1C has no address on the internet. It opens an encrypted connection to the server itself, so nobody can knock on it from outside.',
      ],
      [
        'Xatla bunga yaxshi misol. Dorixona ombori qog‘ozda sanalib, keyin 1C’ga qo‘lda kiritilardi. Endi xodim katakcha va qutini oddiy telefon bilan skanerlaydi, sonlar esa HTTP-servis orqali 1C’ga boradi.',
        '1C turgan kompyuterning internetda manzili yo‘q. Shifrlangan ulanishni serverga o‘zi ochadi, shuning uchun unga tashqaridan hech kim kira olmaydi.',
      ],
      [
        'Хороший пример — Xatla. Аптечный склад считали на бумаге, а потом вбивали в 1С руками. Теперь ячейку и коробку сканируют обычным телефоном, а числа приходят в 1С через HTTP-сервис.',
        'У компьютера с 1С нет адреса в интернете. Он сам открывает зашифрованное соединение с сервером, поэтому снаружи к нему не постучаться.',
      ],
    ),
    questions: [
      {
        q: t('Will an update of 1C break it?', '1C yangilansa, buzilmaydimi?', 'Не сломается ли всё при обновлении 1С?'),
        a: t('I work through extensions, so the standard configuration stays as its maker left it and can be updated as usual. After a big update I check the places where the two meet.', 'Kengaytmalar orqali ishlayman: asosiy konfiguratsiya o‘z holicha qoladi va odatdagidek yangilanadi. Katta yangilanishdan keyin tutashgan joylarni tekshiraman.', 'Я работаю через расширения: типовая конфигурация остаётся как есть и обновляется как обычно. После крупного обновления проверяю места стыковки.'),
      },
      {
        q: t('Can you work with our own programmer?', 'O‘zimizning dasturchi bilan ishlaysizmi?', 'Сможете работать вместе с нашим программистом?'),
        a: t('Yes. They keep the keys to your 1C, I hand over my part with a description of every request and answer.', 'Ha. 1C kaliti ularda qoladi, men o‘z qismimni har bir so‘rov va javob tavsifi bilan topshiraman.', 'Да. Ключи от 1С остаются у него, а я передаю свою часть с описанием каждого запроса и ответа.'),
      },
    ],
  },
  {
    key: 'telegram', icon: 'plane', project: 'deskpilot',
    slug: t('telegram-bot-developer', 'telegram-bot-dasturchi', 'razrabotchik-telegram-botov'),
    short: t('Telegram', 'Telegram', 'Telegram'),
    card: t('Bots and whole apps inside Telegram', 'Telegram ichidagi botlar va to‘liq ilovalar', 'Боты и целые приложения внутри Telegram'),
    title: t('Telegram bot developer in Tashkent: Iskandar Qodirov', 'Telegram bot dasturchi Toshkentda: Iskandar Qodirov', 'Разработчик Telegram-ботов в Ташкенте: Искандар Кодиров'),
    description: t(
      'Telegram bots and Mini Apps by a developer in Tashkent: orders, reports, tools for staff and drivers, connected to 1C and your database.',
      'Toshkentdagi dasturchidan Telegram botlar va Mini App’lar: buyurtmalar, hisobotlar, xodim va haydovchilar uchun vositalar, 1C bilan bog‘langan.',
      'Telegram-боты и Mini Apps от разработчика из Ташкента: заказы, отчёты, инструменты для сотрудников и водителей, связь с 1С и базой данных.',
    ),
    h1: t('Telegram bot developer', 'Telegram bot dasturchi', 'Разработчик Telegram-ботов'),
    lead: t(
      'Everyone here already has Telegram open. So that’s often the best place to put your program.',
      'Bu yerda hammaning Telegram’i ochiq turadi. Dasturingiz uchun ko‘pincha eng yaxshi joy ham shu.',
      'Telegram здесь открыт у каждого. Поэтому часто это и есть лучшее место для вашей программы.',
    ),
    does: [
      t('Bots that take orders and requests and pass them to the right person', 'Buyurtma va arizalarni olib, kerakli odamga yetkazadigan botlar', 'Боты, которые принимают заказы и заявки и передают нужному человеку'),
      t('Mini Apps: a full program with maps, photos and forms, opened from a chat', 'Mini App: xarita, rasm va formalari bor to‘liq dastur, chatdan ochiladi', 'Mini Apps: полноценная программа с картами, фото и формами прямо из чата'),
      t('Reports in the evening and a message at once when something goes wrong', 'Kechqurun hisobot, nimadir buzilsa darhol xabar', 'Отчёты вечером и сообщение сразу, если что-то пошло не так'),
      t('Excel files made by the bot, not by a person', 'Excel fayllarni odam emas, bot tayyorlaydi', 'Файлы Excel, которые делает бот, а не человек'),
      t('Connection to 1C, your site or your database', '1C, saytingiz yoki ma’lumotlar bazangiz bilan ulash', 'Связь с 1С, вашим сайтом или базой данных'),
    ],
    story: t(
      [
        'Deskpilot reads new delivery notes in 1C every five minutes. It compares amounts, marking codes, barcodes and expiry dates, and the person responsible gets a message with an Excel file. It only reads: nothing in 1C is changed.',
        'In Karvon the driver’s whole working day is a Mini App: the trip, navigation, a photo at the door, the reason when something wasn’t delivered.',
      ],
      [
        'Deskpilot har besh daqiqada 1C’dagi yangi kirimlarni o‘qiydi. Miqdor, markirovka kodlari, shtrix-kod va muddatlarni solishtiradi, mas’ul odamga Excel fayl bilan xabar boradi. U faqat o‘qiydi: 1C’da hech narsa o‘zgarmaydi.',
        'Karvon’da haydovchining butun ish kuni Mini App ichida: reys, navigatsiya, eshik oldida rasm, yetkazilmagan bo‘lsa sababi.',
      ],
      [
        'Deskpilot каждые пять минут читает новые приходы в 1С. Сверяет количество, коды маркировки, штрихкоды и сроки, а ответственный получает сообщение с файлом Excel. Бот только читает: в 1С ничего не меняется.',
        'В Karvon весь рабочий день водителя — это Mini App: рейс, навигация, фото у двери, причина, если не доставлено.',
      ],
    ),
    questions: [
      {
        q: t('A bot or a Mini App?', 'Botmi yoki Mini App?', 'Бот или Mini App?'),
        a: t('If a few buttons and messages are enough, a bot. If people need a list, a map or a form with many fields, a Mini App. You can begin with a bot and add the app later.', 'Bir nechta tugma va xabar yetsa, bot. Ro‘yxat, xarita yoki ko‘p maydonli forma kerak bo‘lsa, Mini App. Botdan boshlab, ilovani keyin qo‘shish ham mumkin.', 'Если хватает пары кнопок и сообщений — бот. Если нужен список, карта или большая форма — Mini App. Можно начать с бота, а приложение добавить позже.'),
      },
      {
        q: t('Where does the bot live?', 'Bot qayerda ishlaydi?', 'Где работает бот?'),
        a: t('On a server, ours or yours. It starts again by itself after a restart, and I get a message if it goes quiet.', 'Serverda: biznikida yoki siznikida. Qayta yoqilgandan keyin o‘zi ishga tushadi, jim qolsa menga xabar keladi.', 'На сервере, нашем или вашем. После перезагрузки поднимается сам, а если замолчит, мне придёт сообщение.'),
      },
    ],
  },
  {
    key: 'dotnet', icon: 'server', project: 'karvon',
    slug: t('dotnet-developer', 'dotnet-dasturchi', 'dotnet-razrabotchik'),
    short: t('.NET', '.NET', '.NET'),
    card: t('Backends that keep going at night', 'Tunda ham to‘xtamaydigan backend', 'Бэкенд, который работает и ночью'),
    title: t('.NET and C# developer in Tashkent: Iskandar Qodirov', '.NET va C# dasturchi Toshkentda: Iskandar Qodirov', '.NET и C# разработчик в Ташкенте: Искандар Кодиров'),
    description: t(
      'Backend developer in Tashkent: APIs on .NET and C#, PostgreSQL, automatic tests, Docker, Linux servers, monitoring and backups.',
      'Toshkentdagi backend dasturchi: .NET va C#’da API, PostgreSQL, avtomatik testlar, Docker, Linux serverlar, monitoring va zaxira nusxalar.',
      'Бэкенд-разработчик в Ташкенте: API на .NET и C#, PostgreSQL, автотесты, Docker, Linux-серверы, мониторинг и резервные копии.',
    ),
    h1: t('.NET backend developer', '.NET backend dasturchi', 'Бэкенд-разработчик на .NET'),
    lead: t(
      'The part nobody sees: where the data lives, who may touch it, and what happens at three in the morning.',
      'Hech kim ko‘rmaydigan qism: ma’lumot qayerda turadi, unga kim tegishi mumkin va tungi uchda nima bo‘ladi.',
      'Та часть, которую никто не видит: где живут данные, кому к ним можно и что происходит в три часа ночи.',
    ),
    does: [
      t('APIs on ASP.NET Core with a clear description for whoever connects to them', 'ASP.NET Core’da API, ulanadiganlar uchun aniq tavsifi bilan', 'API на ASP.NET Core с понятным описанием для тех, кто подключается'),
      t('PostgreSQL: a schema that survives growth, and queries that stay fast', 'PostgreSQL: o‘sishga chidaydigan sxema va tez so‘rovlar', 'PostgreSQL: схема, которая выдержит рост, и быстрые запросы'),
      t('Several companies in one system, each seeing only its own data', 'Bitta tizimda bir nechta kompaniya, har biri faqat o‘zinikini ko‘radi', 'Несколько компаний в одной системе, каждая видит только своё'),
      t('Automatic tests before every change', 'Har bir o‘zgarishdan oldin avtomatik testlar', 'Автоматические тесты перед каждым изменением'),
      t('Linux servers: Docker, nginx, HTTPS, monitoring, backups', 'Linux serverlar: Docker, nginx, HTTPS, monitoring, zaxira nusxalar', 'Linux-серверы: Docker, nginx, HTTPS, мониторинг, резервные копии'),
    ],
    story: t(
      [
        'Karvon’s API runs on .NET 10 and PostgreSQL. It takes invoices from 1C, asks a route planner for the best order of stops on real roads, sends trips to drivers and returns the results to 1C.',
        '364 tests go through the API before a change goes out. Personal data is stored encrypted.',
      ],
      [
        'Karvon’ning API’si .NET 10 va PostgreSQL’da ishlaydi. 1C’dan fakturalarni oladi, haqiqiy yo‘llar bo‘yicha eng qulay tartibni hisoblatadi, reyslarni haydovchilarga yuboradi va natijani 1C’ga qaytaradi.',
        'Har bir o‘zgarishdan oldin API 364 ta testdan o‘tadi. Shaxsiy ma’lumotlar shifrlab saqlanadi.',
      ],
      [
        'API Karvon работает на .NET 10 и PostgreSQL. Берёт фактуры из 1С, рассчитывает лучший порядок точек по реальным дорогам, отправляет рейсы водителям и возвращает результат в 1С.',
        'Перед каждым изменением API проходит 364 теста. Персональные данные хранятся зашифрованными.',
      ],
    ),
    questions: [
      {
        q: t('Can you take over a system someone else wrote?', 'Boshqa odam yozgan tizimni davom ettira olasizmi?', 'Возьмётесь за систему, которую писал кто-то другой?'),
        a: t('Usually yes. First I read the code and tell you honestly what’s sound and what isn’t. After that you decide.', 'Odatda ha. Avval kodni o‘qib chiqaman va nimasi puxta, nimasi yo‘qligini ochiq aytaman. Keyin o‘zingiz qaror qilasiz.', 'Обычно да. Сначала читаю код и честно говорю, что в нём крепкое, а что нет. Дальше решаете вы.'),
      },
      {
        q: t('Do you also set up the server?', 'Serverni ham sozlaysizmi?', 'Сервер тоже настроите?'),
        a: t('Yes: the server, the domain, HTTPS, monitoring with alerts in Telegram, and backups.', 'Ha: server, domen, HTTPS, Telegram’ga ogohlantiradigan monitoring va zaxira nusxalar.', 'Да: сервер, домен, HTTPS, мониторинг с сообщениями в Telegram и резервные копии.'),
      },
    ],
  },
  {
    key: 'web', icon: 'window', project: 'aytpos',
    slug: t('web-developer', 'veb-dasturchi', 'veb-razrabotchik'),
    short: t('Web', 'Veb', 'Веб'),
    card: t('Sites, panels and apps in the browser', 'Saytlar, panellar va brauzerdagi ilovalar', 'Сайты, панели и приложения в браузере'),
    title: t('Web and React developer in Tashkent: Iskandar Qodirov', 'Veb va React dasturchi Toshkentda: Iskandar Qodirov', 'Веб- и React-разработчик в Ташкенте: Искандар Кодиров'),
    description: t(
      'Web developer in Tashkent: company sites in three languages, admin panels, React and TypeScript apps that also work on a phone and without internet.',
      'Toshkentdagi veb dasturchi: uch tildagi kompaniya saytlari, admin panellar, telefonda va internetsiz ham ishlaydigan React ilovalar.',
      'Веб-разработчик в Ташкенте: сайты компаний на трёх языках, админ-панели, приложения на React и TypeScript, которые работают с телефона и без интернета.',
    ),
    h1: t('Web developer in Tashkent', 'Veb dasturchi, Toshkent', 'Веб-разработчик в Ташкенте'),
    lead: t(
      'Sites that open at once, and programs that live in the browser so nobody has to install anything.',
      'Darhol ochiladigan saytlar va o‘rnatish shart bo‘lmagan, brauzerning o‘zida ishlaydigan dasturlar.',
      'Сайты, которые открываются сразу, и программы прямо в браузере, чтобы никому ничего не устанавливать.',
    ),
    does: [
      t('Company sites in Uzbek, Russian and English that Google can read', 'Google o‘qiy oladigan, o‘zbek, rus va ingliz tilidagi kompaniya saytlari', 'Сайты компаний на узбекском, русском и английском, понятные для Google'),
      t('Panels for owners and managers: sales, stock, orders, reports', 'Rahbar va menejerlar uchun panellar: savdo, ombor, buyurtma, hisobot', 'Панели для владельцев и менеджеров: продажи, склад, заказы, отчёты'),
      t('Apps on React and TypeScript that use the camera, barcodes and maps', 'Kamera, shtrix-kod va xarita bilan ishlaydigan React va TypeScript ilovalar', 'Приложения на React и TypeScript с камерой, штрихкодами и картами'),
      t('Work without internet, with everything sent later', 'Internetsiz ishlash, ma’lumot keyin o‘zi yuboriladi', 'Работа без интернета с отправкой данных позже'),
      t('Light and dark, phone and computer, checked on both', 'Yorug‘ va qorong‘i, telefon va kompyuter, ikkisida ham tekshirilgan', 'Светлая и тёмная тема, телефон и компьютер, проверено на обоих'),
    ],
    story: t(
      [
        'Aytpos is a cash register in the browser. The seller speaks, types or scans, and the receipt fills itself. When the internet goes, the till keeps the sales on the computer and sends them later.',
        'The street on this site’s first page is drawn by code in the browser too. The sky there follows the real sun over Tashkent.',
      ],
      [
        'Aytpos brauzerda ishlaydigan kassa. Sotuvchi aytadi, yozadi yoki skanerlaydi, chek o‘zi to‘ladi. Internet uzilsa, kassa savdolarni kompyuterda saqlab turadi va keyin yuboradi.',
        'Shu saytning bosh sahifasidagi ko‘chani ham brauzerda kod chizadi. U yerdagi osmon Toshkentdagi haqiqiy quyoshga qarab o‘zgaradi.',
      ],
      [
        'Aytpos — касса в браузере. Продавец говорит, печатает или сканирует, и чек заполняется сам. Если интернет пропал, касса хранит продажи на компьютере и отправляет их позже.',
        'Улицу на первой странице этого сайта тоже рисует код прямо в браузере. Небо там следует за настоящим солнцем над Ташкентом.',
      ],
    ),
    questions: [
      {
        q: t('Will my site be found on Google?', 'Saytim Google’da chiqadimi?', 'Мой сайт найдут в Google?'),
        a: t('I build it so Google can read it: fast pages, clear titles, a version for each language. Which place it gets depends on the competition, and nobody can honestly promise the first one.', 'Uni Google o‘qiy oladigan qilib yasayman: tez sahifalar, aniq sarlavhalar, har bir til uchun alohida versiya. Nechanchi o‘rinda chiqishi raqobatga bog‘liq, birinchi o‘rinni hech kim halol va’da qila olmaydi.', 'Я делаю его понятным для Google: быстрые страницы, ясные заголовки, версия для каждого языка. Место зависит от конкуренции, и честно обещать первое не может никто.'),
      },
      {
        q: t('Can I change the texts myself later?', 'Keyin matnlarni o‘zim o‘zgartira olamanmi?', 'Смогу ли я потом сам менять тексты?'),
        a: t('If you need that, I add a small panel for it. For a site that changes once a year it’s simpler to send me a message.', 'Kerak bo‘lsa, buning uchun kichik panel qo‘shaman. Yilda bir marta o‘zgaradigan sayt uchun menga yozib qo‘yish osonroq.', 'Если это нужно, добавлю небольшую панель. Для сайта, который меняется раз в год, проще написать мне.'),
      },
    ],
  },
]

export const skillPage = {
  does: t('What I do', 'Nima qilaman', 'Что делаю'),
  story: t('From our projects', 'Loyihalarimizdan misol', 'Пример из наших проектов'),
  questions: t('People ask', 'Ko‘p so‘raladi', 'Часто спрашивают'),
  other: t('I also do', 'Yana qilaman', 'Ещё занимаюсь'),
}

/* ---------- CV ---------- */

// The order recruiters read in: role, company, dates, then results that can be checked. Every number is counted, none is rounded up.
export const cv = {
  title: t('CV of Iskandar Qodirov, software developer in Tashkent', 'Iskandar Qodirov rezyumesi: Toshkentdagi dasturchi', 'Резюме: Искандар Кодиров, разработчик в Ташкенте'),
  description: t(
    'CV of Iskandar Qodirov: .NET, C#, 1C, PostgreSQL, React, TypeScript, Python, Telegram bots, Linux servers. Experience, skills, PDF.',
    'Iskandar Qodirov rezyumesi: .NET, C#, 1C, PostgreSQL, React, TypeScript, Python, Telegram botlar, Linux serverlar. Tajriba, ko‘nikmalar, PDF.',
    'Резюме Искандара Кодирова: .NET, C#, 1С, PostgreSQL, React, TypeScript, Python, Telegram-боты, Linux-серверы. Опыт, навыки, PDF.',
  ),
  download: t('Download PDF', 'PDF yuklab olish', 'Скачать PDF'),
  role: t('Software developer: .NET, 1C, web', 'Dasturchi: .NET, 1C, veb', 'Разработчик: .NET, 1С, веб'),
  place: t('Tashkent, Uzbekistan', 'Toshkent, O‘zbekiston', 'Ташкент, Узбекистан'),
  contacts: t('Contacts', 'Aloqa', 'Контакты'),
  summary: t(
    'Two years inside the 1C of a pharmacy chain. I also work on the software that takes this kind of work off people’s hands: the API, the screens, the exchange with 1C, the server.',
    'Ikki yildan beri dorixonalar tarmog‘ining 1C’sida ishlayman. Shunday ishni odamlar zimmasidan oladigan dasturlar ustida ham ishlayman: API, ekranlar, 1C bilan almashinuv, server.',
    'Два года работаю в 1С аптечной сети. Работаю и над программами, которые снимают такую работу с людей: API, экраны, обмен с 1С, сервер.',
  ),
  experience: t('Experience', 'Ish tajribasi', 'Опыт работы'),
  now: t('now', 'hozir', 'настоящее время'),
  jobs: [
    {
      from: '2026', to: 'now', role: t('Software developer', 'Dasturchi', 'Разработчик'), company: 'MilliyMock',
      about: t('Online mock exams for the national certificate', 'Milliy sertifikat uchun onlayn sinov imtihonlari', 'Пробные экзамены онлайн на национальный сертификат'), link: 'https://milliymock.uz/',
      did: [
        [null, t(
          'Built an importer that turns PDF and Word test papers into ready questions: 2,913 from 33 papers so far.',
          'PDF va Word’dagi testlarni tayyor savollarga aylantiradigan importer yaratdim: 33 ta fayldan 2 913 ta savol.',
          'Сделал импортёр, который превращает тесты в PDF и Word в готовые вопросы: 2 913 из 33 файлов.',
        )],
        [null, t(
          'Built the question bank they go into: the database, the API and the pages where students practise by topic.',
          'Savollar bankining o‘zini yaratdim: baza, API va o‘quvchilar mavzular bo‘yicha mashq qiladigan sahifalar.',
          'Сделал сам банк вопросов: базу данных, API и страницы, где ученики тренируются по темам.',
        )],
        [null, t(
          'Added sign-in that renews itself and a second language: the whole site works in Uzbek and Russian.',
          'O‘zi uzayadigan kirishni va ikkinchi tilni qo‘shdim: butun sayt o‘zbek va rus tillarida ishlaydi.',
          'Добавил вход, который продлевается сам, и второй язык: весь сайт работает на узбекском и русском.',
        )],
      ],
      stack: '.NET 8, PostgreSQL, Vue 3, Tailwind CSS',
    },
    {
      from: '2026', to: 'now', role: t('Software developer', 'Dasturchi', 'Разработчик'), company: 'Tamal Soft',
      about: t('Software company, Tashkent. In the team I contribute to:', 'Dasturiy ta’minot kompaniyasi, Toshkent. Jamoada shu loyihalarga hissa qo‘shaman:', 'Компания-разработчик, Ташкент. В команде участвую в проектах:'), link: 'https://tamalsoft.uz/',
      did: [
        ['Karvon', t(
          'Delivery. Takes invoices from 1C, plans the day’s trips with one press and gives every driver theirs in Telegram. 364 automated tests.',
          'Yetkazib berish. Fakturalarni 1C’dan oladi, kunlik reyslarni bitta tugma bilan rejalaydi, har bir haydovchiga reysini Telegram’da beradi. 364 ta avtomatik test.',
          'Доставка. Берёт фактуры из 1С, одной кнопкой планирует рейсы на день и отдаёт каждому водителю его рейс в Telegram. 364 автотеста.',
        ), '.NET 10, React 19'],
        ['Xatla', t(
          'Stock counting on a phone. Scan the shelf, scan the box, type the number, and 1C has it. In use at a pharmacy warehouse.',
          'Telefonda inventarizatsiya. Katakcha va quti skanerlanadi, soni yoziladi, natija 1C’da. Dorixona omborida ishlatilmoqda.',
          'Инвентаризация с телефона. Сканируете ячейку и коробку, вводите число, и оно уже в 1С. Работает на аптечном складе.',
        ), 'React, TypeScript, 1C', 'https://demo.xatla.uz/'],
        ['Aytpos', t(
          'A till for building shops. The seller says the order aloud and the receipt fills itself; it keeps selling without internet. 547 automated tests.',
          'Qurilish mollari do‘konlari uchun kassa. Sotuvchi buyurtmani aytadi, chek o‘zi to‘ladi; internetsiz ham sotaveradi. 547 ta avtomatik test.',
          'Касса для строительных магазинов. Продавец произносит заказ, и чек заполняется сам; продаёт и без интернета. 547 автотестов.',
        ), 'React, PostgreSQL', 'https://demo.aytpos.uz/'],
        ['Savodim', t(
          'The site of a course that teaches Arabic from zero, with 77 free video lessons.',
          'Arab tilini noldan o‘rgatadigan kurs sayti, 77 ta bepul videodars bilan.',
          'Сайт курса арабского с нуля, с 77 бесплатными видеоуроками.',
        ), 'React, TypeScript', 'https://savodim.uz/'],
        [t('Servers', 'Serverlar', 'Серверы'), t(
          'Every update is tried on a copy of the data first and can be taken back. Backups, and an alert in Telegram when something stops.',
          'Har bir yangilanish avval ma’lumotlar nusxasida sinaladi va ortga qaytarilishi mumkin. Zaxira nusxalar, biror narsa to‘xtasa, Telegram’da xabar.',
          'Каждое обновление сначала проверяется на копии данных, и его можно откатить. Резервные копии и сообщение в Telegram, если что-то остановилось.',
        ), 'Linux, nginx, Docker'],
      ],
    },
    {
      from: '2024', to: 'now', role: t('1C specialist', '1C mutaxassisi', 'Специалист по 1С'), company: 'Pharma Cosmos',
      about: t('Chain of pharmacies, Tashkent', 'Dorixonalar tarmog‘i, Toshkent', 'Сеть аптек, Ташкент'),
      did: [
        [null, t(
          'Handle invoices, Asl Belgisi marking and IKPU codes in 1C, and trace the differences between invoice and shelf.',
          '1C’da faktura, Asl Belgisi markirovkasi va IKPU kodlarini yuritaman, faktura va javon farqlarini aniqlayman.',
          'Веду в 1С фактуры, маркировку Asl Belgisi и коды ИКПУ, разбираю расхождения между фактурой и полкой.',
        )],
        ['Deskpilot', t(
          'Turned those checks into a program: it finds every new goods receipt within five minutes, runs seven checks and reports to Telegram with an Excel file.',
          'Shu tekshiruvlarni dasturga aylantirdim: har bir yangi kirimni besh daqiqa ichida topadi, yetti xil tekshiradi va Excel fayl bilan Telegram’ga hisobot beradi.',
          'Превратил эти проверки в программу: за пять минут находит каждый новый приход, делает семь проверок и присылает отчёт в Telegram с файлом Excel.',
        ), 'Python, 1C COM'],
      ],
    },
    {
      from: '2023', to: '2024', role: t('.NET developer', '.NET dasturchi', '.NET-разработчик'), company: 'Neetron',
      did: [[null, t(
        'Delivered client projects in C#: web APIs with ASP.NET Core and desktop programs with WPF.',
        'Mijozlar uchun C# loyihalarini topshirdim: ASP.NET Core’da web API va WPF’da kompyuter dasturlari.',
        'Сдавал клиентские проекты на C#: web API на ASP.NET Core и настольные программы на WPF.',
      )]],
    },
  ],
  skills: t('Skills', 'Ko‘nikmalar', 'Навыки'),
  groups: [
    [t('Backend', 'Backend', 'Бэкенд'), 'C#, .NET, ASP.NET Core, EF Core, Python, PostgreSQL, SQL Server, MySQL'],
    [t('1C', '1C', '1С'), t('1C:Enterprise (ERP): extensions, HTTP services, reports, exchange in JSON and XML', 'Kengaytmalar, HTTP-servislar, hisobotlar, JSON va XML almashinuvi', 'Расширения, HTTP-сервисы, отчёты, обмен JSON и XML')],
    [t('Web', 'Veb', 'Веб'), t('TypeScript, React, Vue, Vite, Tailwind CSS, PWA, Telegram bots and Mini Apps', 'TypeScript, React, Vue, Vite, Tailwind CSS, PWA, Telegram botlar va Mini App', 'TypeScript, React, Vue, Vite, Tailwind CSS, PWA, Telegram-боты и Mini Apps')],
    [t('Servers', 'Serverlar', 'Серверы'), 'Linux, Docker, nginx, GitHub Actions'],
  ],
  studies: t('Education', 'Ta’lim', 'Образование'),
  courses: [
    { from: '2023', role: t('.NET backend', '.NET backend', '.NET backend'), company: 'Najot Ta’lim' },
    { from: '2022', to: '2023', role: t('Programming foundation (C,\u00a0Python)', 'Dasturlash asoslari (C,\u00a0Python)', 'Основы программирования (C,\u00a0Python)'), company: 'Najot Ta’lim' },
  ],
  languages: t('Languages', 'Tillar', 'Языки'),
  speaks: t('Uzbek. English, comfortable at work. Russian, reads and understands well, speaks simply.', 'O‘zbek. Ingliz: ishda bemalol. Rus: yaxshi o‘qiydi va tushunadi, sodda gaplashadi.', 'Узбекский. Английский: свободно для работы. Русский: хорошо читает и понимает, говорит просто.'),
}
