# Components (AI notes)

## Logo
- Именованный экспорт `Logo`
- Текст «Михаил Петров» / файл без переключения темы
- Используется: Header

## Header
- Навигация Вариант Б: Недвижимость (dropdown) / Встречи / Инвестирование
- Desktop: daisyUI `details.dropdown` — `HeaderNavItem`; `FontSwitcher` + телефон + CTA Telegram
- Mobile: `Burger` + `MobileMenu` (шторка сверху, затемнение, крестик)
- Mobile nav: `MobileNavItem` — pills; у «Недвижимость» аккордеон подпунктов
- Mobile CTA: `FontSwitcher` (button) → Telegram → телефон (outline) → email
- Данные: `nav.constants.ts`; контакты: `contacts.constants`
- Состояние меню: хук `useMobileMenu`
- ThemeToggle удалён

## FontSwitcher
- Именованный экспорт `FontSwitcher`
- Dropdown выбора пары шрифтов (`icon` в хедере, `button` в мобильном меню)
- Пары (6): `brand` Manrope+Golos (дефолт), `classic` Cormorant+Source Sans, `modern` Montserrat+Source Sans, `soft` Raleway+Golos, `editorial` Literata+Source Sans, `book` Lora+Source Sans
- Сохранение в `localStorage` (`petrov-font`), атрибут `html[data-font]`
- Конфиг: `font.constants.ts`; логика: `fontPair.util.ts`
- Используется: Header, MobileMenu

## Burger
- Неактивный (макет Mobile 375): круг 44×44 `bg-base-200`, SVG-линии по центру
- Активный: тот же круг, крестик
- `aria-expanded`, `aria-controls`, русские `aria-label`
- Скрыт с `md:` если не `isBurgerVersion`
- Используется: Header

## MobileMenu
- Шторка Вариант Б (Mobile 375): portal в `body`, overlay + панель `rounded-b-[28px]`
- Ряд лого+крестик с теми же отступами, что шапка (`pt-4` / `px-4`); Header при открытии `invisible`
- Scroll-lock через `position: fixed` + восстановление `scrollY`
- Закрытие: крестик, затемнение, Escape, смена роута
- Состав: Logo, close, `MobileNavItem`, `FontSwitcher`, Telegram / телефон / email
- Используется: Header (только при `isOpen`)

## PageIntro
- Именованный экспорт `PageIntro`
- Заголовок + лид + опциональные breadcrumbs
- Используется: `/meetings`, `/investing`

## SectionHero
- Именованный экспорт `SectionHero`
- Общий первый экран разделов: breadcrumbs, теги (mobile/desktop), title (+ опциональный titleMobile), описание, телефон + Telegram, фото, плашка (desktop)
- Типы: `sectionHero.types.ts`
- Используется через обёртки: `CommercialHero`, `ResidentialHero`

## Commercial (страница `/commercial`)
- `CommercialHero` — обёртка `SectionHero` + `COMMERCIAL_HERO`; фото `/public/commercial-hero.png`
- `CommercialStats` — блок «Коротко» (4 факта)
- `CommercialObjects` — «С какими объектами работаю»
- `CommercialServices` — «Что мы делаем» (лид + 6 услуг)
- `CommercialProcess` — «От участка до продажи актива» (6 этапов + note)
- `CommercialProjects` — портфолио-карточки (плейсхолдеры фото; mobile: 3 + «Все проекты»)
- `CommercialFaq` — аккордеон Q&A
- Данные: `commercial.data.ts`, `commercialProjects.data.ts`, `commercial.types.ts`
- С главной переиспользуются: `Trust`, `CaseStudy`, `Clients`, `Talk` (title «Обсудим ваш объект»)
- Используется: `/commercial`

## Hero
- Именованный экспорт `Hero`
- Первый экран главной по Вариант Б (desktop 1440 / mobile 375)
- Mobile: фото → теги → заголовок → короткий текст → кнопки столбом («Позвонить», «Написать в Telegram»)
- Desktop: текст слева + фото справа, плашка CRE, кнопки в ряд (телефон + outline Telegram)
- Фото: `/public/hero-mikhail.png`
- Используется: `/` (page.tsx)

