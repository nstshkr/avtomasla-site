// Список товаров для витрины.
// Чтобы добавить или изменить товар — просто отредактируйте этот массив.
// image: можно указать ссылку на фото или локальный путь "images/xxx.jpg".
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
      image: "https://images.unsplash.com/photo-1635784063388-1e6895c7c6b1?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      category: "oil",
      categoryName: "Моторные масла",
      brand: "VST",
      title: "VST 560300054 5W-30",
      specs: "Стандарт 60А/ч 540A • 12V • Обратная полярность (Европа)",
      fit: "Универсальное, подбор по допускам авто",
      inStock: "В наличии",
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
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      category: "filter",
      categoryName: "Фильтры",
      brand: "MANN / Аналоги",
      title: "Масляный фильтр (подбор по авто)",
      specs: "Оригинальные и качественные аналоги",
      fit: "Подберем точно под марку, модель и двигатель",
      inStock: "Уточняйте по телефону",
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
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 6,
      category: "battery",
      categoryName: "Аккумуляторы",
      brand: "VST / ZUBR / Varta",
      title: "Автомобильные аккумуляторы",
      specs: "От 55 до 100 А/ч • Обратная и прямая полярность",
      fit: "Подбор по объему двигателя и размерам",
      inStock: "В наличии",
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