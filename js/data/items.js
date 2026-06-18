// ============================================================
// ПОЛНЫЙ СПИСОК ПРЕДМЕТОВ MLBB — РУССКАЯ ЛОКАЛИЗАЦИЯ
// Данные собраны из официальных источников и переведены вручную
// Иконки: mlbbcentral.com
// ============================================================

const itemsData = [

    // ===== 1. АТАКА (Attack) =====
    {
        id: 1,
        name: 'Клинок Отчаяния',
        type: 'Атака',
        price: 3010,
        stats: { physical_attack: 160, movement_speed: 5 },
        passive: {
            name: 'Отчаяние',
            description: 'Атаки по врагам с HP ниже 50% дают +25% к физической атаке на 2 секунды.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/bod-no-bg.png',
        full_description: 'Клинок Отчаяния — мощнейший предмет для физического урона. Даёт +160 к атаке и +5% скорости. Пассивка «Отчаяние» увеличивает атаку на 25% против ослабленных целей, что делает его идеальным для добивания.'
    },
    {
        id: 2,
        name: 'Ярость Берсерка',
        type: 'Атака',
        price: 2390,
        stats: { physical_attack: 65, crit_chance: 25 },
        passive: {
            name: 'Ярость',
            description: '+40% к критическому урону. Критические удары дают +5% физической атаки на 2 секунды.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/berserker-fury-no-bg.png',
        full_description: 'Ярость Берсерка — основа крит-сборок. Даёт +65 атаки и +25% шанса крита. Увеличивает критический урон на 40%, а после крита даёт временный бонус к атаке.'
    },
    {
        id: 3,
        name: 'Когти Хааса',
        type: 'Атака',
        price: 2020,
        stats: { physical_attack: 40, attack_speed: 15, crit_chance: 20, physical_lifesteal: 20 },
        passive: {
            name: 'Безумие',
            description: 'При критическом ударе вы получаете +20% к скорости атаки на 2 секунды.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/haas-claw-no-bg.png',
        full_description: 'Когти Хааса — универсальный предмет для героев, зависящих от критических ударов. Сочетает атаку, скорость, крит-шанс и вампиризм. Пассивка «Безумие» разгоняет скорость атаки после крита.'
    },
    {
        id: 4,
        name: 'Меч Охотника на Демонов',
        type: 'Атака',
        price: 2180,
        stats: { physical_attack: 35, attack_speed: 20 },
        passive: {
            name: 'Поглощение',
            description: 'Базовая атака наносит 8% от текущего здоровья цели как дополнительный физический урон. Каждая атака даёт +3% вампиризма на 3 секунды (до 5 стеков).'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/dhs-no-bg.png',
        full_description: 'Меч Охотника на Демонов — эффективен против танков и героев с высоким HP. Наносит процентный урон от текущего здоровья и накапливает вампиризм с каждой атакой.'
    },
    {
        id: 5,
        name: 'Коса Коррозии',
        type: 'Атака',
        price: 2050,
        stats: { physical_attack: 50, attack_speed: 25, movement_speed: 5 },
        passive: {
            name: 'Коррозия',
            description: 'Базовая атака с 50% шансом замедляет цель на 30% и наносит 80 единиц дополнительного физического урона. Эффект длится 1.5 секунды.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/corrosion-scythe-no-bg.png',
        full_description: 'Коса Коррозии — усиливает базовые атаки и даёт контроль над врагами. Замедляет цели и наносит дополнительный урон, что эффективно против мобильных героев.'
    },
    {
        id: 6,
        name: 'Бесконечная Битва',
        type: 'Атака',
        price: 2330,
        stats: { physical_attack: 60, hp: 250, mana_regen: 5, cdr: 10, hybrid_lifesteal: 10, movement_speed: 5 },
        passive: {
            name: 'Божественная Справедливость',
            description: 'После использования навыка следующая базовая атака в течение 3 секунд наносит 60% физической атаки как истинный урон. Перезарядка: 1.5 секунды. Также даёт +10% скорости передвижения.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/endless-battle-no-bg.png',
        full_description: 'Бесконечная Битва — универсальный гибридный предмет. Даёт атаку, защиту, регенерацию, вампиризм и скорость. Пассивка превращает следующую атаку после навыка в истинный урон.'
    },
    {
        id: 7,
        name: 'Ветер Природы',
        type: 'Атака',
        price: 1910,
        stats: { physical_attack: 30, attack_speed: 20, physical_lifesteal: 10 },
        passive: {
            name: 'Песнь ветра (активный навык)',
            description: 'Даёт иммунитет к физическому урону на 2 секунды (1 секунда для не-стрелков). Перезарядка: 70 секунд.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/wind-of-nature.png',
        full_description: 'Ветер Природы — предмет с активным навыком, дающим иммунитет к физическому урону. Незаменим для стрелков против убийц.'
    },
    {
        id: 8,
        name: 'Говорящий с Ветром',
        type: 'Атака',
        price: 2100,
        stats: { attack_speed: 35, crit_chance: 20, movement_speed: 20 },
        passive: {
            name: 'Тайфун',
            description: 'Каждые 5–2 секунды (время сокращается с каждой базовой атакой) следующая базовая атака наносит магический урон (150–362) до 3 врагам. Урон может быть критическим.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/windtalker.png',
        full_description: 'Говорящий с Ветром — предмет для героев с высокой скоростью атаки. Наносит дополнительный магический урон по области, который может критиковать.'
    },
    {
        id: 9,
        name: 'Удар Охотника',
        type: 'Атака',
        price: 2010,
        stats: { physical_attack: 80, cdr: 10, physical_pen: 15 },
        passive: {
            name: 'Возмездие',
            description: 'После 5 попаданий по врагу или крипу даёт +50% к скорости передвижения на 3 секунды. Перезарядка: 8 секунд.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/hunter-strik-no-bg.png',
        full_description: 'Удар Охотника — предмет для агрессивных героев. Даёт высокую атаку, проникновение и сокращение перезарядки. Пассивка разгоняет скорость после 5 попаданий.'
    },
    {
        id: 10,
        name: 'Золотой Посох',
        type: 'Атака',
        price: 2000,
        stats: { physical_attack: 55, attack_speed: 15 },
        passive: {
            name: 'Стремительный',
            description: 'Каждый 1% шанса крита конвертируется в 1% скорости атаки. Бесконечный удар: после 2 некритических атак следующая атака получает +80% скорости атаки и срабатывает дважды.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/golden-staff.png',
        full_description: 'Золотой Посох — трансформирует крит-шанс в скорость атаки. Идеален для героев с эффектами при попадании, так как каждая атака может срабатывать дважды.'
    },
    {
        id: 11,
        name: 'Клинок Семи Морей',
        type: 'Атака',
        price: 1950,
        stats: { physical_attack: 70, hp: 250, physical_pen: 15 },
        passive: {
            name: 'Засада',
            description: 'Если вы не получаете и не наносите урон в течение 5 секунд, следующая базовая атака наносит 160 (+40% физической атаки) дополнительного физического урона и замедляет цель на 40% на 1.5 секунды.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/boh-no-bg.png',
        full_description: 'Клинок Семи Морей — идеален для атак из засады. Даёт мощный первый удар с замедлением, если вы не участвовали в бою 5 секунд.'
    },
    {
        id: 12,
        name: 'Копье Великого Дракона',
        type: 'Атака',
        price: 2140,
        stats: { physical_attack: 70, cdr: 10, crit_chance: 20 },
        passive: {
            name: 'Верховный Воин',
            description: 'После использования ультимейта даёт +30% к скорости передвижения на 7.5 секунд. Перезарядка: 15 секунд.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/great-dragon-spear-no-bg.png',
        full_description: 'Копье Великого Дракона — усиливает ультимейт, давая мощный прирост скорости передвижения после его использования. Отлично для преследования и ухода.'
    },
    {
        id: 13,
        name: 'Золотой Метеор',
        type: 'Атака',
        price: 2030,
        stats: { physical_attack: 40, attack_speed: 20, physical_lifesteal: 10 },
        passive: {
            name: 'Линия жизни',
            description: 'При HP ниже 30% даёт щит (770 + 70 × уровень героя) и +50% скорости передвижения на 3 секунды. Перезарядка: 60 секунд. Чешуя дракона: даёт 1 единицу гибридной защиты за каждый 1% вампиризма (до 50, для бойцов эффект удвоен).'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/rose-gold-meteor.png',
        full_description: 'Золотой Метеор — спасательный предмет, дающий щит и скорость при низком HP. Также усиливает защиту от вампиризма.'
    },
    {
        id: 14,
        name: 'Боевой Топор',
        type: 'Атака',
        price: 2100,
        stats: { physical_attack: 35, hp: 400, cdr: 10, spell_vamp: 12 },
        passive: {
            name: 'Боевой Дух',
            description: 'Каждая атака даёт +12 физической атаки в секунду до 6 стеков. При максимальных стеках вы наносите дополнительные 10% истинного урона. Для стрелков, магов и саппортов эффект снижен вдвое.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/war-axe-no-bg.png',
        full_description: 'Боевой Топор — ключевой предмет для бойцов в затяжных боях. Накапливает атаку с каждым ударом и наносит истинный урон при полных стеках.'
    },
    {
        id: 15,
        name: 'Копье Небес',
        type: 'Атака',
        price: 1500,
        stats: { adaptive_attack: 60, movement_speed: 15 },
        passive: {
            name: 'Смертоносность',
            description: 'Казнит врагов с HP ниже 4%. За каждое убийство вы получаете 10 стеков (каждый стек увеличивает порог казни на 0.1%). При смерти теряется 30% стеков. Максимум: 80 стеков (порог 12%).'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/sky-piercer.png',
        full_description: 'Копье Небес — снежбол-предмет. Позволяет казнить врагов с низким HP, накапливая силу с каждым убийством. Рискованный, но очень сильный при удачной игре.'
    },
    {
        id: 16,
        name: 'Губительный Рык',
        type: 'Атака',
        price: 2060,
        stats: { physical_attack: 60 },
        passive: {
            name: 'Бронебойщик',
            description: '+30% физического пробивания. Дополнительно даёт 0.125% пробивания за каждое очко физической защиты врага (максимум +40%).'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/malefic-roar-no-bg.png',
        full_description: 'Губительный Рык — лучший предмет против танков. Пробивает физическую защиту и становится тем эффективнее, чем выше защита врага.'
    },
    {
        id: 17,
        name: 'Губительный Пулемет',
        type: 'Атака',
        price: 2120,
        stats: { physical_attack: 40, attack_speed: 20 },
        passive: {
            name: 'Бронебойщик',
            description: '+30% физического пробивания. Энергия малефика: увеличивает дальность базовой атаки на 12% и даёт +10% скорости передвижения при попадании.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/malefic-gun-no-bg.png',
        full_description: 'Губительный Пулемет — идеален для стрелков. Даёт пробивание, увеличенную дальность атаки и скорость передвижения при попадании.'
    },

    // ===== 2. МАГИЯ (Magic) =====
    {
        id: 18,
        name: 'Кровавые Крылья',
        type: 'Магия',
        price: 2100,
        stats: { magic_power: 90 },
        passive: {
            name: 'Страж',
            description: 'Даёт щит, равный 800 + 100% от общей магической силы. Пока щит активен, вы получаете +30 скорости передвижения. При разрушении щита даёт +150 скорости передвижения на 1 секунду.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/blood-wings-no-bg.png',
        full_description: 'Кровавые Крылья — мощный магический предмет с защитным щитом. Чем выше магическая сила, тем прочнее щит. Также даёт бонус к скорости передвижения.'
    },
    {
        id: 19,
        name: 'Часы Судьбы',
        type: 'Магия',
        price: 2030,
        stats: { magic_power: 45, hp: 400, mana: 400, cdr: 10 },
        passive: {
            name: 'Судьба',
            description: 'Каждые 30 секунд даёт +30 HP и +5 магической силы (до 10 раз). Дар: при HP или мане ниже 50% восстанавливает 15% от максимума за 3 секунды. Перезарядка: 60 секунд.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/clock-of-destiny-no-bg.png',
        full_description: 'Часы Судьбы — усиливаются со временем. Накапливают здоровье и магическую силу, а также восстанавливают ресурсы при падении ниже 50%.'
    },
    {
        id: 20,
        name: 'Священный Кристалл',
        type: 'Магия',
        price: 3000,
        stats: { magic_power: 100 },
        passive: {
            name: 'Таинственный',
            description: 'Увеличивает магическую силу на 21–35% в зависимости от уровня героя.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/holy-crystal.png',
        full_description: 'Священный Кристалл — предмет с самой высокой магической силой в игре. Увеличивает её ещё и процентно, что делает его обязательным в поздней игре.'
    },
    {
        id: 21,
        name: 'Концентрированная Энергия',
        type: 'Магия',
        price: 2020,
        stats: { magic_power: 70, hp: 400, hybrid_lifesteal: 20 },
        passive: {
            name: 'Перезарядка',
            description: 'Каждый нанесённый магический урон даёт +5 магической силы (до 6 стеков). При максимальных стеках магический урон увеличивается на 12% на 5 секунд.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/concentrated-energy-no-bg.png',
        full_description: 'Концентрированная Энергия — предмет для магов, предпочитающих затяжные бои. Накапливает магическую силу с каждым попаданием и даёт мощный бафф к урону.'
    },
    {
        id: 22,
        name: 'Божественный Клинок',
        type: 'Магия',
        price: 1970,
        stats: { magic_power: 60 },
        passive: {
            name: 'Разрушитель Заклятий',
            description: '+40% магического пробивания. Дополнительно даёт 0.1% пробивания за каждое очко магической защиты врага (максимум +20%).'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/divine-glave-no-bg.png',
        full_description: 'Божественный Клинок — лучший предмет против магической защиты. Пробивает защиту и становится сильнее против защищённых целей.'
    },
    {
        id: 23,
        name: 'Гениальный Жезл',
        type: 'Магия',
        price: 2000,
        stats: { magic_power: 75, movement_speed: 5, magic_pen: 10 },
        passive: {
            name: 'Магия',
            description: 'Каждый раз, когда вы наносите магический урон, вы снижаете магическую защиту врага на 3 (+0.3 за уровень) на 2 секунды. Эффект складывается до 3 раз.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/genius-wand.png',
        full_description: 'Гениальный Жезл — снижает магическую защиту врагов с каждым попаданием, делая их более уязвимыми для последующих атак.'
    },
    {
        id: 24,
        name: 'Светящийся Жезл',
        type: 'Магия',
        price: 2150,
        stats: { magic_power: 75, hp: 400, movement_speed: 5 },
        passive: {
            name: 'Обжигать',
            description: 'Навыки поджигают цель на 3 секунды, нанося 1% от максимального HP цели как магический урон в секунду. Жизнеборец: снижает эффективность щитов и лечения на 50% на 3 секунды.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/glowing-wand.png',
        full_description: 'Светящийся Жезл — эффективен против героев с высоким HP и регенерацией. Наносит процентный урон и снижает эффективность лечения и щитов.'
    },
    {
        id: 25,
        name: 'Жезл Снежной Королевы',
        type: 'Магия',
        price: 2040,
        stats: { magic_power: 75, spell_vamp: 10, hp: 300, movement_speed: 7 },
        passive: {
            name: 'Ледяная Клетка',
            description: 'Навыки замедляют врагов на 10% на 2 секунды. Эффект складывается до 3 раз (максимум 30% замедления).'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/ice-queen-wand-no-bg-1.png',
        full_description: 'Жезл Снежной Королевы — даёт мощный контроль через замедление. С каждым навыком замедление усиливается, что эффективно против мобильных героев.'
    },
    {
        id: 26,
        name: 'Громовой Палаш',
        type: 'Магия',
        price: 2050,
        stats: { magic_power: 75, mana: 400, cdr: 10 },
        passive: {
            name: 'Резонанс',
            description: 'Каждые 6 секунд ваши навыки наносят дополнительный магический урон, равный 120% от общей магической силы, всем врагам рядом.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/lightning-truncheon.png',
        full_description: 'Громовой Палаш — наносит дополнительный магический урон по области каждые 6 секунд. Эффективен против групп врагов.'
    },
    {
        id: 27,
        name: 'Перо Небес',
        type: 'Магия',
        price: 2030,
        stats: { magic_power: 55, attack_speed: 20, physical_lifesteal: 10, cdr: 5 },
        passive: {
            name: 'Поражение',
            description: 'Базовая атака наносит дополнительные 50 (+30% магической силы) магического урона. Импульс: каждая базовая атака даёт +6% скорости атаки на 3 секунды (до 5 стеков).'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/feather-of-heaven.png',
        full_description: 'Перо Небес — гибридный предмет для магов, использующих базовые атаки. Добавляет магический урон к каждой атаке и разгоняет скорость атаки.'
    },
    {
        id: 28,
        name: 'Мимолетное Время',
        type: 'Магия',
        price: 2050,
        stats: { adaptive_attack: 30, hp: 600, cdr: 15 },
        passive: {
            name: 'Поток',
            description: 'Убийство или ассист снижают текущую перезарядку ультимейта на 30%.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/fleeting-time.png',
        full_description: 'Мимолетное Время — предмет для героев, зависящих от ультимейта. Убийства и ассисты сокращают перезарядку ульты, позволяя использовать её чаще.'
    },
    {
        id: 29,
        name: 'Зачарованный Талисман',
        type: 'Магия',
        price: 1870,
        stats: { magic_power: 50, hp: 250, cdr: 20 },
        passive: {
            name: 'Источник маны',
            description: 'Каждые 10 секунд восстанавливает 12% маны. Повышает лимит сокращения перезарядки до 45%.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/enchanted-talisman.png',
        full_description: 'Зачарованный Талисман — даёт высокое сокращение перезарядки и регенерацию маны. Позволяет спамить навыками без ограничений.'
    },
    {
        id: 30,
        name: 'Зимняя Корона',
        type: 'Магия',
        price: 1910,
        stats: { adaptive_attack: 45, hp: 400, cdr: 5 },
        passive: {
            name: 'Заморозка (активный навык)',
            description: 'Герой замерзает, становясь неуязвимым к урону и контролю на 2 секунды. Перезарядка: 100 секунд.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/winter-crown.png',
        full_description: 'Зимняя Корона — даёт активный навык для выживания. Герой становится неуязвимым на 2 секунды, но не может двигаться. Идеально для уклонения от фатальных атак.'
    },
    {
        id: 31,
        name: 'Светильник Желаний',
        type: 'Магия',
        price: 1950,
        stats: { magic_power: 75, mana: 400, cdr: 10 },
        passive: {
            name: 'Богиня-Бабочка',
            description: 'За каждые 800 нанесённого магического урона призывается Богиня-Бабочка, наносящая 8% от текущего HP врага (минимум 50 урона).'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/wishing-lantern.png',
        full_description: 'Светильник Желаний — наносит дополнительный урон в виде процента от текущего HP врага. Эффективен против танков с большим запасом здоровья.'
    },
    {
        id: 32,
        name: 'Звездная Коса',
        type: 'Магия',
        price: 2050,
        stats: { magic_power: 70, cdr: 10, hybrid_lifesteal: 8, mana_regen: 6 },
        passive: {
            name: 'Кризис',
            description: 'После использования навыка следующая базовая атака в течение 3 секунд наносит 100 (+100% магической силы) истинного урона и даёт +10% скорости передвижения на 1.5 секунды.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/Starlium-Scythe.png',
        full_description: 'Звездная Коса — предмет для магов, чередующих навыки и базовые атаки. После навыка усиливает следующую атаку истинным уроном и скоростью.'
    },

    // ===== 3. ЗАЩИТА (Defense) =====
    {
        id: 33,
        name: 'Древняя Кираса',
        type: 'Защита',
        price: 2170,
        stats: { hp: 920, physical_defense: 40, hp_regen: 4 },
        passive: {
            name: 'Отпугнуть',
            description: 'При попадании навыком врага его физическая атака снижается на 6% на 2 секунды. Эффект складывается до 3 раз.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/antique-cuirass-no-bg.png',
        full_description: 'Древняя Кираса — эффективна против бойцов и убийц, использующих навыки. Снижает их атаку при каждом попадании навыком.'
    },
    {
        id: 34,
        name: 'Щит Афины',
        type: 'Защита',
        price: 2150,
        stats: { hp: 900, magic_resist: 48, hp_regen: 2 },
        passive: {
            name: 'Щит',
            description: 'При получении магического урона снижает входящий магический урон на 25% на 3 секунды. Пассивный эффект перезапускается через 5 секунд после получения или нанесения урона.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/athenas-shield.png',
        full_description: 'Щит Афины — лучшая защита против магов с взрывным уроном. Снижает магический урон на 25% после первого попадания.'
    },
    {
        id: 35,
        name: 'Шипованная Броня',
        type: 'Защита',
        price: 1910,
        stats: { physical_defense: 70 },
        passive: {
            name: 'Отмщение',
            description: 'Отражает 30% входящего физического урона от базовых атак обратно атакующему и замедляет его на 15% на 1 секунду. Снижает критический урон на 20%.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/blade_amor-2.png',
        full_description: 'Шипованная Броня — эффективна против стрелков и героев с базовыми атаками. Отражает урон и снижает критический урон.'
    },
    {
        id: 36,
        name: 'Господство Льда',
        type: 'Защита',
        price: 2010,
        stats: { physical_defense: 40, magic_defense: 40, movement_speed: 5 },
        passive: {
            name: 'Крепостной Щит',
            description: 'За каждого врага в радиусе 5 единиц даёт +8 физической и магической защиты (до 40). Жизнеборец: снижает эффективность щитов и лечения врагов на 60% при атаке по вам.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/dominance_ice-no-bg-us.png',
        full_description: 'Господство Льда — универсальная защита против физического и магического урона. Накапливает защиту от врагов рядом и снижает их лечение/щиты.'
    },
    {
        id: 37,
        name: 'Бессмертие',
        type: 'Защита',
        price: 2120,
        stats: { hp: 800, physical_defense: 40 },
        passive: {
            name: 'Бессмертие',
            description: 'При получении смертельного урона воскресает через 2 секунды с 15% HP и щитом. Перезарядка: 180 секунд.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/immortality.png',
        full_description: 'Бессмертие — даёт второй шанс в бою. Воскрешает героя с частью здоровья и щитом, что часто переворачивает сражение.'
    },
    {
        id: 38,
        name: 'Проклятый Шлем',
        type: 'Защита',
        price: 1910,
        stats: { hp: 1200, magic_resist: 20 },
        passive: {
            name: 'Горящая Душа',
            description: 'Наносит 1.2% от максимального HP как магический урон в секунду врагам рядом. Каждый эффект Горящей Души снижает гибридную защиту цели на 3 на 3 секунды (до 3 раз).'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/cursed-helmet-no-bg.png',
        full_description: 'Проклятый Шлем — наносит урон врагам рядом, основанный на здоровье владельца. Снижает защиту целей, что полезно в затяжных боях.'
    },
    {
        id: 39,
        name: 'Шлем Стража',
        type: 'Защита',
        price: 2500,
        stats: { hp: 1550, hp_regen: 20 },
        passive: {
            name: 'Восстановление',
            description: 'Восстанавливает 2.5% HP в секунду вне боя. При получении урона пассивный эффект отключается на 5 секунд. При получении более 500 урона за один раз избыточный урон снижается.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/Guardian-helmet-no-bg.png',
        full_description: 'Шлем Стража — даёт огромное здоровье и регенерацию вне боя. Позволяет быстро восстанавливаться после схваток.'
    },
    {
        id: 40,
        name: 'Крылья Королевы',
        type: 'Защита',
        price: 2120,
        stats: { adaptive_attack: 40, hp: 600, cdr: 10, spell_vamp: 10 },
        passive: {
            name: 'Демонизация',
            description: 'При HP ниже 40% даёт 30% снижения урона на 3 секунды и сокращает перезарядку всех навыков на 2 секунды. Перезарядка: 60 секунд.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/queens-wings-no-bg.png',
        full_description: 'Крылья Королевы — предмет для бойцов, сочетающий атаку и защиту. При низком HP даёт снижение урона и ускорение перезарядки.'
    },
    {
        id: 41,
        name: 'Оракул',
        type: 'Защита',
        price: 2060,
        stats: { hp: 850, physical_defense: 20, magic_defense: 20, cdr: 10 },
        passive: {
            name: 'Благословение',
            description: 'Увеличивает эффективность щитов и лечения на 30%.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/oracle.png',
        full_description: 'Оракул — усиливает все щиты и лечение на 30%. Идеален для героев с собственным восстановлением или щитами.'
    },
    {
        id: 42,
        name: 'Сияющая Броня',
        type: 'Защита',
        price: 2000,
        stats: { magic_resist: 40, hp: 950, hp_regen: 12 },
        passive: {
            name: 'Святое Благословение',
            description: 'При получении магического урона даёт +5 магической защиты (+1 за уровень) на 5 секунд (до 6 раз). Можно получить один стек каждые 0.4 секунды.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/Radiant-Amor.png',
        full_description: 'Сияющая Броня — эффективна против магов с постоянным уроном. Накапливает магическую защиту с каждым попаданием.'
    },
    {
        id: 43,
        name: 'Пояс Грома',
        type: 'Защита',
        price: 2100,
        stats: { physical_defense: 15, magic_defense: 15, movement_speed: 20, hp: 800 },
        passive: {
            name: 'Громовой Удар',
            description: 'Каждые 4 секунды следующая базовая атака наносит дополнительный истинный урон, зависящий от гибридной защиты, и замедляет цель на 99% на 0.5 секунды. Каждое попадание даёт +1 гибридной защиты.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/thunder-belt-no-bg.png',
        full_description: 'Пояс Грома — даёт защиту, скорость и дополнительный урон с замедлением. Накапливает защиту с каждой атакой.'
    },
    {
        id: 44,
        name: 'Карающий Наплечник',
        type: 'Защита',
        price: 2100,
        stats: { hp: 900, physical_defense: 40 },
        passive: {
            name: 'Наказание',
            description: 'При получении урона снижает скорость атаки и лимит скорости атаки атакующего до 75% на 2 секунды. Искупление: при HP ниже 30% восстанавливает 20% HP за 2 секунды. Перезарядка: 60 секунд.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2025/11/chastise-pauldron.png',
        full_description: 'Карающий Наплечник — новый защитный предмет, заменяющий Сумеречную Броню. Снижает скорость атаки врагов и даёт экстренное восстановление.'
    },
    {
        id: 45,
        name: 'Сумеречная Броня',
        type: 'Защита',
        price: 2160,
        stats: { hp: 1200, mana: 400 },
        passive: {
            name: 'Неповиновение',
            description: 'Полученный физический урон не превысит 900 ед. (перезарядка 4 секунды).'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/Twilight-armor-no-bg.png',
        full_description: 'Сумеречная Броня — защищает от взрывного физического урона. Ограничивает урон за один удар 900 единицами.'
    },

    // ===== 4. ПЕРЕДВИЖЕНИЕ (Movement) =====
    {
        id: 46,
        name: 'Ботинки',
        type: 'Передвижение',
        price: 250,
        stats: { movement_speed: 20 },
        passive: null,
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/arcane-boots.png',
        full_description: 'Базовые ботинки. Дают +20 к скорости передвижения. Используются для создания улучшенной обуви.'
    },
    {
        id: 47,
        name: 'Сапоги Воина',
        type: 'Передвижение',
        price: 690,
        stats: { physical_defense: 22, movement_speed: 40 },
        passive: { name: 'Стойкость', description: 'Увеличивает физическую защиту.' },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/warrior-boots.png',
        full_description: 'Сапоги Воина — дают физическую защиту. Выбор против команд с сильным физическим уроном.'
    },
    {
        id: 48,
        name: 'Прочные Сапоги',
        type: 'Передвижение',
        price: 690,
        stats: { magic_resist: 22, movement_speed: 40 },
        passive: { name: 'Упорство', description: 'Увеличивает магическую защиту.' },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/tough-boots.png',
        full_description: 'Прочные Сапоги — дают магическую защиту. Выбор против команд с сильным магическим уроном.'
    },
    {
        id: 49,
        name: 'Сапоги Заклинателя',
        type: 'Передвижение',
        price: 720,
        stats: { movement_speed: 40, magic_power: 15, magic_pen: 10 },
        passive: null,
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/arcane-boots.png',
        full_description: 'Сапоги Заклинателя — дают магическую силу и проникновение. Идеальны для магов.'
    },
    {
        id: 50,
        name: 'Ботинки Демона',
        type: 'Передвижение',
        price: 720,
        stats: { movement_speed: 40 },
        passive: { name: 'Мистика', description: 'Убийство героя или миньона восстанавливает ману.' },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/demon-boots.png',
        full_description: 'Ботинки Демона — восстанавливают ману за убийства. Выбор для героев с высоким потреблением маны.'
    },
    {
        id: 51,
        name: 'Магические Ботинки',
        type: 'Передвижение',
        price: 720,
        stats: { movement_speed: 40, cdr: 10 },
        passive: null,
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/magic-boots.png',
        full_description: 'Магические Ботинки — дают сокращение перезарядки. Универсальный выбор для героев, зависящих от навыков.'
    },
    {
        id: 52,
        name: 'Быстрые Сапоги',
        type: 'Передвижение',
        price: 850,
        stats: { movement_speed: 65 },
        passive: { name: 'Скорость', description: 'Дают высокую скорость передвижения вне боя.' },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/rapid-boots.png',
        full_description: 'Быстрые Сапоги — дают максимальную скорость вне боя. Идеальны для быстрого перемещения по карте.'
    },
    {
        id: 53,
        name: 'Сапоги Скорости',
        type: 'Передвижение',
        price: 750,
        stats: { movement_speed: 20, attack_speed: 15 },
        passive: null,
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/swift-boots.png',
        full_description: 'Сапоги Скорости — дают прибавку к скорости атаки. Выбор для героев, зависящих от скорости атаки.'
    },

    // ===== 5. ПОДДЕРЖКА (Support) =====
    {
        id: 54,
        name: 'Сосуд Оазиса',
        type: 'Поддержка',
        price: 1850,
        stats: { magic_power: 60, hp: 300, cdr: 10, heal_effect: 12 },
        passive: {
            name: 'Благословение',
            description: 'При использовании лечения или щита на союзника с HP ниже 35% даёт щит на 3 секунды и сокращает перезарядку навыка на 2 секунды.'
        },
        image: 'https://mlbbcentral.com/wp-content/uploads/2024/12/flask-of-oasis.png',
        full_description: 'Сосуд Оазиса — обязательный предмет для саппортов. Увеличивает эффективность лечения и щитов, а также даёт дополнительный щит в критический момент.'
    }
];

// Функция для получения предмета по id
function getItemById(id) {
    return itemsData.find(item => item.id === id);
}