## Services
- Именованный экспорт `Services`
- Блок «Работаю с любой недвижимостью» (секция 03 Вариант Б)
- Mobile: заголовок → короткий текст → «Коммерческая недвижимость» → 5 горизонтальных карточек → кнопка «Всё о коммерческой»
- Desktop: заголовок + текст в ряд, подзаголовок + кнопка, сетка 3×2 (5 услуг + CTA «Не нашли свою задачу?» → Telegram)
- Данные: `services.data.ts`; ссылка `/commercial`
- Используется: `/` (page.tsx)

## Residential
- Именованный экспорт `Residential` — блок «04 Жилая недвижимость» на главной (Вариант Б)
- Mobile: фото сверху → тег → заголовок → короткий текст → 4 услуги столбом → «Всё о жилой →»
- Desktop: текст слева + фото справа в одной карточке `base-200`, услуги 2×2, «Всё о жилой недвижимости →»
- Данные: `residential.data.ts`; ссылка `/residential`
- Используется: `/` (page.tsx)
- `ResidentialHero` — обёртка `SectionHero` + `RESIDENTIAL_HERO` на `/residential`
- Фото hero: `/public/residential-hero.png`; плашка: «Сам вкладываю в квартиры»

## Trust
- Именованный экспорт `Trust`
- Блок «05 Почему мне доверяют — CRE топ-100» (Вариант Б, desktop 1440 / mobile 375)
- Mobile: заголовок → CRE-карточка (без подписи Commercial Real Estate, короче note) → 3 факта столбом с короткими текстами
- Desktop: заголовок → ряд CRE-карточка + 3 факта; у CRE подпись «Commercial Real Estate», полные описания фактов
- Данные: `trust.data.ts`
- Используется: `/` (page.tsx)

