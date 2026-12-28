// Бренды моторных масел.
// Для каждого бренда указаны линейки (variants): тип масла, вязкости, допуски и описание.
// Если конкретные линейки не указаны — автоматически подставляются стандартные (синтетика / полусинтетика / минеральное).

const BRAND_DATA = [
  {
    brand: "SRS",
    shortDesc: "Моторные масла SRS: синтетика и полусинтетика с европейскими допусками.",
    variants: [
      { name: "SRS Viva 1", type: "Синтетика", viscosities: "5W-30, 5W-40", approvals: "API SN/CF, ACEA A3/B4", desc: "Синтетические масла для современных бензиновых и дизельных двигателей." },
      { name: "SRS Multi-Rekord", type: "Полусинтетика", viscosities: "10W-40, 15W-40", approvals: "API SL/CF, ACEA A3/B3", desc: "Универсальные масла для смешанных автопарков." },
      { name: "SRS Viva 1 synth racing", type: "Синтетика", viscosities: "5W-50", approvals: "API SN, ACEA A3/B4", desc: "Спортивная линейка для высоких нагрузок." }
    ]
  },
  {
    brand: "ARAL",
    shortDesc: "Немецкие моторные масла ARAL с допусками ведущих автопроизводителей.",
    variants: [
      { name: "Aral SuperTronic", type: "Синтетика", viscosities: "0W-40, 5W-30, 5W-40", approvals: "ACEA C2/C3, API SN/CF, MB 229.51, VW 502/505, BMW LL-04", desc: "Полностью синтетические масла с расширенными интервалами замены." },
      { name: "Aral HighTronic", type: "Синтетика", viscosities: "5W-30, 5W-40", approvals: "ACEA A3/B4, API SN/CF, MB 229.3/229.5, VW 502/505", desc: "Синтетика для бензиновых и дизельных двигателей." },
      { name: "Aral BlueTronic", type: "Полусинтетика", viscosities: "10W-40", approvals: "ACEA A3/B4, API SL/CF", desc: "Полусинтетическое масло для повседневной эксплуатации." }
    ]
  },
  {
    brand: "PENTOLUB",
    shortDesc: "Моторные масла PENTOLUB: синтетика и полусинтетика.",
    variants: null
  },
  {
    brand: "FUCHS",
    shortDesc: "Моторные масла FUCHS (TITAN): высокое качество и допуски OEM.",
    variants: [
      { name: "TITAN Supersyn", type: "Синтетика", viscosities: "0W-40, 5W-30, 5W-40", approvals: "ACEA A3/B4, API SN, BMW LL-01, MB 229.5, VW 502/505", desc: "Синтетические масла с экономией топлива." },
      { name: "TITAN SYN MC", type: "Полусинтетика", viscosities: "10W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Полусинтетическое масло для бензиновых и дизельных двигателей." },
      { name: "TITAN GT1", type: "Синтетика", viscosities: "0W-20, 0W-30, 5W-30", approvals: "ACEA C5/C6, API SP", desc: "Масла с низкой вязкостью для современных двигателей." }
    ]
  },
  {
    brand: "NOMAD LUBRICANTS",
    shortDesc: "Моторные масла NOMAD Lubricants для планового обслуживания.",
    variants: [
      { name: "NOMAD NOVO 7000", type: "Полусинтетика", viscosities: "10W-40", approvals: "API SL/CF", desc: "Полусинтетическое масло для бензиновых и дизельных двигателей." }
    ]
  },
  {
    brand: "S-Oil",
    shortDesc: "Моторные масла S-Oil: синтетика и полусинтетика.",
    variants: null
  },
  {
    brand: "TAIF Lubricants",
    shortDesc: "Моторные масла TAIF Lubricants.",
    variants: null
  },
  {
    brand: "Motorex",
    shortDesc: "Швейцарские моторные масла Motorex.",
    variants: [
      { name: "MOTOREX XPERIENCE", type: "Синтетика", viscosities: "0W-30, 5W-40, 10W-60", approvals: "ACEA C3, API SN", desc: "Полностью синтетические масла высокого класса." },
      { name: "MOTOREX SELECT", type: "Синтетика", viscosities: "5W-30, 5W-40", approvals: "ACEA C3, API SN", desc: "Универсальные синтетические масла." },
      { name: "MOTOREX TOPAZ", type: "Полусинтетика", viscosities: "10W-40", approvals: "ACEA A3/B4, API SL/CF", desc: "Полусинтетические масла с оптимальным соотношением цены и качества." }
    ]
  },
  {
    brand: "EUROREPAR",
    shortDesc: "Моторные масла EUROREPAR (PSA).",
    variants: null
  },
  {
    brand: "Pentosin",
    shortDesc: "Моторные масла Pentosin: синтетика и специальные жидкости.",
    variants: null
  },
  {
    brand: "TATNEFT",
    shortDesc: "Моторные масла ТАТНЕФТЬ.",
    variants: null
  },
  {
    brand: "NOVONOL",
    shortDesc: "Моторные масла NOVONOL.",
    variants: null
  },
  {
    brand: "Everest",
    shortDesc: "Моторные масла Everest.",
    variants: null
  },
  {
    brand: "Swag",
    shortDesc: "Моторные масла Swag.",
    variants: null
  },
  {
    brand: "UNIL",
    shortDesc: "Моторные масла UNIL.",
    variants: null
  },
  {
    brand: "BP",
    shortDesc: "Моторные масла BP.",
    variants: null
  },
  {
    brand: "ELF",
    shortDesc: "Моторные масла ELF.",
    variants: null
  },
  {
    brand: "Castrol",
    shortDesc: "Моторные масла Castrol: синтетика и полусинтетика.",
    variants: null
  },
  {
    brand: "IDEMITSU",
    shortDesc: "Моторные масла IDEMITSU.",
    variants: null
  },
  {
    brand: "LIQUI MOLY",
    shortDesc: "Немецкие моторные масла LIQUI MOLY.",
    variants: [
      { name: "Synthoil High Tech", type: "Синтетика", viscosities: "5W-30, 5W-40, 5W-50", approvals: "API SM/CF, ACEA A3/B4", desc: "Полностью синтетические масла с ПАО." },
      { name: "Top Tec", type: "Синтетика", viscosities: "5W-30, 5W-40", approvals: "ACEA C3, API SN, MB 229.51", desc: "Синтетика для современных двигателей с сажевыми фильтрами." },
      { name: "Optimal", type: "Полусинтетика", viscosities: "10W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Полусинтетическое масло для повседневной эксплуатации." }
    ]
  },
  {
    brand: "MANNOL",
    shortDesc: "Моторные масла MANNOL: большой выбор линеек.",
    variants: [
      { name: "MANNOL Elite", type: "Синтетика", viscosities: "5W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Универсальное синтетическое масло с эстерами." },
      { name: "MANNOL Legend + Ester", type: "Синтетика", viscosities: "0W-40", approvals: "ACEA A3/B4, API SN", desc: "Синтетика с добавлением эстеров." },
      { name: "MANNOL Classic", type: "Полусинтетика", viscosities: "10W-40", approvals: "ACEA A3/B4, API SL/CF", desc: "Полусинтетическое масло для бензиновых и дизельных двигателей." }
    ]
  },
  {
    brand: "Mobil",
    shortDesc: "Моторные масла Mobil: синтетика и полусинтетика.",
    variants: null
  },
  {
    brand: "Shell",
    shortDesc: "Моторные масла Shell: Helix Ultra, HX8 и другие.",
    variants: null
  },
  {
    brand: "TotalEnergies",
    shortDesc: "Моторные масла TotalEnergies (TOTAL, ELF).",
    variants: null
  },
  {
    brand: "ZIC",
    shortDesc: "Моторные масла ZIC (Южная Корея).",
    variants: null
  },
  {
    brand: "BMW",
    shortDesc: "Оригинальные моторные масла BMW.",
    variants: null
  },
  {
    brand: "FORD",
    shortDesc: "Оригинальные моторные масла FORD.",
    variants: null
  },
  {
    brand: "GENERAL MOTORS",
    shortDesc: "Оригинальные моторные масла GENERAL MOTORS (GM).",
    variants: null
  },
  {
    brand: "Hyundai-KIA",
    shortDesc: "Оригинальные моторные масла Hyundai / KIA.",
    variants: null
  },
  {
    brand: "MAZDA",
    shortDesc: "Оригинальные моторные масла MAZDA.",
    variants: null
  },
  {
    brand: "MERCEDES-BENZ",
    shortDesc: "Оригинальные моторные масла MERCEDES-BENZ.",
    variants: null
  },
  {
    brand: "MITSUBISHI",
    shortDesc: "Оригинальные моторные масла MITSUBISHI.",
    variants: null
  },
  {
    brand: "NISSAN",
    shortDesc: "Оригинальные моторные масла NISSAN.",
    variants: null
  },
  {
    brand: "TOYOTA",
    shortDesc: "Оригинальные моторные масла TOYOTA.",
    variants: null
  },
  {
    brand: "SUBARU",
    shortDesc: "Оригинальные моторные масла SUBARU.",
    variants: null
  },
  {
    brand: "VAG",
    shortDesc: "Оригинальные моторные масла VAG (VW / Audi / Skoda / Seat).",
    variants: null
  },
  {
    brand: "Gazpromneft",
    shortDesc: "Моторные масла Газпромнефть.",
    variants: null
  },
  {
    brand: "LUKOIL",
    shortDesc: "Моторные масла ЛУКОЙЛ.",
    variants: null
  },
  {
    brand: "Rosneft",
    shortDesc: "Моторные масла Роснефть.",
    variants: null
  },
  {
    brand: "Хадо",
    shortDesc: "Моторные масла Хадо (XADO).",
    variants: null
  },
  {
    brand: "SINTEC",
    shortDesc: "Моторные масла SINTEC.",
    variants: null
  },
  {
    brand: "FQ",
    shortDesc: "Моторные масла FQ.",
    variants: null
  },
  {
    brand: "Taneco",
    shortDesc: "Моторные масла Taneco (Татнефть).",
    variants: null
  }
];

