// ============================================================
// spells.js – данные о боевых заклинаниях MLBB
// Иконки взяты из mlbb-stats.ru/spells (собраны скриптом)
// ============================================================

const spellsData = [
    {
        id: 1,
        name: 'Прибытие',
        nameEn: 'Arrival',
        icon: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_e4c101cdf5311dc1ce58bd8385c1c478.png',
        unlockLevel: 1,
        cooldown: 75,
        description: 'Телепорт на дальнее расстояние\n\nПосле 3 сек. подготовки телепортирует к указанной союзной башне, базе, миньону или ловушке, после чего даётся 60% доп. скорости передвижения (спадает за 3 сек.). Если подготовка отменена или прервана, будет восполнено 30 сек. перезарядки заклинания.',
        effect: 'Телепорт к союзной башне, базе или миньону',
        type: 'Стратегия',
        bestFor: ['Сплит-пушеры', 'Бойцы'],
        notes: 'Идеально для давления на линии и быстрого перемещения по карте.'
    },
    {
        id: 2,
        name: 'Отмщение',
        nameEn: 'Vengeance',
        icon: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_b9bccc6a8b4634cf64ef2829d72dba85.png',
        unlockLevel: 1,
        cooldown: 60,
        description: 'Отражение урона\n\nНа 3 сек. даёт 35% снижения урона и при каждом получении урона наносит атакующему 25% от полученного урона (до снижения) в виде магического урона.',
        effect: 'Снижение урона и отражение части урона атакующему',
        type: 'Защита',
        bestFor: ['Танки', 'Бойцы'],
        notes: 'Отражается только прямой урон. Не отражает отражённый урон.'
    },
    {
        id: 3,
        name: 'Очищение',
        nameEn: 'Purify',
        icon: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_d4fefd7da2cc6c1e6ddf41d788176e98.png',
        unlockLevel: 1,
        cooldown: 90,
        description: 'Снятие контроля\n\nСнимает все дебаффы (кроме подавления) и даёт иммунитет к контролю и 15% скорости передвижения на 1.2 сек.',
        effect: 'Снимает контроль и даёт иммунитет на 1.2 сек.',
        type: 'Защита',
        bestFor: ['Убийцы', 'Стрелки', 'Герои без даш-навыков'],
        notes: 'Не снимает подавление (Suppression). Не работает против корней от Королевского призыва Минситтара.'
    },
    {
        id: 4,
        name: 'Кара',
        nameEn: 'Execute',
        icon: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_f0ac7e581a9686198cdcff4918cd6dae.png',
        unlockLevel: 1,
        cooldown: 90,
        description: 'Добивание\n\nНаносит вражескому герою чистый урон 100 (+10×уровень героя) + 13% от его потерянного HP в виде чистого урона. Игнорирует щиты. Если цель убита этим умением, перезарядка снижается на 40%.',
        effect: 'Добивающий урон, игнорирует щиты',
        type: 'Атака',
        bestFor: ['Убийцы', 'Бойцы'],
        notes: 'Идеально для добивания. Есть индикатор, когда цель можно убить.'
    },
    {
        id: 5,
        name: 'Огненный выстрел',
        nameEn: 'Flameshot',
        icon: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_a2d0e62185a90ed78b530f15bc27549d.png',
        unlockLevel: 1,
        cooldown: 50,
        description: 'Дальний урон + отталкивание\n\nСтреляет огненным выстрелом в выбранном направлении, отбрасывает врагов рядом и наносит 200 (+0.5 от общей маг. силы) — 680 (+170% от общей маг. силы) маг. урона (зависит от дистанции полёта) первому вражескому герою или крипу на пути.',
        effect: 'Дальний магический урон с отталкиванием',
        type: 'Атака',
        bestFor: ['Маги', 'Стрелки'],
        notes: 'Универсальное заклинание: и для атаки, и для защиты.'
    },
    {
        id: 6,
        name: 'Вспышка',
        nameEn: 'Flicker',
        icon: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_ab75dcf8db18518977621399c260ea44.png',
        unlockLevel: 1,
        cooldown: 120,
        description: 'Короткий рывок\n\nСовершает короткий рывок на фиксированную дистанцию в выбранном направлении и даёт +5 (+1×уровень героя) физ. и маг. защиты на 1 сек.',
        effect: 'Блинк на небольшое расстояние',
        type: 'Мобильность',
        bestFor: ['Все роли', 'особенно уязвимые герои'],
        notes: 'Самое популярное заклинание. Не прерывает анимацию большинства навыков.'
    },
    {
        id: 7,
        name: 'Исцеление',
        nameEn: 'Revitalize',
        icon: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_3377a32a4db8d4009b37cfdbe29ed586.png',
        unlockLevel: 1,
        cooldown: 120,
        description: 'Лечение области\n\nПризывает Источник исцеления вокруг героя на 4 сек., восстанавливая 2.5% макс. HP каждые 0.4 сек. союзным героям в зоне (включая себя) и увеличивая получаемые эффекты щитов и восст. HP на 20% (эффект не стакается).',
        effect: 'Областное лечение и усиление щитов',
        type: 'Поддержка',
        bestFor: ['Поддержка', 'Танки'],
        notes: 'Можно использовать под контролем. Эффекты от нескольких источников складываются.'
    },
    {
        id: 8,
        name: 'Спринт',
        nameEn: 'Sprint',
        icon: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_d8e877b4f4c6cac4467fdd2ae6ba61a0.png',
        unlockLevel: 1,
        cooldown: 70,
        description: 'Ускорение\n\nДаёт 50% доп. скорости передвижения и иммунитет к замедлениям на 6 сек.',
        effect: 'Увеличение скорости и иммунитет к замедлениям',
        type: 'Мобильность',
        bestFor: ['Маги', 'Стрелки без даша', 'Поддержка'],
        notes: 'Не даёт иммунитет к подавлению и удержанию.'
    },
    {
        id: 9,
        name: 'Оцепенение',
        nameEn: 'Petrify',
        icon: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_33a462bb35fc71817ecd8017ea4fea1d.png',
        unlockLevel: 1,
        cooldown: 90,
        description: 'Оглушение области\n\nНаносит 100 (+15×уровень героя) маг. урона врагам рядом, обращает их в камень на 0.8 сек. и замедляет на 50% ещё на 0.8 сек.',
        effect: 'Областное оглушение и замедление',
        type: 'Контроль',
        bestFor: ['Бойцы', 'Танки', 'Поддержка'],
        notes: 'Сильный контроль на ближней дистанции. Прерывает навыки врагов.'
    },
    {
        id: 10,
        name: 'Щит',
        nameEn: 'Aegis',
        icon: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_673b9e3969e25204fe65e424845b1fcc.png',
        unlockLevel: 1,
        cooldown: 75,
        description: 'Щит\n\nДаёт щит 750 (+90×уровень героя) на 5 сек.',
        effect: 'Щит, поглощающий урон',
        type: 'Защита',
        bestFor: ['Стрелки', 'Маги', 'Поддержка'],
        notes: 'Можно использовать под контролем. Спасает от взрывного урона.'
    },
    {
        id: 11,
        name: 'Возмездие',
        nameEn: 'Retribution',
        icon: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2cd084a2661c121c347facb060a80377.png',
        unlockLevel: 1,
        cooldown: 35,
        description: 'Урон по крипам\n\nНаносит 520 (+80×уровень героя) чистого урона крипу или миньону.\nПассивка: +60% награды за крипов и -40% урона от базовых крипов. Также даёт +15% снижения урона в союзном лесу в первые 2 мин. Нельзя делить награду от миньонов с союзными героями первые 5 мин.\nБлагословение: Накопи 5 убийств крипов, героев или ассистов чтобы улучшить умение согласно Благословению лесных ботинок.',
        effect: 'Урон по крипам и пассивные бонусы в лесу',
        type: 'Лес',
        bestFor: ['Лесники', 'Убийцы'],
        notes: 'Обязательное заклинание для покупки лесной обуви.'
    },
    {
        id: 12,
        name: 'Вдохновение',
        nameEn: 'Inspire',
        icon: 'https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_f9116e3da94ac115e66a5097ff9fd224.png',
        unlockLevel: 1,
        cooldown: 60,
        description: 'Усиление атаки\n\nУвеличивает скорость атаки до 1.5 р. и предел скорости атаки до 500% для базовых атак в течение 5 сек. Базовые атаки также игнорируют 8 (+1×Уровень героя) гибридной защиты цели и восстанавливают 60 (+15% общей физической атаки) (+10% общей магической силы) HP при попадании.',
        effect: 'Увеличение скорости атаки и пробивание защиты',
        type: 'Атака',
        bestFor: ['Стрелки', 'Бойцы с быстрыми атаками'],
        notes: 'Усиленные атаки расходуются даже на навыки, считающиеся базовыми атаками.'
    }
];

