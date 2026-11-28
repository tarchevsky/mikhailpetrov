export interface ICaseStat {
	value: string
	labelMobile: string
	labelDesktop: string
}

export interface ICaseDetails {
	wasMobile: string
	wasDesktop: string
	didMobile: string[]
	didDesktop: string[]
	resultMobile: string
	resultDesktop: string
	quote: string
	quoteAuthor: string
}

export interface ICaseStudy {
	id: string
	slug: string
	category: string
	title: string
	descriptionMobile: string
	descriptionDesktop: string
	stats: ICaseStat[]
	href: string
	details?: ICaseDetails
}

export const CASE_STUDY_SECTION = {
	title: 'Как это выглядит в деле',
	subtitle:
		'Один проект подробно: что было, что сделали и что получилось.'
} as const

export const CASE_STUDIES: ICaseStudy[] = [
	{
		id: 'evropark',
		slug: 'evropark',
		category: 'Реконцепция · Москва',
		title: 'ТРЦ «Европарк»: как вернуть людей в торговый центр, который пустел',
		descriptionMobile:
			'Центр терял посетителей, арендаторы просили скидок и съезжали. Мы пересобрали концепцию: фуд-холл, детский этаж, сильные якоря.',
		descriptionDesktop:
			'Центр терял посетителей, арендаторы просили скидок и съезжали. Мы пересобрали концепцию: убрали случайные магазины, сделали фуд-холл и детский этаж, добавили сильных якорей.',
		stats: [
			{
				value: '96%',
				labelMobile: 'заполняемость',
				labelDesktop: 'заполняемость после реконцепции'
			},
			{
				value: '+30%',
				labelMobile: 'посетителей за год',
				labelDesktop: 'посетителей за первый год'
			},
			{
				value: '14 мес',
				labelMobile: 'до запуска',
				labelDesktop: 'от концепции до запуска'
			}
		],
		href: '/cases/evropark',
		details: {
			wasMobile: 'Половина площадей сдана кому попало, верхний этаж пустой.',
			wasDesktop:
				'Половина площадей сдана кому попало, верхний этаж пустой. По выходным людей меньше, чем у соседнего центра.',
			didMobile: [
				'Посчитали, кто ходит в центр и зачем',
				'Разбили этажи по темам',
				'Заменили слабых арендаторов',
				'Завели двух якорей'
			],
			didDesktop: [
				'Посчитали, кто реально ходит в центр и зачем',
				'Разбили этажи по темам: еда, дети, повседневное',
				'Оставили сильных арендаторов, остальных заменили',
				'Добавили два якоря на верхний этаж'
			],
			resultMobile: 'Через год центр заполнен, скидки больше не нужны.',
			resultDesktop:
				'Через год центр заполнен, к нему стоит очередь из арендаторов. Скидки больше не нужны.',
			quote:
				'Скидкой арендатора удержишь ненадолго. Посетителя держит только концепция.',
			quoteAuthor: 'Михаил Петров'
		}
	},
	{
		id: 'erevan-plaza',
		slug: 'erevan-plaza',
		category: 'Концепция · Москва',
		title: 'ТРЦ «Ереван Плаза»: концепция с нуля под свой район',
		descriptionMobile:
			'Собрали центр под жителей вокруг. К открытию площади были сданы.',
		descriptionDesktop:
			'Собрали центр под жителей вокруг, а не под абстрактного покупателя. К открытию площади были сданы.',
		stats: [
			{
				value: '100%',
				labelMobile: 'сдано к открытию',
				labelDesktop: 'сдано к открытию'
			},
			{
				value: '120+',
				labelMobile: 'арендаторов',
				labelDesktop: 'арендаторов'
			},
			{
				value: '2 года',
				labelMobile: 'до открытия',
				labelDesktop: 'от идеи до открытия'
			}
		],
		href: '/cases/erevan-plaza'
	},
	{
		id: 'aptekarsky',
		slug: 'aptekarsky',
		category: 'Управление · Москва',
		title: 'ТЦ «Аптекарский огород»: управление без пустых витрин',
		descriptionMobile:
			'Держим объект заполненным и не даём простаивать метрам.',
		descriptionDesktop:
			'Взяли объект в управление и держим его заполненным: быстро меняем тех, кто не тянет, и не даём простаивать метрам.',
		stats: [
			{
				value: '0',
				labelMobile: 'пустых помещений',
				labelDesktop: 'пустых помещений'
			},
			{
				value: '5 лет',
				labelMobile: 'под управлением',
				labelDesktop: 'под управлением'
			},
			{
				value: '+18%',
				labelMobile: 'к доходу объекта',
				labelDesktop: 'к доходу объекта'
			}
		],
		href: '/cases/aptekarsky'
	}
]
