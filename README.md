# MAIR · Концепт редизайна сайта (эскиз)

Статический эскиз нового корпоративного сайта mair.by —
40 HTML-страниц, собранных на базе брендбука **«Фирменный стиль MAIR»**
(палитра `#2B3774` / `#DD5D21`, логотип, condensed-типографика).

## Опубликованный эскиз

**GitHub Pages:** https://maxxxer.github.io/mair-concept/
**Репозиторий:** https://github.com/Maxxxer/mair-concept

## Как открыть локально

```
http://127.0.0.1:8081/
```

Перезапуск при необходимости:

```
d:/Mair.by/php/php.exe -S 127.0.0.1:8081 -t d:/Mair.by/design-concepts
```

## Страницы (40)

**Главная и каталог**
- `index.html` — главная (10 секций: hero, лента комплектующих, продукция, преимущества, производство, экология, кейсы, дилеры, статьи, CTA)
- `catalog.html` — каталог оборудования (10 направлений)

**Категории (10)**
- `category-chillery.html` — чиллеры
- `category-heatpumps.html` — тепловые насосы
- `category-refrigerators.html` — холодильные агрегаты
- `category-heatexchangers.html` — теплообменники
- `category-co2.html` — системы на CO2
- `category-ccu.html` — компрессорно-конденсаторные блоки
- `category-kondensatory.html` — конденсаторы
- `category-hydraulic.html` — гидромодули
- `category-cp.html` — пульты управления
- `category-split.html` — сплит-системы

**Карточки товаров (14)**
`product-chiller-aw`, `product-chiller-ww`, `product-chiller-free`,
`product-hp-ww`, `product-hp-aw`, `product-ag-piston`, `product-ag-scroll`,
`product-heatexchanger`, `product-ccu`, `product-kondensator`,
`product-pult`, `product-gidromodul`, `product-co2`, `product-split`

**Компания и сервис (8)**
`about.html`, `projects.html`, `dealers.html`, `downloads.html`,
`contacts.html`, `reviews.html`, `certificates.html`, `privacy.html`

**Блог и статьи (6)**
`blog.html` + 5 материалов:
`article-chiller-selection.html`, `article-co2-vs-freon.html`,
`article-heat-pumps.html`, `article-co2-trend.html`, `article-eco-production.html`

## Структура проекта

```
design-concepts/
├── *.html                  — 40 страниц (общая шапка, топбар, футер, мобильное меню)
├── DESIGN_PROPOSAL.md      — разбор референсов + концепция + токены
├── README.md
└── assets/
    ├── css/
    │   ├── tokens.css      — палитра брендбука, шрифты, шкала отступов
    │   ├── base.css        — сброс, типографика, кнопки, reveal-анимации
    │   ├── header.css      — топбар, шапка, выпадающий каталог, мобильный drawer
    │   ├── hero.css        — первый экран главной
    │   ├── catalog.css     — лента комплектующих, сетка каталога, карточки товаров
    │   ├── sections.css    — преимущества, производство, экология, кейсы, партнёры
    │   ├── footer.css      — футер и контактный блок
    │   └── pages.css       — внутренние страницы: page-hero, хлебные крошки, prose,
    │                         таблицы, spec-list, product, FAQ, форма, отзывы, блог
    ├── js/main.js          — липкая шапка, мобильное меню, валидация форм, reveal
    ├── fonts/              — Oswald + Manrope (self-hosted, woff2)
    ├── docs/               — каталог MAIR 2026 (PDF)
    └── img/
        ├── hero-bg.jpg, eco-band.jpg, engineers.jpg
        ├── logo/           — логотипы MAIR (синий и белый из брендбука)
        ├── catalog/        — изображения направлений каталога
        ├── goods/          — фото оборудования для карточек товаров
        ├── about/          — фото для страниц «О заводе», «Референсы», «Скачать»
        ├── case/           — изображения реализованных объектов
        ├── partners/       — логотипы поставщиков (обрезка полей, 128×44)
        ├── product/        — фото каталога с текущего сайта
        └── favicon.ico
```

## Что важно знать

- **Цвета** взяты из брендбука: `#2B3774` (синий), `#DD5D21` (оранжевый),
  `#D9DADA` (серый), `#8A203C` (бордо).
- **Шрифт:** в брендбуке — Bebas Neue PRO (лицензионный). В эскизе он заменён
  на **Oswald** — ближайший бесплатный condensed с кириллицей; для прода
  подключается лицензионный файл Bebas Neue PRO.
- **Формы** (главная и страница «Контакты») без отправки на сервер: клиентская
  валидация обязательных полей, сообщение об успехе, сброс формы.
- **Контент** — с действующего mair.by: тексты разделов, характеристики,
  телефоны, адреса, отзывы, сертификаты, статьи. Дублей и вымышленных
  данных нет; там, где данных на сайте нет (модельные таблицы), блок не строится.
- **Изображения** товаров/каталога — реальные, с текущего `mair.by`;
  фоны hero / eco / dealers — сгенерированы.
- **Навигация**: все внутренние ссылки ведут на существующие страницы
  (проверено скриптом `tmp_check_assets.py`: битых ссылок и отсутствующих
  изображений — 0).
- **Адаптив**: страницы проверены на 1440 px и 390 px — горизонтального
  переполнения нет, мобильное меню открывается/закрывается, таблицы
  переносятся по строкам.

## Проверка

```
python tmp_check_assets.py          # битые ссылки и отсутствующие файлы
node tmp_shots_pages.mjs            # скриншоты + проверка переполнения/ошибок
