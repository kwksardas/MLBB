// ============================================================
// events.js – данные о событиях MLBB 2026
// ============================================================

const eventsData = [
    // ===== ЗАВЕРШЁННЫЕ =====
    {
        id: 1,
        name: 'M7 World Championship',
        type: 'esports',
        startDate: '2026-01-03',
        endDate: '2026-01-25',
        description: 'Чемпионат мира по MLBB 2026 в Джакарте, Индонезия. Открыл киберспортивный сезон.',
        status: 'ended',
        image: 'https://www.offstage.ru/img/aa734eb831a61f53f769f270d.jpg.webp',
        details: 'Место проведения: MPL Arena & Tennis Indoor Stadium Senayan, Джакарта.'
    },
    {
        id: 2,
        name: 'MLBB × The King of Fighters',
        type: 'collaboration',
        startDate: '2026-01-30',
        endDate: '2026-03-06',
        description: 'Коллаборация с легендарным файтингом. Эксклюзивные облики в стиле KOF.',
        status: 'ended',
        image: 'https://www.offstage.ru/img/0b8636b54931f84bc59a7ad26-e1781687614684.webp',
        details: 'Облики на героев в стиле персонажей The King of Fighters.'
    },
    {
        id: 3,
        name: 'Golden Month 2026',
        type: 'in-game',
        startDate: '2026-02-17',
        endDate: '2026-04-02',
        description: 'Крупнейшее ежегодное событие с розыгрышем 10 000 смартфонов OPPO и эксклюзивными скинами на Ханаби.',
        status: 'ended',
        image: 'https://www.offstage.ru/img/5e49808d537480f3f86cb8ee4-e1781633981218.jpg.webp',
        details: 'Dazzling Golden Spin, Dazzling Shop, Eternal Seasons Skin Series, Promo Carnival и Mega Sale.'
    },
    {
        id: 4,
        name: 'MPL Philippines Season 17',
        type: 'esports',
        startDate: '2026-03-20',
        endDate: '2026-05-31',
        description: 'Семнадцатый сезон профессиональной лиги Филиппин. Призовой фонд $150,000.',
        status: 'ended',
        image: 'https://www.offstage.ru/img/af684bf5f711410dc6c411c1a-e1781630986614.jpg.webp',
        details: '8 команд. Плей-офф: 27–31 мая. Победители получают путёвки на MSC 2026.'
    },
    {
        id: 5,
        name: 'MLBB × NARUTO 2.0',
        type: 'collaboration',
        startDate: '2026-03-27',
        endDate: '2026-05-10',
        description: 'Второй этап кроссовера с аниме «Наруто». 7 эксклюзивных скинов за 45 дней.',
        status: 'ended',
        image: 'https://www.offstage.ru/img/9609436c9a19aa46dfd46f518-e1781628886959.jpeg.webp',
        details: 'Скины героев в стиле персонажей Наруто.'
    },
    {
        id: 6,
        name: 'Неозвери 2026',
        type: 'in-game',
        startDate: '2026-04-10',
        endDate: '2026-05-10',
        description: 'Ежегодное событие с новыми скинами в футуристичном стиле.',
        status: 'ended',
        image: 'https://www.offstage.ru/img/f7e725f0894a925d8524aee6a-e1781627927994.jpg.webp',
        details: 'Новые скины в стиле киберпанк.'
    },

    // ===== АКТИВНЫЕ =====
    {
        id: 7,
        name: 'MLBB ALLSTAR 2026',
        type: 'in-game',
        startDate: '2026-04-30',
        endDate: '2026-06-28',
        description: 'Крупнейшее летнее событие с подводной тематикой. Новая карта, Siren Lord, система Battlefield Drops.',
        status: 'active',
        image: 'https://www.offstage.ru/img/3421d0aee954405f20ccd4ab4-e1781624486912.jpg.webp',
        details: 'Treasure Hunt Coins за киллы и ассисты. 2000 золотых мерчей. Бесплатные скины Yu Zhong. Премиум скины Pharsa и Julian.'
    },
    {
        id: 8,
        name: 'Tidal Fishing',
        type: 'in-game',
        startDate: '2026-05-15',
        endDate: '2026-06-28',
        description: 'Мини-игра: сбор наживки, ловля рыбы разной редкости, обмен на эксклюзивные награды.',
        status: 'active',
        image: 'https://www.offstage.ru/img/75f55f52c4a952c3a6ec474c5-e1781622378611.webp',
        details: 'Deluxe Battle Emote и другие эксклюзивные награды.'
    },

    // ===== СКОРО =====
    {
        id: 9,
        name: 'MPL Indonesia S17 Playoffs',
        type: 'esports',
        startDate: '2026-06-10',
        endDate: '2026-06-14',
        description: 'Плей-офф 17-го сезона индонезийской профессиональной лиги. 6 команд. Победитель и финалист получают путёвки на MSC 2026.',
        status: 'upcoming',
        image: 'https://www.offstage.ru/img/6ffd413d7e69e34be816ef904-e1781619678123.jpeg.webp',
        details: 'Место проведения: Jakarta International Velodrome. Трансляции на YouTube, TikTok и Facebook MPL Indonesia.'
    },
    {
        id: 10,
        name: 'Asian Games Qualifier',
        type: 'esports',
        startDate: '2026-06-18',
        endDate: '2026-06-21',
        description: 'Квалификация к Азиатским играм 2026. 12 команд пройдут на основной турнир в Японии.',
        status: 'upcoming',
        image: 'https://www.offstage.ru/img/2fbf6fd1b1c0e0d28722b1f20.jpg.webp',
        details: 'Место проведения: Resorts World Sentosa, Сингапур. Группы: A (Юго-Восточная Азия), B (Ближний Восток), C (Центральная Азия), D (Южная Азия).'
    },

    // ===== ОЖИДАЕМЫЕ =====
    {
        id: 11,
        name: 'MSC 2026 / Esports World Cup',
        type: 'esports',
        startDate: '2026-07-01',
        endDate: '2026-08-01',
        description: 'Mid-Season Cup 2026 в Париже. Призовой фонд $3,000,000.',
        status: 'upcoming',
        image: 'https://www.offstage.ru/img/562ecd236939a724ecc3fe63c-e1781607636166.jpg.webp',
        details: 'Wild Card: 1–4 июля. Group Stage: 22–26 июля.'
    },
    {
        id: 12,
        name: 'MLBB Women\'s Invitational 2026',
        type: 'esports',
        startDate: '2026-07-15',
        endDate: '2026-07-19',
        description: 'Женский турнир в Эр-Рияде. 16 команд, призовой фонд $500,000.',
        status: 'upcoming',
        image: 'https://www.offstage.ru/img/99786f31e833a180730c6fd32-e1781605572602.jpg.webp',
        details: 'Саудовская Аравия, Эр-Рияд.'
    },
    {
        id: 13,
        name: 'Asian Games 2026',
        type: 'esports',
        startDate: '2026-08-29',
        endDate: '2026-10-01',
        description: 'Дебют MLBB как медального вида спорта на Азиатских играх в Японии.',
        status: 'upcoming',
        image: 'https://www.offstage.ru/img/f9727031f1459966b48feb71e-e1781602973832.jpg.webp',
        details: 'Нагоя-Айти, Япония.'
    },
    {
        id: 14,
        name: 'MLBB × Bleach (слухи)',
        type: 'collaboration',
        startDate: '2026',
        endDate: '2026',
        description: 'Ожидаемая коллаборация с аниме «Блич». Ичиго для Алукарда, Бьякуя для Линга.',
        status: 'upcoming',
        image: 'https://www.offstage.ru/img/e70939c97949d2d7bc5d0fba5.jpg.webp',
        details: 'Информация основана на утечках. Официального анонса пока нет.'
    },
    {
        id: 15,
        name: 'MLBB × JJK (повтор)',
        type: 'collaboration',
        startDate: '2026',
        endDate: '2026',
        description: 'Ожидается повторный запуск коллаборации с «Магической битвой». Обновлённые скины.',
        status: 'upcoming',
        image: 'https://www.offstage.ru/img/a6bf80180acce0847c586578a.jpg.webp',
        details: 'Юдзи Итадори → Инь, Сатору Годжо → Ксавьер, Мегуми Фусигуро → Джулиан, Нобара Кугисаки → Мелисса.'
    },
    {
        id: 16,
        name: 'Esports Nations Cup 2026',
        type: 'esports',
        startDate: '2026-11-23',
        endDate: '2026-11-29',
        description: 'Международный мультиспортивный турнир с участием MLBB в Эр-Рияде.',
        status: 'upcoming',
        image: 'https://www.offstage.ru/img/a29fa250f59b778b386fb4175-e1781524567979.jpg.webp',
        details: 'Саудовская Аравия, Эр-Рияд.'
    },
    {
        id: 17,
        name: 'M8 World Championship',
        type: 'esports',
        startDate: '2026-12',
        endDate: '2026-12',
        description: 'Чемпионат мира M8, завершающий киберспортивный сезон 2026 года. Финалы в Стамбуле.',
        status: 'upcoming',
        image: 'https://en.moonton.com/upload/image/20260428/8f61b70068be314f20c9d4b628f26483.PNG',
        details: 'Стамбул, Турция.'
    }
];

