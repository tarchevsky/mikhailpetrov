import {
	UpdateFilter,
	UpdateKind,
	type ISiteUpdate,
	type TUpdateFilter
} from './updates.types'

/** Журнал обновлений сайта. Новые записи — в начало массива. */
export const SITE_UPDATES: ISiteUpdate[] = [
	{
		id: '2026-12-07-investing-intro',
		date: '2026-12-07',
		kind: UpdateKind.Text,
		page: 'Инвестирование',
		pageHref: '/investing',
		block: 'Intro',
		blockId: 'investing-intro'
	},
	{
		id: '2026-12-07-residential-hero',
		date: '2026-12-07',
		kind: UpdateKind.Text,
		page: 'Жилая недвижимость',
		pageHref: '/residential',
		block: 'Hero',
		blockId: 'residential-hero'
	},
	{
		id: '2026-12-07-commercial-talk',
		date: '2026-12-07',
		kind: UpdateKind.Text,
		page: 'Коммерческая недвижимость',
		pageHref: '/commercial',
		block: 'Talk',
		blockId: 'commercial-talk'
	},
	{
		id: '2026-12-07-commercial-process',
		date: '2026-12-07',
		kind: UpdateKind.Text,
		page: 'Коммерческая недвижимость',
		pageHref: '/commercial',
		block: 'От участка до продажи актива',
		blockId: 'commercial-process'
	},
	{
		id: '2026-12-07-commercial-services',
		date: '2026-12-07',
		kind: UpdateKind.Text,
		page: 'Коммерческая недвижимость',
		pageHref: '/commercial',
		block: 'Что мы делаем',
		blockId: 'commercial-services'
	},
	{
		id: '2026-12-07-commercial-objects',
		date: '2026-12-07',
		kind: UpdateKind.Text,
		page: 'Коммерческая недвижимость',
		pageHref: '/commercial',
		block: 'С какими объектами работаю',
		blockId: 'commercial-objects'
	},
	{
		id: '2026-12-07-commercial-stats',
		date: '2026-12-07',
		kind: UpdateKind.Text,
		page: 'Коммерческая недвижимость',
		pageHref: '/commercial',
		block: 'Коротко (цифры)',
		blockId: 'commercial-stats'
	},
	{
		id: '2026-12-07-commercial-hero',
		date: '2026-12-07',
		kind: UpdateKind.Text,
		page: 'Коммерческая недвижимость',
		pageHref: '/commercial',
		block: 'Hero',
		blockId: 'commercial-hero'
	},
	{
		id: '2026-12-07-home-residential',
		date: '2026-12-07',
		kind: UpdateKind.Text,
		page: 'Главная',
		pageHref: '/',
		block: 'Жилая недвижимость',
		blockId: 'home-residential'
	},
	{
		id: '2026-12-07-home-hero',
		date: '2026-12-07',
		kind: UpdateKind.Text,
		page: 'Главная',
		pageHref: '/',
		block: 'Hero',
		blockId: 'home-hero'
	}
]

export const UPDATE_KIND_LABEL: Record<ISiteUpdate['kind'], string> = {
	[UpdateKind.Text]: 'Текст',
	[UpdateKind.Design]: 'Дизайн',
	[UpdateKind.Video]: 'Видео',
	[UpdateKind.Photo]: 'Фото'
}

export const UPDATE_FILTERS: { id: TUpdateFilter; label: string }[] = [
	{ id: UpdateFilter.All, label: 'Все' },
	{ id: UpdateFilter.Text, label: 'Текст' },
	{ id: UpdateFilter.Design, label: 'Дизайн' },
	{ id: UpdateFilter.Video, label: 'Видео' },
	{ id: UpdateFilter.Photo, label: 'Фото' }
]