const DEFAULT_VARIANTS = [
  { name: "Синтетические масла", type: "Синтетика", viscosities: "0W-20, 5W-30, 5W-40", approvals: "API SP, ACEA C3", desc: "Полностью синтетические моторные масла для современных двигателей." },
  { name: "Полусинтетические масла", type: "Полусинтетика", viscosities: "5W-30, 10W-40", approvals: "API SN, ACEA A3/B4", desc: "Полусинтетические моторные масла для повседневной эксплуатации." },
  { name: "Минеральные масла", type: "Минеральное", viscosities: "15W-40, 20W-50", approvals: "API SL/CF", desc: "Минеральные моторные масла для автомобилей с большим пробегом." }
];

const PRODUCTS = BRAND_DATA.map((item, index) => ({
  id: index + 1,
  category: "oil",
  categoryName: "Моторные масла",
  brand: item.brand,
  image: `images/oil-${item.brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`,
  shortDesc: item.shortDesc,
  variants: item.variants && item.variants.length ? item.variants : DEFAULT_VARIANTS
}));

// Фильтры (карточки брендов)
const FILTER_BRANDS = [
  {
    id: 101,
    category: "filter",
    categoryName: "Фильтры",
    brand: "MANN",
    image: "images/filter-mann.jpg",
    shortDesc: "Фильтры MANN и качественные аналоги для технического обслуживания.",
    specs: "Типы: масляные, воздушные, салонные, топливные. Большой выбор типоразмеров."
  },
  {
    id: 102,
    category: "filter",
    categoryName: "Фильтры",
    brand: "Bosch",
    image: "images/filter-bosch.jpg",
    shortDesc: "Фильтры Bosch для планового технического обслуживания.",
    specs: "Типы: масляные, воздушные, салонные. Широкий выбор размеров."
  },
  {
    id: 103,
    category: "filter",
    categoryName: "Фильтры",
    brand: "Filtron",
    image: "images/filter-filtron.jpg",
    shortDesc: "Фильтры Filtron для технического обслуживания автомобиля.",
    specs: "Типы: масляные, воздушные, салонные, топливные."
  },
  {
    id: 104,
    category: "filter",
    categoryName: "Фильтры",
    brand: "Mahle",
    image: "images/filter-mahle.jpg",
    shortDesc: "Фильтры Mahle премиального качества.",
    specs: "Типы: масляные, воздушные, салонные."
  }
];