// ===== ДОПОЛНИТЕЛЬНЫЕ ИЗОБРАЖЕНИЯ (все собранные) =====
const extraSpellImages = [
    "https://mlbb-stats.ru/logo-512.png",
    "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_e4c101cdf5311dc1ce58bd8385c1c478.png",
    "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_b9bccc6a8b4634cf64ef2829d72dba85.png",
    "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_d4fefd7da2cc6c1e6ddf41d788176e98.png",
    "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_f0ac7e581a9686198cdcff4918cd6dae.png",
    "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_a2d0e62185a90ed78b530f15bc27549d.png",
    "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_ab75dcf8db18518977621399c260ea44.png",
    "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_3377a32a4db8d4009b37cfdbe29ed586.png",
    "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_d8e877b4f4c6cac4467fdd2ae6ba61a0.png",
    "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_33a462bb35fc71817ecd8017ea4fea1d.png",
    "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_673b9e3969e25204fe65e424845b1fcc.png",
    "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_2cd084a2661c121c347facb060a80377.png",
    "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage/100_f9116e3da94ac115e66a5097ff9fd224.png"
];

// ===== FALLBACK ИКОНКИ (на случай, если что-то не загрузится) =====
const fallbackSpellIcons = {
    'retribution': 'https://static.wikia.nocookie.net/mobile-legends/images/d/d4/Retribution.png',
    'execute': 'https://static.wikia.nocookie.net/mobile-legends/images/1/1e/Execute.png',
    'flicker': 'https://static.wikia.nocookie.net/mobile-legends/images/5/59/Flicker.png',
    'aegis': 'https://static.wikia.nocookie.net/mobile-legends/images/7/7f/Aegis.png',
    'arrival': 'https://static.wikia.nocookie.net/mobile-legends/images/5/56/Arrival.png',
    'flameshot': 'https://static.wikia.nocookie.net/mobile-legends/images/1/16/Flameshot.png',
    'inspire': 'https://static.wikia.nocookie.net/mobile-legends/images/6/6e/Inspire.png',
    'petrify': 'https://static.wikia.nocookie.net/mobile-legends/images/9/97/Petrify.png',
    'purify': 'https://static.wikia.nocookie.net/mobile-legends/images/5/5d/Purify.png',
    'revitalize': 'https://static.wikia.nocookie.net/mobile-legends/images/d/db/Revitalize.png',
    'sprint': 'https://static.wikia.nocookie.net/mobile-legends/images/4/48/Sprint.png',
    'vengeance': 'https://static.wikia.nocookie.net/mobile-legends/images/7/71/Vengeance.png'
};