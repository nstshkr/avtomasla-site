// Список товаров для витрины.
// Чтобы добавить или изменить товар — просто отредактируйте этот массив.
// image: можно указать ссылку на фото или локальный путь "images/xxx.jpg".
// Список товаров для витрины
const PRODUCTS = [
  {
    id: 1,
    category: "oil",
    categoryName: "Моторные масла",
    brand: "SRS",
    title: "SRS Viva 1 SLX 5W-30",
    specs: "Синтетическое • API SL/CF • ACEA A3/B4 • 4 л",
    fit: "BMW, Mercedes-Benz, Audi, Volkswagen, Skoda",
    inStock: "В наличии",
    brands: ["SRS", "VST", "TITAN", "ZUBR"],
    image: "https://images.unsplash.com/photo-1635784063388-1e6895c7c6b1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    category: "oil",
    categoryName: "Моторные масла",
    brand: "VST",
    title: "VST 5W-30 Синтетика",
    specs: "Синтетическое • API SP • ACEA C3 • 4 л",
    fit: "Универсальное, подбор по допускам авто",
    inStock: "В наличии",
    brands: ["VST", "SRS", "TITAN", "EUROSTAR"],
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    category: "oil",
    categoryName: "Моторные масла",
    brand: "TITAN",
    title: "TITAN Multigrade 10W-40",
    specs: "Полусинтетика • 5 л • API SN/CF",
    fit: "Lada, Kia, Hyundai, Renault, Chevrolet",
    inStock: "В наличии",
    brands: ["TITAN", "SRS", "VST", "HAGEN"],
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    category: "filter",
    categoryName: "Фильтры",
    brand: "MANN / Аналоги",
    title: "Масляный фильтр (подбор по авто)",
    specs: "Оригинальные и качественные аналоги",
    fit: "Подберём точно под марку, модель и двигатель",
    inStock: "Уточняйте по телефону",
    brands: ["MANN", "Bosch", "Filtron", "Mahle"],
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    category: "filter",
    categoryName: "Фильтры",
    brand: "Воздушные / Салонные",
    title: "Фильтры воздушные и салонные",
    specs: "Угольные и обычные • Большой выбор",
    fit: "Подбор по каталогу для большинства марок",
    inStock: "В наличии",
    brands: ["MANN", "Bosch", "Filtron", "Febi"],
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    category: "battery",
    categoryName: "Аккумуляторы",
    brand: "VST / ZUBR / Varta",
    title: "Автомобильные аккумуляторы",
    specs: "От 55 до 100 А/ч • Обратная и прямая полярность",
    fit: "Подбор по объёму двигателя и размерам",
    inStock: "В наличии",
    brands: ["VST", "ZUBR", "Varta", "EUROSTAR"],
    image: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    category: "chem",
    categoryName: "Автохимия и жидкости",
    brand: "Антифризы / Тормозные",
    title: "Незамерзающая жидкость и автохимия",
    specs: "Стеклоомыватель −20°C / −30°C • Антифризы • Тормозные жидкости",
    fit: "Для любых автомобилей",
    inStock: "В наличии",
    brands: ["Lavr", "Hi-Gear", "Sonax", "Felix"],
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    category: "chem",
    categoryName: "Автохимия и жидкости",
    brand: "Смазки и присадки",
    title: "Смазки, очистители, присадки",
    specs: "Для ТО, тормозной системы и ухода за авто",
    fit: "Универсально",
    inStock: "В наличии",
    brands: ["Lavr", "Hi-Gear", "Sonax", "Grass"],
    image: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=600&q=80"
  }
];

// Список брендов для бегущей строки
const BRANDS = [
  "SRS", "VST", "TITAN", "ZUBR", "EUROSTAR", "Varta", "HAGEN",
  "Mann-Filter", "Bosch", "Filtron", "Mahle", "Febi", "Goodwill",
  "Mobil", "Castrol", "Shell", "Liqui Moly", "Total", "Elf",
  "Rosneft Magnum", "Lukoil Genesis", "G-Energy", "Татнефть",
  "Akkom", "Mutlu", "Topla", "Bars", "Зверь", "Tubor", "Tyumen Battery",
  "Lavr", "Hi-Gear", "Sonax", "Grass", "Fenom", "Felix", "Hugo", "Turtle Wax", "Runway"
];

