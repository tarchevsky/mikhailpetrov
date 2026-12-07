import type { ICommercialFaqItem, ICommercialProject } from './commercial.types'

export const COMMERCIAL_PROJECTS: ICommercialProject[] = [
	{
		id: 'europark',
		tag: 'Реконцепция',
		title: 'ТРЦ «Европарк»',
		showOnMobile: true
	},
	{
		id: 'erevan',
		tag: 'Концепция',
		title: 'ТРЦ «Ереван Плаза»',
		showOnMobile: true
	},
	{
		id: 'megapolis',
		tag: 'Реконцепция',
		title: 'ТРЦ «Мегаполис»',
		showOnMobile: false
	},
	{
		id: 'europa-city',
		tag: 'Реконцепция',
		title: 'ТРЦ «Европа Сити Молл», Волгоград',
		showOnMobile: false
	},
	{
		id: 'aptekarsky',
		tag: 'Управление',
		title: 'ТЦ «Аптекарский огород»',
		showOnMobile: true
	},
	{
		id: 'marketing',
		tag: 'Маркетинг',
		title: '«Метрополис», «Авиапарк»',
		showOnMobile: false
	}
]

export const COMMERCIAL_PROJECTS_NOTE = {
	mobile: 'Фото и подробности добавим, когда соберём материалы.',
	desktop:
		'Фото и подробности по проектам добавим, когда соберём материалы.'
} as const

export const COMMERCIAL_FAQ: ICommercialFaqItem[] = [
	{
		id: 'objects',
		question: 'С какими объектами вы работаете?',
		answerMobile: 'ТЦ, стрит-ритейл, офисы и МФК — в Москве и регионах.',
		answerDesktop:
			'Торговые центры, стрит-ритейл, офисы и многофункциональные комплексы — в Москве и регионах. Если ваш объект другой, просто напишите — скажу, смогу ли помочь.'
	},
	{
		id: 'start',
		question: 'С чего начинается работа?',
		answerMobile:
			'Созвон: разбираем задачу и объект, дальше — аудит и стратегия.',
		answerDesktop:
			'Созваниваемся, разбираем задачу и объект. Дальше — аудит, стратегия с цифрами и запуск: арендаторы, переговоры, сделки.'
	},
	{
		id: 'price',
		question: 'Сколько стоит?',
		answerMobile: 'Зависит от задачи и объекта — обсудим на созвоне.',
		answerDesktop:
			'Стоимость зависит от задачи, этапа и объекта. На созвоне разберём объём работ и предложим формат сотрудничества.'
	},
	{
		id: 'small',
		question: 'Работаете ли вы с небольшими объектами?',
		answerMobile: 'Да — если задача понятна и есть потенциал.',
		answerDesktop:
			'Да, если у объекта есть потенциал и понятная задача. Формат работы подбираем под масштаб.'
	},
	{
		id: 'expertise',
		question: 'Можно ли взять только экспертизу?',
		questionMobile: 'Можно взять только экспертизу?',
		answerMobile: 'Да — оценка, проверка перед сделкой, консультация.',
		answerDesktop:
			'Да. Можно подключиться только на экспертизу и оценку: проверка перед сделкой, консультация и рекомендации без полного цикла.'
	}
]
