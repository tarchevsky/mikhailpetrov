# Design tokens — Вариант Б

Источник: Figma «Михаил Петров», ряд ВАРИАНТ Б.

## Цвета
- base-100: `#ffffff`
- base-200 / теги: `#f4efe8`
- base-300 / бордер: `#ece6dd`
- base-content / текст: `#1f1d1a`
- muted: `#6f6a63`
- muted-light: `#9a948c`
- primary / CTA Telegram: `#d9653b`
- secondary / активный пункт меню: `#1f1d1a`

## Шрифты
- Display / UI (заголовки, меню, кнопки): Manrope (`--font-manrope`)
- Body: Golos Text (`--font-golos`)
- Переключатель (`FontSwitcher`), 6 пар:
  - `brand` — Manrope + Golos (дефолт)
  - `classic` — Cormorant Garamond + Source Sans 3
  - `modern` — Montserrat + Source Sans 3
  - `soft` — Raleway + Golos
  - `editorial` — Literata + Source Sans 3
  - `book` — Lora + Source Sans 3
- При смене `data-font` токены `--font-manrope` / `--font-golos` переназначаются (без правок компонентов)

## Скругления
- Кнопки / pills: `100px` (`--radius-field`, `--radius-selector`)
- Карточки / фото: ~`20–32px` (`--radius-box` 1.25rem)

## Тема daisyUI
- Имя: `petrov`
- Файл: `src/assets/styles/globals.css`