// Подробное описание брендов (для карточки товара)
const BRAND_DETAILS = {
  "SRS": {
    country: "Германия",
    desc: "Синтетические и полусинтетические масла с допусками ведущих автопроизводителей.",
    approvals: "API SP, ACEA C3, MB 229.51, BMW LL-04, VW 504.00/507.00",
    cars: "BMW, Mercedes-Benz, Audi, Volkswagen, Skoda, Porsche",
    volumes: "1 л, 4 л, 5 л, 20 л"
  },
  "VST": {
    country: "Европа / РФ",
    desc: "Популярные моторные масла и аккумуляторы с хорошим соотношением цены и качества.",
    approvals: "API SN/SP, ACEA A3/B4, C3",
    cars: "Kia, Hyundai, Lada, Renault, Toyota, Nissan",
    volumes: "1 л, 4 л, 5 л"
  },
  "TITAN": {
    country: "Германия",
    desc: "Надёжные масла для повседневной эксплуатации, в том числе для больших пробегов.",
    approvals: "API SN/CF, ACEA A3/B4",
    cars: "Lada, Kia, Hyundai, Renault, Chevrolet, Mitsubishi",
    volumes: "1 л, 4 л, 5 л"
  },
  "ZUBR": {
    country: "Россия",
    desc: "Аккумуляторы и масла для суровых условий эксплуатации.",
    approvals: "API SL/CF, ACEA A3/B3",
    cars: "Lada, УАЗ, ГАЗ, Kia, Hyundai, Renault",
    volumes: "4 л, 5 л; АКБ 55–100 А/ч"
  },
  "EUROSTAR": {
    country: "Европа",
    desc: "Бренд моторных масел и АКБ для европейских и азиатских автомобилей.",
    approvals: "API SN, ACEA C3",
    cars: "Volkswagen, Skoda, Ford, Renault, Kia",
    volumes: "1 л, 4 л, 5 л"
  },
  "Varta": {
    country: "Германия",
    desc: "Оригинальные аккумуляторные батареи с высоким пусковым током.",
    approvals: "EN 50342-1",
    cars: "Практически все марки легковых авто (подбор по типоразмеру)",
    volumes: "55–100 А/ч"
  },
  "HAGEN": {
    country: "Европа",
    desc: "Моторные масла и автохимия для планового ТО.",
    approvals: "API SN/CF, ACEA A3/B4",
    cars: "Audi, BMW, Mercedes-Benz, Volkswagen, Skoda",
    volumes: "1 л, 4 л, 5 л"
  },
  "MANN": {
    country: "Германия",
    desc: "Оригинальные фильтры и качественные аналоги для большинства автомобилей.",
    approvals: "ISO 4548, OEM-стандарты",
    cars: "Подбор по VIN / марке, модели и двигателю",
    volumes: "Масляные, воздушные, салонные, топливные"
  },
  "Bosch": {
    country: "Германия",
    desc: "Фильтры, свечи и автохимия от всемирно известного производителя.",
    approvals: "OEM-стандарты автопроизводителей",
    cars: "Европейские, азиатские и российские авто",
    volumes: "Масляные, воздушные, салонные фильтры"
  },
  "Filtron": {
    country: "Польша",
    desc: "Качественные фильтры для технического обслуживания автомобиля.",
    approvals: "ISO/TS 16949",
    cars: "Volkswagen, Opel, Ford, Renault, Kia, Hyundai",
    volumes: "Масляные, воздушные, салонные фильтры"
  },
  "Mahle": {
    country: "Германия",
    desc: "Фильтры и детали для ТО премиального качества.",
    approvals: "OEM-стандарты",
    cars: "BMW, Mercedes-Benz, Audi, Volkswagen, Porsche",
    volumes: "Масляные, воздушные, салонные фильтры"
  },
  "Febi": {
    country: "Германия",
    desc: "Фильтры, масла и сопутствующие расходники для европейских авто.",
    approvals: "OEM-стандарты",
    cars: "BMW, Mercedes-Benz, Audi, Volkswagen, Skoda, Seat",
    volumes: "Фильтры, жидкости, крепёж"
  },
  "Lavr": {
    country: "Россия",
    desc: "Автохимия: очистители, промывки, присадки и антифризы.",
    approvals: "Стандарты автопроизводителей",
    cars: "Для любых марок автомобилей",
    volumes: "Баллоны, канистры 1–5 л"
  },
  "Hi-Gear": {
    country: "США / РФ",
    desc: "Автохимия и жидкости для ухода за двигателем и тормозной системой.",
    approvals: "API, ISO",
    cars: "Универсально",
    volumes: "0,5–5 л"
  },
  "Sonax": {
    country: "Германия",
    desc: "Автокосметика и автохимия премиум-класса.",
    approvals: "Стандарты German Auto",
    cars: "Для любых марок автомобилей",
    volumes: "0,25–5 л"
  },
  "Felix": {
    country: "Россия",
    desc: "Стеклоомывающая жидкость, антифризы и автохимия.",
    approvals: "ГОСТ / ТУ",
    cars: "Универсально",
    volumes: "1–5 л"
  },
  "Grass": {
    country: "Россия",
    desc: "Автохимия и стеклоомыватели для повседневного использования.",
    approvals: "ГОСТ / ТУ",
    cars: "Универсально",
    volumes: "1–5 л"
  }
};