export interface IServiceCard {
	id: string
	number: string
	title: string
	descriptionMobile: string
	descriptionDesktop: string
}

export const SERVICE_CARDS: IServiceCard[] = [
	{
		id: 'concept',
		number: '1',
		title: 'Концепция и реконцепция',
		descriptionMobile: 'Зонирование, арендаторы, фуд-холлы и кластеры.',
		descriptionDesktop:
			'Придумываю, каким должен быть ТЦ: зонирование, арендаторы, фуд-холлы, детские и фэшн-кластеры.'
	},
	{
		id: 'rent',
		number: '2',
		title: 'Аренда и брокеридж',
		descriptionMobile: 'Нахожу арендаторов, представляю собственника.',
		descriptionDesktop:
			'Нахожу арендаторов и представляю интересы собственника. Помогаю с продажей объектов.'
	},
	{
		id: 'management',
		number: '3',
		title: 'Управление',
		descriptionMobile: 'Управляю торговыми и офисными объектами.',
		descriptionDesktop: 'Управляю торговыми и офисными объектами.'
	},
	{
		id: 'marketing',
		number: '4',
		title: 'Маркетинг ТЦ',
		descriptionMobile: 'Стратегия, которая возвращает трафик.',
		descriptionDesktop:
			'Думаю, как вернуть в торговый центр людей и чем их удержать.'
	},
	{
		id: 'expertise',
		number: '5',
		title: 'Экспертиза',
		descriptionMobile: 'Оценка, дью-дилидженс, консультации.',
		descriptionDesktop:
			'Оцениваю объект, проверяю перед сделкой, советую, что делать дальше.'
	}
]

export const COMMERCIAL_PAGE_HREF = '/commercial'