## Projects
- Именованный экспорт `Projects`
- Блок «06 Проекты — Над чем я работал» (Вариант Б, desktop 1440 / mobile 375)
- Фон секции `base-200` (#f4efe8) на всю ширину
- Mobile: заголовок → плоский wrap-список коротких тегов (без категорий)
- Desktop: заголовок → 3 группы (Концепции и реконцепции / Управление / Маркетинг) с белыми pills-тегами
- Данные: `projects.data.ts`
- Используется: `/` (page.tsx)

## CaseStudy
- Именованный экспорт `CaseStudy` (+ `CaseStudyCard`, `CaseStudyDetails`)
- Блок «07 Кейс — Как это выглядит в деле» (Вариант Б, desktop 1440 / mobile 375)
- Вариант 1: карточка с фото, цифрами, «Подробнее» (развёртка) и ссылкой на кейс
- 1 кейс — без слайдера; 2+ — Swiper (peek справа, без loop/autoplay)
- Desktop: стрелки + счётчик; mobile: свайп + точки + счётчик
- Данные: `caseStudy.data.ts` (3 примера; подробности развёртки — у «Европарк»)
- Фото: плейсхолдер; ссылки `/cases/...` (страницы ещё не созданы)
- Используется: `/` (page.tsx)

## Clients
- Именованный экспорт `Clients`
- Блок «08 Smart Estate Moscow и клиенты» (Вариант Б, desktop 1440 / mobile 375)
- Desktop: заголовок + бейдж Smart Estate, 18 логотипов 124×124
- Mobile: только заголовок, 9 логотипов 105×105 (как в макете)
- Данные: `clients.data.ts`; ассеты `/public/clients/`
- Используется: `/` (page.tsx)

## Chronicle
- Именованный экспорт `Chronicle`
- Блок «09 Светская хроника» (Вариант Б, desktop 1440 / mobile 375)
- Mobile: заголовок + короткий subtitle → горизонтальный скролл фильтров (без «Просто фото со мной») → сетка 2×N квадраты без подписей (6 фото) → «Показать ещё» на всю ширину
- Desktop: заголовок + полный subtitle → фильтры в ряд → сетка 4 колонки с подписями (8 фото) → «Показать ещё» по центру
- Фильтры: Все / Конференции / Встречи / Семинары / Выступления / Просто фото со мной
- Данные: `chronicle.data.ts`; ассеты `/public/chronicle/`
- Используется: `/` (page.tsx)

## MeetingsTeaser
- Именованный экспорт `MeetingsTeaser`
- Блок «10 Тизер — встречи» (Вариант Б, desktop 1440 / mobile 375)
- Оранжевая карточка `primary` (#d9653b)
- Mobile: фото сверху → короткий заголовок → короткий текст → «Про встречи →» (без бейджа «А ещё»)
- Desktop: бейдж «А ещё» + полный заголовок + полный текст слева, фото справа
- Данные: `meetingsTeaser.data.ts`; фото `/public/meetings-teaser.jpg`
- Ссылка `/meetings`
- Используется: `/` (page.tsx)

## TelegramFeed
- Именованный экспорт `TelegramFeed`
- Блок «11 Пишу в Telegram» (Вариант Б, desktop 1440 / mobile 375)
- Фон секции `base-200` (#f4efe8) на всю ширину
- Mobile: заголовок + короткий subtitle → 2 поста столбом (без «Читать →») → «Подписаться» на всю ширину
- Desktop: аватар + заголовок + полный subtitle + «Подписаться» в шапке; 3 поста в ряд с «Читать →»
- Данные: `telegramFeed.data.ts`; аватар `/public/telegram-avatar.png`
- Ссылки → `TELEGRAM_URL` (@mikhailptrv)
- Используется: `/` (page.tsx)

## Talk
- Именованный экспорт `Talk`
- Блок «12 Контакты — Давайте поговорим» (Вариант Б, desktop 1440 / mobile 375)
- Mobile: заголовок слева + subtitle → 3 кнопки столбом на всю ширину
- Desktop: заголовок + subtitle по центру → телефон (secondary) / email (outline) / Telegram (primary) в ряд
- Опциональные пропсы `title` / `subtitle` (дефолт главной; на `/commercial` — «Обсудим ваш объект»)
- Контакты: `PHONE`, `EMAIL`, `TELEGRAM_URL` из `contacts.constants`
- Используется: `/`, `/commercial`, `/residential`, `/meetings`, `/investing`
- UPD: страницы `/contacts`, `/quiz` и компоненты форм удалены (статика `output: 'export'`, ADR-012)

## Footer
- Разметка по Вариант Б: имя, разделы, © + политика
- Разделы из `nav.constants.ts` (`FOOTER_NAV_LINKS`)
- Desktop: ряд (имя / nav / ©); Mobile: столбец, gap 10, меньшие кегли
- Используется: layout (все страницы)

## Updates / UpdateMarker
- Страница `/updates` — журнал обновлений (`PageIntro` + `UpdatesList`)
- Фильтры-бейджи как в Chronicle: Все / Текст / Дизайн / Видео / Фото (`UPDATE_FILTERS`)
- Данные списка: `updates.data.ts` (дата, характер, страница, блок, `blockId`)
- Характер: `UpdateKind` — text / design / video / photo
- Материалы (текст/фото/видео): `updates.materials.ts` — dynamic import только при «Показать материал»
- `UpdateMaterialDisclosure` — свернуть/показать; медиа не грузятся, пока блок закрыт
- `robots: noindex` на странице + `disallow: /updates` в `app/robots.ts`
- `UpdateMarker` — жёлтая точка `bg-warning` по `blockId`
- Утилиты: `siteUpdate.util.ts`
- `updateBlockId` в `SectionHero`, `PageIntro`, `Talk`
- Используется: `/updates`; маркеры на обновлённых блоках

## ThemeToggle
- Удалён