// Жидкости и смазки
const LIQUID_BRANDS = [
  {
    id: 201,
    category: "liquid",
    categoryName: "Жидкости и смазки",
    brand: "Антифризы",
    image: "images/liquid-antifreeze.jpg",
    shortDesc: "Охлаждающие жидкости для системы охлаждения двигателя.",
    specs: "Классы: G11, G12, G12+ (зелёные, синие, красные/розовые). Фасовка: 1 л, 5 л."
  },
  {
    id: 202,
    category: "liquid",
    categoryName: "Жидкости и смазки",
    brand: "Тормозные жидкости",
    image: "images/liquid-brake.jpg",
    shortDesc: "Тормозные жидкости для легковых автомобилей.",
    specs: "Классы: DOT-4 и другие. Фасовка: 0,5 л, 1 л."
  },
  {
    id: 203,
    category: "liquid",
    categoryName: "Жидкости и смазки",
    brand: "Смазки",
    image: "images/liquid-grease.jpg",
    shortDesc: "Пластичные смазки и средства для обслуживания узлов.",
    specs: "Виды: литиевые, силиконовые, универсальные. Фасовка: тубы, банки, аэрозоли."
  }
];

// Автотовары и аксессуары
const MISC_BRANDS = [
  {
    id: 301,
    category: "misc",
    categoryName: "Автотовары и аксессуары",
    brand: "Автохимия",
    image: "images/misc-chem.jpg",
    shortDesc: "Очистители, присадки и средства для ухода за автомобилем.",
    specs: "Категории: очистители, присадки, средства для салона и кузова."
  },
  {
    id: 302,
    category: "misc",
    categoryName: "Автотовары и аксессуары",
    brand: "Щётки и аксессуары",
    image: "images/misc-accessories.jpg",
    shortDesc: "Аксессуары для повседневной эксплуатации автомобиля.",
    specs: "Щётки стеклоочистителя разных размеров, крепёж, расходные элементы."
  }
];

// Объединяем всё в один массив для рендера
const ALL_PRODUCTS = [
  ...PRODUCTS,
  ...FILTER_BRANDS,
  ...LIQUID_BRANDS,
  ...MISC_BRANDS
];