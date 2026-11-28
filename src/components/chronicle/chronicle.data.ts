export const ChronicleFilterEnum = {
	All: 'all',
	Conferences: 'conferences',
	Meetings: 'meetings',
	Seminars: 'seminars',
	Speeches: 'speeches',
	Photos: 'photos'
} as const

export type ChronicleFilterEnum =
	(typeof ChronicleFilterEnum)[keyof typeof ChronicleFilterEnum]

export interface IChronicleFilter {
	id: ChronicleFilterEnum
	label: string
	showOnMobile: boolean
}

export interface IChronicleItem {
	id: string
	src: string
	alt: string
	caption: string
	category: Exclude<ChronicleFilterEnum, 'all'>
}

export const CHRONICLE_SECTION = {
	title: 'Светская хроника',
	subtitleDesktop:
		'Конференции, встречи, выступления и просто живые моменты.',
	subtitleMobile: 'Конференции, встречи и живые моменты.',
	showMoreLabel: 'Показать ещё',
	initialVisibleDesktop: 8,
	initialVisibleMobile: 6
} as const

export const CHRONICLE_FILTERS: IChronicleFilter[] = [
	{ id: ChronicleFilterEnum.All, label: 'Все', showOnMobile: true },
	{
		id: ChronicleFilterEnum.Conferences,
		label: 'Конференции',
		showOnMobile: true
	},
	{ id: ChronicleFilterEnum.Meetings, label: 'Встречи', showOnMobile: true },
	{ id: ChronicleFilterEnum.Seminars, label: 'Семинары', showOnMobile: true },
	{
		id: ChronicleFilterEnum.Speeches,
		label: 'Выступления',
		showOnMobile: true
	},
	{
		id: ChronicleFilterEnum.Photos,
		label: 'Просто фото со мной',
		showOnMobile: false
	}
]

export const CHRONICLE_ITEMS: IChronicleItem[] = [
	{
		id: '01',
		src: '/chronicle/01.png',
		alt: 'Михаил Петров на форуме торговой недвижимости',
		caption: 'Форум торговой недвижимости',
		category: ChronicleFilterEnum.Conferences
	},
	{
		id: '02',
		src: '/chronicle/02.png',
		alt: 'CRE Morning Club',
		caption: 'CRE Morning Club',
		category: ChronicleFilterEnum.Meetings
	},
	{
		id: '03',
		src: '/chronicle/03.png',
		alt: 'Встреча с партнёрами',
		caption: 'Встреча с партнёрами',
		category: ChronicleFilterEnum.Meetings
	},
	{
		id: '04',
		src: '/chronicle/04.png',
		alt: 'Семинар для арендаторов',
		caption: 'Семинар для арендаторов',
		category: ChronicleFilterEnum.Seminars
	},
	{
		id: '05',
		src: '/chronicle/05.png',
		alt: 'Конференция',
		caption: 'Конференция',
		category: ChronicleFilterEnum.Conferences
	},
	{
		id: '06',
		src: '/chronicle/06.png',
		alt: 'Деловая встреча',
		caption: 'Деловая встреча',
		category: ChronicleFilterEnum.Meetings
	},
	{
		id: '07',
		src: '/chronicle/07.png',
		alt: 'Выступление',
		caption: 'Выступление',
		category: ChronicleFilterEnum.Speeches
	},
	{
		id: '08',
		src: '/chronicle/08.png',
		alt: 'Круглый стол девелоперов',
		caption: 'Круглый стол девелоперов',
		category: ChronicleFilterEnum.Conferences
	}
]