// ===== ВСЕ СОБРАННЫЕ ССЫЛКИ (дополнительные) =====
const extraEventImages = [
    // Остальные ссылки с offstage.ru (неиспользованные)
    "https://en.moonton.com/upload/image/20260427/160547e3fbaad00aba7d1509e48f2e4e.PNG",
    "https://en.moonton.com/upload/image/20260424/aebf894b1a58f14bc835e95c4276cfe3.PNG",
    "https://en.moonton.com/upload/image/20260424/20cd197f9a4568d3530d86977b2a405f.JPEG",
    "https://en.moonton.com/upload/image/20260423/86c2854e6f38fc62a4d3d8b568e40ec8.jpeg",
    "https://en.moonton.com/upload/image/20260422/da96e9b5d2408665488b2bff33b27a4e.JPEG",
    "https://en.moonton.com/upload/image/20240417/ee473890196371f5dcdea617e13f0c8d.png",
    "https://en.moonton.com/upload/image/20250423/f2d37313037e6d688ce431104a05b83d.png",
    "https://en.moonton.com/upload/image/20250723/a3a31bb4db273f14327a07184a810f2f.png",
    "https://en.moonton.com/upload/image/20250908/35c19bb0e15255cc8ae099ff87e5fe52.png",
    "https://en.moonton.com/upload/image/20240417/7afe88854a024f87a4fe4a2562bd5598.png",
    "https://en.moonton.com/upload/image/20240417/9851666292f18d0a5b080d1e12de4569.png",
    "https://en.moonton.com/upload/image/20240417/6938783251cae9083ea5df73598ad7e9.png",
    "https://en.moonton.com/upload/image/20241231/bdfe449cae950fa949851952d5875744.png",
    "https://en.moonton.com/upload/image/20250423/1941b50292f233791bd0ae5e85283fa4.png",
    "https://en.moonton.com/upload/image/20250723/5531a7e7dd360281a908cdd97875d496.png",
    "https://en.moonton.com/upload/image/20250908/4ae32ebed0b2f58487ad14f906ed66fc.jpeg",
    "https://en.moonton.com/upload/image/20230713/b5c7dd14ef1f6cffe5b224bb786a8739.png",
    "https://en.moonton.com/upload/image/20221026/befd08210cf35c2e65f841aadf8b11b9.png",
    "https://en.moonton.com/upload/image/20220828/a4a270c5c6f0cbc3e86154673ce5927d.png",
    "https://en.moonton.com/upload/image/20240417/1f6e3baa70049249bb6c4edfdba20eb1.png",
    "https://en.moonton.com/upload/image/20240417/88edbf28fb17efbe3434c55ec7d4e7ca.jpg",
    "https://en.moonton.com/upload/image/20240417/8c3bfbbb535c491edda707c9ffb26571.jpg",
    "https://en.moonton.com/upload/image/20240417/ed4bc8c30d3b95f234ad5841b54c7dbc.jpg"
];