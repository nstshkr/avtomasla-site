// Транслитерация для имён файлов
const translitMap = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z",
  и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r",
  с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh",
  щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya"
};

function slugifyBrand(str) {
  return str
    .toLowerCase()
    .split("")
    .map((ch) => (translitMap[ch] !== undefined ? translitMap[ch] : ch))
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Официальные домены (оставлены как резерв, если локальное фото ещё не добавлено)
const BRAND_DOMAINS = {
  "LUKOIL": "lukoil.ru",
  "GENERAL MOTORS": "gm.com",
  "ZIC": "zic.co.kr",
  "TOYOTA": "toyota.ru",
  "SINTEC": "sintec-oil.ru",
  "Hyundai-KIA": "kia.ru",
  "NISSAN": "nissan.ru",
  "S-Oil": "s-oil.com",
  "FORD": "ford.ru",
  "BMW": "bmw.ru",
  "Mobil": "mobil.ru",
  "Rosneft": "rosneft.ru",
  "VAG": "volkswagen.ru",
  "ELF": "totalenergies.ru",
  "LIQUI MOLY": "liqui-moly.ru",
  "Shell": "shell.ru",
  "TotalEnergies": "totalenergies.ru",
  "Gazpromneft": "gazprom-neft.ru",
  "MERCEDES-BENZ": "mercedes-benz.ru",
  "Castrol": "castrol.ru",
  "MITSUBISHI": "mitsubishi-motors.ru",
  "FUCHS": "fuchs.com",
  "IDEMITSU": "idemitsu.com",
  "MAZDA": "mazda.ru",
  "SRS": "srs-oil.ru",
  "ARAL": "aral.com",
  "NOMAD LUBRICANTS": "nomad-lubricants.com",
  "Motorex": "motorex.com",
  "MANNOL": "mannol.com",
  "PENTOLUB": "pentolub.ru",
  "TAIF Lubricants": "taif-lubricants.ru",
  "EUROREPAR": "eurorepar.com",
  "Pentosin": "pentosin.com",
  "TATNEFT": "tatneft.ru",
  "NOVONOL": "novonol.ru",
  "Everest": "everest-oil.ru",
  "Swag": "swag.ru",
  "UNIL": "unil-oil.ru",
  "BP": "bp.com",
  "SUBARU": "subaru.ru",
  "Хадо": "xado.ru",
  "FQ": "fq-oil.ru",
  "Taneco": "taneco.ru",
  // Фильтры
  "MANN": "mann-filter.ru",
  "Bosch": "bosch.ru",
  "Filtron": "filtron.eu",
  "Mahle": "mahle.com",
  // Жидкости и автотовары
  "Антифризы": "coolstream.ru",
  "Тормозные жидкости": "rosdot.ru",
  "Смазки": "lukoil.ru",
  "Автохимия": "lavr.ru",
  "Щётки и аксессуары": "bosch.ru"
};

const BRAND_DATA = [
  {
    brand: "LUKOIL",
    brandImage: "images/brands/lukoil.jpg",
    shortDesc: "Моторные масла ЛУКОЙЛ: синтетика и полусинтетика, разные фасовки.",
    variants: [
      { name: "GENESIS ARMORTECH", type: "Синтетика", viscosities: "0W-20, 0W-30, 5W-30, 5W-40", approvals: "API SP/SN, ACEA A3/B4, C3", desc: "Флагманская линейка (JP, FD, HK, SQ, GC, CN, DX1, DPF/GPF, DIESEL). Фасовка: 1 л, 4 л." },
      { name: "GENESIS UNIVERSAL", type: "Полусинтетика", viscosities: "5W-30, 5W-40, 10W-40", approvals: "API SN/CF, ACEA A3/B4", desc: "Универсальная линейка. Фасовка: 1 л, 4 л." },
      { name: "LUXESYNTHETIC", type: "Синтетика", viscosities: "0W-20, 5W-30, 5W-40", approvals: "API SN/CF, ACEA A3/B4", desc: "Синтетика для повседневной эксплуатации. Фасовка: 1 л, 4 л." },
      { name: "LUXESEMI-SYNTHETIC", type: "Полусинтетика", viscosities: "5W-40, 10W-40", approvals: "API SL/CF, ACEA A3/B3", desc: "Доступная полусинтетика. Фасовка: 1 л, 4 л, 5 л." },
      { name: "SUPERSEMI-SYNTHETIC", type: "Полусинтетика", viscosities: "5W-40, 10W-40", approvals: "API SL/CF", desc: "Популярная полусинтетика. Фасовка: 1 л, 4 л, 5 л." },
      { name: "AVANGARD / AVANTGARDE ULTRA", type: "Полусинтетика", viscosities: "10W-40", approvals: "API CF-4/SG", desc: "Для коммерческого транспорта и больших объёмов. Фасовка: 20 л." }
    ]
  },
  {
    brand: "GENERAL MOTORS",
    brandImage: "images/brands/general-motors.jpg",
    shortDesc: "Оригинальные моторные масла General Motors (GM).",
    variants: [
      { name: "Dexos 2", type: "Синтетика", viscosities: "5W-30", approvals: "dexos2", desc: "Оригинальное синтетическое масло для двигателей GM. Фасовка: 1 л, 4 л, 5 л." }
    ]
  },
  {
    brand: "ZIC",
    brandImage: "images/brands/zic.jpg",
    shortDesc: "Моторные масла ZIC (Южная Корея): синтетика и полусинтетика.",
    variants: [
      { name: "X9 / X9 FE / X9 LS / X9 LS DIESEL", type: "Синтетика", viscosities: "5W-30, 5W-40", approvals: "API SP/SN, ACEA C2/C3", desc: "Синтетические масла для бензиновых и дизельных двигателей. Фасовка: 1 л, 4 л." },
      { name: "TOP / TOP LS", type: "Синтетика", viscosities: "0W-20, 5W-30, 5W-40", approvals: "API SP, ACEA C3", desc: "Масла премиального класса. Фасовка: 1 л, 4 л." },
      { name: "X7 / X7 LS / X7 Diesel", type: "Синтетика", viscosities: "5W-30, 5W-40, 10W-40", approvals: "API SN/CF, ACEA A3/B4", desc: "Практичные синтетические масла. Фасовка: 1 л, 4 л, 6 л." },
      { name: "X5", type: "Полусинтетика", viscosities: "10W-40", approvals: "API SL/CF", desc: "Полусинтетическое масло. Фасовка: 1 л, 4 л." },
      { name: "ZERO", type: "Синтетика", viscosities: "0W-20", approvals: "API SP", desc: "Энергосберегающее масло. Фасовка: 4 л." }
    ]
  },
  {
    brand: "TOYOTA",
    brandImage: "images/brands/toyota.jpg",
    shortDesc: "Оригинальные моторные масла TOYOTA.",
    variants: [
      { name: "MOTOR OIL SP / SP GF-6A / SN", type: "Синтетика", viscosities: "0W-20, 5W-30, 5W-40", approvals: "API SP, ILSAC GF-6A", desc: "Оригинальные масла Toyota. Фасовка: 1 л, 4 л." },
      { name: "FUEL ECONOMY", type: "Синтетика", viscosities: "5W-30", approvals: "API SN/SP", desc: "Энергосберегающее масло. Фасовка: 1 л, 5 л." },
      { name: "ENGINE OIL", type: "Синтетика", viscosities: "5W-40", approvals: "API SN", desc: "Универсальное синтетическое масло. Фасовка: 5 л." },
      { name: "Premium Economy Fuel", type: "Синтетика", viscosities: "5W-30", approvals: "API SN/SP", desc: "Практичное масло для повседневных поездок. Фасовка: 5 л." }
    ]
  },
  {
    brand: "SINTEC",
    brandImage: "images/brands/sintec.jpg",
    shortDesc: "Моторные масла SINTEC: синтетика и полусинтетика.",
    variants: [
      { name: "Platinum 7000", type: "Синтетика", viscosities: "5W-30, 5W-40", approvals: "ACEA A3/B4, A5/B5, API SL/CF, SN/CF", desc: "Синтетические масла. Фасовка: 1 л, 4 л, 5 л." },
      { name: "Premium 9000", type: "Синтетика", viscosities: "5W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Универсальное синтетическое масло. Фасовка: 4 л." },
      { name: "Super 3000", type: "Полусинтетика", viscosities: "10W-40", approvals: "API SG/CD", desc: "Полусинтетика для авто с большим пробегом. Фасовка: 1 л, 4 л." }
    ]
  },
  {
    brand: "Hyundai-KIA",
    brandImage: "images/brands/hyundai-kia.jpg",
    shortDesc: "Оригинальные моторные масла Hyundai / KIA.",
    variants: [
      { name: "Turbo SYN Gasoline", type: "Синтетика", viscosities: "5W-30", approvals: "API SN/SP", desc: "Для турбированных бензиновых двигателей. Фасовка: 1 л, 4 л." },
      { name: "Premium DPF Diesel / Premium LS Diesel", type: "Синтетика / Полусинтетика", viscosities: "5W-30", approvals: "ACEA C2/C3, API SN/CF", desc: "Для дизелей с сажевым фильтром. Фасовка: 1 л, 6 л." },
      { name: "Super Extra Gasoline", type: "Полусинтетика", viscosities: "5W-30", approvals: "API SL/CF", desc: "Полусинтетика для бензиновых двигателей. Фасовка: 1 л, 4 л." }
    ]
  },
  {
    brand: "NISSAN",
    brandImage: "images/brands/nissan.jpg",
    shortDesc: "Оригинальные моторные масла NISSAN.",
    variants: [
      { name: "Motor Oil", type: "Синтетика", viscosities: "5W-40", approvals: "API SN/CF", desc: "Оригинальное синтетическое масло Nissan. Фасовка: 1 л, 5 л." }
    ]
  },
  {
    brand: "S-Oil",
    brandImage: "images/brands/s-oil.jpg",
    shortDesc: "Моторные масла S-Oil (Южная Корея).",
    variants: [
      { name: "7 RED #9 SP", type: "Синтетика", viscosities: "0W-20, 5W-30, 5W-40", approvals: "API SP, ACEA A3/B4", desc: "Синтетические масла серии RED. Фасовка: 1 л, 4 л." },
      { name: "7 GOLD #9 A5/B5", type: "Синтетика", viscosities: "5W-30", approvals: "ACEA A5/B5, API SN", desc: "Энергосберегающее синтетическое масло. Фасовка: 1 л, 4 л." },
      { name: "7 GOLD #9 A3/B4", type: "Синтетика", viscosities: "5W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Синтетическое масло. Фасовка: 4 л." },
      { name: "Gold #9 C5", type: "Синтетика", viscosities: "0W-20", approvals: "ACEA C5, API SP", desc: "Малозольное энергосберегающее масло. Фасовка: 4 л." }
    ]
  },
  {
    brand: "FORD",
    brandImage: "images/brands/ford.jpg",
    shortDesc: "Оригинальные моторные масла FORD.",
    variants: [
      { name: "MOTORCRAFT A5", type: "Синтетика", viscosities: "5W-30", approvals: "ACEA A5/B5, API SN", desc: "Оригинальное масло Ford Motorcraft. Фасовка: 1 л, 5 л." },
      { name: "Formula F", type: "Синтетика", viscosities: "5W-30", approvals: "API SN, ACEA A1/B1", desc: "Синтетическое масло для двигателей Ford. Фасовка: 5 л." }
    ]
  },
  {
    brand: "BMW",
    brandImage: "images/brands/bmw.jpg",
    shortDesc: "Оригинальные моторные масла BMW TwinPower Turbo.",
    variants: [
      { name: "TwinPower Turbo Longlife-04", type: "Синтетика", viscosities: "5W-30", approvals: "BMW Longlife-04, ACEA C3", desc: "Оригинальное масло для современных двигателей BMW. Фасовка: 1 л." },
      { name: "TwinPower Turbo Longlife-01", type: "Синтетика", viscosities: "5W-30", approvals: "BMW Longlife-01, ACEA A3/B4", desc: "Оригинальное синтетическое масло BMW. Фасовка: 1 л." }
    ]
  },
  {
    brand: "Mobil",
    brandImage: "images/brands/mobil.jpg",
    shortDesc: "Моторные масла Mobil: синтетика премиум-класса.",
    variants: [
      { name: "Mobil 1 ESP", type: "Синтетика", viscosities: "5W-30", approvals: "ACEA C2/C3, API SP, MB 229.51, VW 504/507", desc: "Флагманская синтетика с низкой зольностью. Фасовка: 1 л, 4 л, 5 л." },
      { name: "Super 3000 X1", type: "Синтетика", viscosities: "5W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Синтетическое масло. Фасовка: 1 л, 4 л." },
      { name: "Super 3000 X1 Formula FE", type: "Синтетика", viscosities: "5W-30", approvals: "ACEA C2, API SN", desc: "Энергосберегающее синтетическое масло. Фасовка: 1 л, 4 л." }
    ]
  },
  {
    brand: "Rosneft",
    brandImage: "images/brands/rosneft.jpg",
    shortDesc: "Моторные масла Роснефть (Rosneft Magnum).",
    variants: [
      { name: "Magnum Ultratec", type: "Синтетика", viscosities: "5W-40", approvals: "API SN/CF, ACEA A3/B4", desc: "Синтетическое масло. Фасовка: 1 л, 4 л." },
      { name: "Magnum Maximum", type: "Полусинтетика", viscosities: "10W-40", approvals: "API SL/CF, ACEA A3/B3", desc: "Полусинтетическое масло. Фасовка: 1 л, 4 л." },
      { name: "Magnum Maxtec", type: "Полусинтетика", viscosities: "10W-40", approvals: "API SL/CF", desc: "Практичное полусинтетическое масло. Фасовка: 4 л." }
    ]
  },
  {
    brand: "VAG",
    brandImage: "images/brands/vag.jpg",
    shortDesc: "Оригинальные моторные масла VAG (VW / Audi / Skoda / Seat).",
    variants: [
      { name: "LongLife III FE", type: "Синтетика", viscosities: "0W-30", approvals: "VW 504.00/507.00", desc: "Малозольное энергосберегающее масло. Фасовка: 1 л, 5 л." },
      { name: "LongLife III", type: "Синтетика", viscosities: "5W-30", approvals: "VW 504.00/507.00", desc: "Оригинальное синтетическое масло VAG. Фасовка: 5 л." },
      { name: "LongLife IV FE", type: "Синтетика", viscosities: "0W-20", approvals: "VW 508.00/509.00", desc: "Сверхмаловязкое масло для новых двигателей. Фасовка: 1 л." },
      { name: "Special G", type: "Синтетика", viscosities: "5W-40", approvals: "VW 502.00/505.00", desc: "Синтетическое масло. Фасовка: 5 л." }
    ]
  },
  {
    brand: "ELF",
    brandImage: "images/brands/elf.jpg",
    shortDesc: "Моторные масла ELF (TotalEnergies).",
    variants: [
      { name: "EVOLUTION 900 SXR", type: "Синтетика", viscosities: "5W-30, 5W-40", approvals: "ACEA A3/B4, C3, API SN/CF", desc: "Популярная линейка синтетики. Фасовка: 1 л, 4 л, 5 л." },
      { name: "Evolution 900 NF", type: "Синтетика", viscosities: "5W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Синтетическое масло. Фасовка: 4 л, 5 л." },
      { name: "Evolution FULLTECH FE", type: "Синтетика", viscosities: "5W-30", approvals: "ACEA C2, API SN", desc: "Энергосберегающее масло. Фасовка: 5 л." }
    ]
  },
  {
    brand: "LIQUI MOLY",
    brandImage: "images/brands/liqui-moly.jpg",
    shortDesc: "Немецкие моторные масла LIQUI MOLY.",
    variants: [
      { name: "Molygen New Generation", type: "Синтетика", viscosities: "5W-30, 5W-40", approvals: "API SP/SN, ACEA C3", desc: "Синтетика с антифрикционным пакетом Molygen. Фасовка: 1 л, 4 л, 5 л." },
      { name: "Top Tec 4200 / 4600", type: "Синтетика", viscosities: "5W-30", approvals: "ACEA C3, MB 229.51, BMW LL-04, VW 504/507", desc: "Синтетика с расширенными допусками. Фасовка: 4 л, 5 л." },
      { name: "Optimal Synth", type: "Синтетика", viscosities: "5W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Универсальное синтетическое масло. Фасовка: 4 л." },
      { name: "Special Tec AA", type: "Синтетика", viscosities: "5W-30", approvals: "API SP/SN, ILSAC GF-6A", desc: "Для азиатских и американских авто. Фасовка: 4 л, 5 л." }
    ]
  },
  {
    brand: "Shell",
    brandImage: "images/brands/shell.jpg",
    shortDesc: "Моторные масла Shell Helix: синтетика и полусинтетика.",
    variants: [
      { name: "Helix Ultra / Ultra SP / Ultra ECT C3", type: "Синтетика", viscosities: "5W-30, 5W-40", approvals: "ACEA A3/B4, C2/C3, API SP", desc: "Флагманская синтетика Shell. Фасовка: 1 л, 4 л." },
      { name: "Helix HX8", type: "Синтетика", viscosities: "5W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Синтетическое масло для повседневной эксплуатации. Фасовка: 4 л." },
      { name: "Helix HX7", type: "Полусинтетика", viscosities: "10W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Полусинтетическое масло. Фасовка: 4 л." }
    ]
  },
  {
    brand: "TotalEnergies",
    brandImage: "images/brands/totalenergies.jpg",
    shortDesc: "Моторные масла TotalEnergies (QUARTZ).",
    variants: [
      { name: "QUARTZ INEO ECS", type: "Синтетика", viscosities: "5W-30", approvals: "ACEA C2, API SN", desc: "Малозольное энергосберегающее масло. Фасовка: 1 л, 4 л, 5 л." },
      { name: "QUARTZ 9000 ENERGY / QUARTZ 9000", type: "Синтетика", viscosities: "5W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Универсальная синтетика. Фасовка: 4 л, 5 л." },
      { name: "QUARTZ 9000 FUTURE NFC / HKR", type: "Синтетика", viscosities: "5W-30", approvals: "ACEA A5/B5, C2, API SN", desc: "Энергосберегающая синтетика. Фасовка: 4 л, 5 л." }
    ]
  },
  {
    brand: "Gazpromneft",
    brandImage: "images/brands/gazpromneft.jpg",
    shortDesc: "Моторные масла Газпромнефть.",
    variants: [
      { name: "Premium N", type: "Синтетика", viscosities: "5W-40", approvals: "API SN/CF, ACEA A3/B4", desc: "Синтетическое масло. Фасовка: 1 л, 4 л." },
      { name: "Premium A5B5", type: "Синтетика", viscosities: "5W-30", approvals: "ACEA A5/B5, API SL/CF", desc: "Энергосберегающее синтетическое масло. Фасовка: 4 л." },
      { name: "Super", type: "Полусинтетика", viscosities: "10W-40", approvals: "API SL/CF, ACEA A3/B3", desc: "Полусинтетическое масло. Фасовка: 1 л, 4 л." }
    ]
  },
  {
    brand: "MERCEDES-BENZ",
    brandImage: "images/brands/mercedes-benz.jpg",
    shortDesc: "Оригинальные моторные масла MERCEDES-BENZ.",
    variants: [
      { name: "StarParts Engine Oil 5W-40 MB 229.5", type: "Синтетика", viscosities: "5W-40", approvals: "MB 229.5", desc: "Оригинальное синтетическое масло. Фасовка: 1 л, 5 л." },
      { name: "Genuine MB 229.52", type: "Синтетика", viscosities: "5W-30", approvals: "MB 229.52", desc: "Для современных двигателей с DPF. Фасовка: 5 л." }
    ]
  },
  {
    brand: "Castrol",
    brandImage: "images/brands/castrol.jpg",
    shortDesc: "Моторные масла Castrol.",
    variants: [
      { name: "EDGE LL", type: "Синтетика", viscosities: "5W-30", approvals: "ACEA C3, API SN, VW 504/507, BMW LL-04", desc: "Синтетическое масло с длинным интервалом замены. Фасовка: 4 л." }
    ]
  },
  {
    brand: "MITSUBISHI",
    brandImage: "images/brands/mitsubishi.jpg",
    shortDesc: "Оригинальные моторные масла MITSUBISHI.",
    variants: [
      { name: "ENGINE OIL API SP", type: "Синтетика", viscosities: "5W-30", approvals: "API SP", desc: "Оригинальное синтетическое масло. Фасовка: 4 л." }
    ]
  },
  {
    brand: "FUCHS",
    brandImage: "images/brands/fuchs.jpg",
    shortDesc: "Моторные масла FUCHS (TITAN).",
    variants: [
      { name: "TITAN GT1 PRO C-3", type: "Синтетика", viscosities: "5W-30", approvals: "ACEA C3, API SN, VW 504/507, BMW LL-04, MB 229.51", desc: "Синтетическое масло с расширенными допусками. Фасовка: 5 л." },
      { name: "TITAN Supersyn", type: "Синтетика", viscosities: "0W-40, 5W-30, 5W-40", approvals: "ACEA A3/B4, API SN, MB 229.5, VW 502/505", desc: "Синтетические масла с экономией топлива." },
      { name: "TITAN SYN MC", type: "Полусинтетика", viscosities: "10W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Полусинтетическое масло." }
    ]
  },
  {
    brand: "IDEMITSU",
    brandImage: "images/brands/idemitsu.jpg",
    shortDesc: "Моторные масла IDEMITSU (Япония).",
    variants: [
      { name: "SN/GF-5 Fully-Synthetic", type: "Синтетика", viscosities: "5W-30", approvals: "API SN, ILSAC GF-5", desc: "Полностью синтетическое масло. Фасовка: 4 л." }
    ]
  },
  {
    brand: "MAZDA",
    brandImage: "images/brands/mazda.jpg",
    shortDesc: "Оригинальные моторные масла MAZDA.",
    variants: [
      { name: "Original oil Ultra", type: "Синтетика", viscosities: "5W-30", approvals: "API SN, ILSAC GF-5", desc: "Оригинальное синтетическое масло. Фасовка: 5 л." }
    ]
  },
  {
    brand: "SRS",
    brandImage: "images/brands/srs.jpg",
    shortDesc: "Моторные масла SRS: синтетика и полусинтетика с европейскими допусками.",
    variants: [
      { name: "SRS Viva 1", type: "Синтетика", viscosities: "5W-30, 5W-40", approvals: "API SN/CF, ACEA A3/B4", desc: "Синтетические масла для современных двигателей." },
      { name: "SRS Multi-Rekord", type: "Полусинтетика", viscosities: "10W-40, 15W-40", approvals: "API SL/CF, ACEA A3/B3", desc: "Универсальные масла." }
    ]
  },
  {
    brand: "ARAL",
    brandImage: "images/brands/aral.jpg",
    shortDesc: "Немецкие моторные масла ARAL.",
    variants: [
      { name: "Aral SuperTronic", type: "Синтетика", viscosities: "0W-40, 5W-30, 5W-40", approvals: "ACEA C2/C3, API SN/CF, MB 229.51, VW 502/505, BMW LL-04", desc: "Полностью синтетические масла." },
      { name: "Aral HighTronic", type: "Синтетика", viscosities: "5W-30, 5W-40", approvals: "ACEA A3/B4, API SN/CF, MB 229.3/229.5", desc: "Синтетика для бензиновых и дизельных двигателей." },
      { name: "Aral BlueTronic", type: "Полусинтетика", viscosities: "10W-40", approvals: "ACEA A3/B4, API SL/CF", desc: "Полусинтетическое масло." }
    ]
  },
  {
    brand: "NOMAD LUBRICANTS",
    brandImage: "images/brands/nomad-lubricants.jpg",
    shortDesc: "Моторные масла NOMAD Lubricants.",
    variants: [
      { name: "NOMAD NOVO 7000", type: "Полусинтетика", viscosities: "10W-40", approvals: "API SL/CF", desc: "Полусинтетическое масло для бензиновых и дизельных двигателей." }
    ]
  },
  {
    brand: "Motorex",
    brandImage: "images/brands/motorex.jpg",
    shortDesc: "Швейцарские моторные масла Motorex.",
    variants: [
      { name: "MOTOREX XPERIENCE", type: "Синтетика", viscosities: "0W-30, 5W-40, 10W-60", approvals: "ACEA C3, API SN", desc: "Полностью синтетические масла высокого класса." },
      { name: "MOTOREX SELECT", type: "Синтетика", viscosities: "5W-30, 5W-40", approvals: "ACEA C3, API SN", desc: "Универсальные синтетические масла." },
      { name: "MOTOREX TOPAZ", type: "Полусинтетика", viscosities: "10W-40", approvals: "ACEA A3/B4, API SL/CF", desc: "Полусинтетические масла." }
    ]
  },
  {
    brand: "MANNOL",
    brandImage: "images/brands/mannol.jpg",
    shortDesc: "Моторные масла MANNOL.",
    variants: [
      { name: "MANNOL Elite", type: "Синтетика", viscosities: "5W-40", approvals: "ACEA A3/B4, API SN/CF", desc: "Универсальное синтетическое масло с эстерами." },
      { name: "MANNOL Classic", type: "Полусинтетика", viscosities: "10W-40", approvals: "ACEA A3/B4, API SL/CF", desc: "Полусинтетическое масло." }
    ]
  },
  {
    brand: "PENTOLUB",
    brandImage: "images/brands/pentolub.jpg",
    shortDesc: "Моторные масла PENTOLUB.",
    variants: null
  },
  {
    brand: "TAIF Lubricants",
    brandImage: "images/brands/taif-lubricants.jpg",
    shortDesc: "Моторные масла TAIF Lubricants.",
    variants: null
  },
  {
    brand: "EUROREPAR",
    brandImage: "images/brands/eurorepar.jpg",
    shortDesc: "Моторные масла EUROREPAR.",
    variants: null
  },
  {
    brand: "Pentosin",
    brandImage: "images/brands/pentosin.jpg",
    shortDesc: "Моторные масла Pentosin.",
    variants: null
  },
  {
    brand: "TATNEFT",
    brandImage: "images/brands/tatneft.jpg",
    shortDesc: "Моторные масла ТАТНЕФТЬ.",
    variants: null
  },
  {
    brand: "NOVONOL",
    brandImage: "images/brands/novonol.jpg",
    shortDesc: "Моторные масла NOVONOL.",
    variants: null
  },
  {
    brand: "Everest",
    brandImage: "images/brands/everest.jpg",
    shortDesc: "Моторные масла Everest.",
    variants: null
  },
  {
    brand: "Swag",
    brandImage: "images/brands/swag.jpg",
    shortDesc: "Моторные масла Swag.",
    variants: null
  },
  {
    brand: "UNIL",
    brandImage: "images/brands/unil.jpg",
    shortDesc: "Моторные масла UNIL.",
    variants: null
  },
  {
    brand: "BP",
    brandImage: "images/brands/bp.jpg",
    shortDesc: "Моторные масла BP.",
    variants: null
  },
  {
    brand: "SUBARU",
    brandImage: "images/brands/subaru.jpg",
    shortDesc: "Оригинальные моторные масла SUBARU.",
    variants: null
  },
  {
    brand: "Хадо",
    brandImage: "images/brands/hado.jpg",
    shortDesc: "Моторные масла Хадо (XADO).",
    variants: null
  },
  {
    brand: "FQ",
    brandImage: "images/brands/fq.jpg",
    shortDesc: "Моторные масла FQ.",
    variants: null
  },
  {
    brand: "Taneco",
    brandImage: "images/brands/taneco.jpg",
    shortDesc: "Моторные масла Taneco.",
    variants: null
  }
];

const DEFAULT_VARIANTS = [
  { name: "Синтетические масла", type: "Синтетика", viscosities: "0W-20, 5W-30, 5W-40", approvals: "API SP, ACEA C3", desc: "Полностью синтетические моторные масла для современных двигателей." },
  { name: "Полусинтетические масла", type: "Полусинтетика", viscosities: "5W-30, 10W-40", approvals: "API SN, ACEA A3/B4", desc: "Полусинтетические моторные масла для повседневной эксплуатации." },
  { name: "Минеральные масла", type: "Минеральное", viscosities: "15W-40, 20W-50", approvals: "API SL/CF", desc: "Минеральные моторные масла для автомобилей с большим пробегом." }
];

const PRODUCTS = BRAND_DATA.map((item, index) => {
  const brandSlug = slugifyBrand(item.brand);
  const variantsSource = item.variants && item.variants.length ? item.variants : DEFAULT_VARIANTS;

  const variants = variantsSource.map((v, vIdx) => ({
    ...v,
    image: v.image || `images/oils/oil-${brandSlug}-${vIdx + 1}.jpg`
  }));

  return {
    id: index + 1,
    category: "oil",
    categoryName: "Моторные масла",
    brand: item.brand,
    brandImage: item.brandImage || `images/brands/${brandSlug}.jpg`,
    image: `images/oils/oil-${brandSlug}-1.jpg`,
    shortDesc: item.shortDesc,
    variants
  };
});

const FILTER_BRANDS = [
  {
    id: 101,
    category: "filter",
    categoryName: "Фильтры",
    brand: "MANN",
    brandImage: "images/brands/mann.jpg",
    image: "images/oils/filter-mann-1.jpg",
    shortDesc: "Фильтры MANN и качественные аналоги для ТО.",
    specs: "Типы: масляные, воздушные, салонные, топливные. Большой выбор типоразмеров."
  },
  {
    id: 102,
    category: "filter",
    categoryName: "Фильтры",
    brand: "Bosch",
    brandImage: "images/brands/bosch.jpg",
    image: "images/oils/filter-bosch-1.jpg",
    shortDesc: "Фильтры Bosch для планового технического обслуживания.",
    specs: "Типы: масляные, воздушные, салонные. Широкий выбор размеров."
  },
  {
    id: 103,
    category: "filter",
    categoryName: "Фильтры",
    brand: "Filtron",
    brandImage: "images/brands/filtron.jpg",
    image: "images/oils/filter-filtron-1.jpg",
    shortDesc: "Фильтры Filtron для технического обслуживания.",
    specs: "Типы: масляные, воздушные, салонные, топливные."
  },
  {
    id: 104,
    category: "filter",
    categoryName: "Фильтры",
    brand: "Mahle",
    brandImage: "images/brands/mahle.jpg",
    image: "images/oils/filter-mahle-1.jpg",
    shortDesc: "Фильтры Mahle премиального качества.",
    specs: "Типы: масляные, воздушные, салонные."
  }
];

const LIQUID_BRANDS = [
  {
    id: 201,
    category: "liquid",
    categoryName: "Жидкости и смазки",
    brand: "Антифризы",
    brandImage: "images/brands/antifrizy.jpg",
    image: "images/oils/liquid-antifreeze-1.jpg",
    shortDesc: "Охлаждающие жидкости для системы охлаждения двигателя.",
    specs: "Классы: G11, G12, G12+ (зелёные, синие, красные/розовые). Фасовка: 1 л, 5 л."
  },
  {
    id: 202,
    category: "liquid",
    categoryName: "Жидкости и смазки",
    brand: "Тормозные жидкости",
    brandImage: "images/brands/tormoznye-zhidkosti.jpg",
    image: "images/oils/liquid-brake-1.jpg",
    shortDesc: "Тормозные жидкости для легковых автомобилей.",
    specs: "Классы: DOT-4 и другие. Фасовка: 0,5 л, 1 л."
  },
  {
    id: 203,
    category: "liquid",
    categoryName: "Жидкости и смазки",
    brand: "Смазки",
    brandImage: "images/brands/smazki.jpg",
    image: "images/oils/liquid-grease-1.jpg",
    shortDesc: "Пластичные смазки и средства для обслуживания узлов.",
    specs: "Виды: литиевые, силиконовые, универсальные. Фасовка: тубы, банки, аэрозоли."
  }
];

const MISC_BRANDS = [
  {
    id: 301,
    category: "misc",
    categoryName: "Автотовары и аксессуары",
    brand: "Автохимия",
    brandImage: "images/brands/avtohimiya.jpg",
    image: "images/oils/misc-chem-1.jpg",
    shortDesc: "Очистители, присадки и средства для ухода за автомобилем.",
    specs: "Категории: очистители, присадки, средства для салона и кузова."
  },
  {
    id: 302,
    category: "misc",
    categoryName: "Автотовары и аксессуары",
    brand: "Щётки и аксессуары",
    brandImage: "images/brands/shchetki-i-aksessuary.jpg",
    image: "images/oils/misc-accessories-1.jpg",
    shortDesc: "Аксессуары для повседневной эксплуатации автомобиля.",
    specs: "Щётки стеклоочистителя разных размеров, крепёж, расходные элементы."
  }
];

const ALL_PRODUCTS = [...PRODUCTS, ...FILTER_BRANDS, ...LIQUID_BRANDS, ...MISC_BRANDS];

const POPULAR_BRANDS = ["LUKOIL", "ZIC", "TOYOTA", "Mobil", "Shell", "Castrol", "LIQUI MOLY", "MANN"];