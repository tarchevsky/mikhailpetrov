export interface IResidentialService {
	id: string
	title: string
	descriptionMobile: string
	descriptionDesktop: string
}

export const RESIDENTIAL_SERVICES: IResidentialService[] = [
	{
		id: 'agency',
		title: 'Агентские услуги',
		descriptionMobile: 'Подбор, покупка и продажа, сопровождение сделки',
		descriptionDesktop:
			'Подбор, покупка и продажа жилой недвижимости. Анализ рынка, оценка стоимости, переговоры, поиск эксклюзивных объектов и сопровождение сделки.'
	},
	{
		id: 'sale',
		title: 'Продажа',
		descriptionMobile: 'Готовлю объект и нахожу покупателя',
		descriptionDesktop: 'Готовлю объект и нахожу покупателя'
	},
	{
		id: 'check',
		title: 'Проверка сделки',
		descriptionMobile: 'Документы и юридическая чистота',
		descriptionDesktop: 'Документы, история, юридическая чистота'
	},
	{
		id: 'flipping',
		title: 'Flipping',
		descriptionMobile: 'Покупка, улучшение, продажа',
		descriptionDesktop: 'Покупка, улучшение и продажа жилой недвижимости'
	}
]

export const RESIDENTIAL_PAGE_HREF = '/residential'

export const RESIDENTIAL_TEASER = {
	title: 'Дом, в котором хочется жить. Актив, который выгодно иметь.',
	titleMobile: 'Дом для жизни и актив для капитала',
	descriptionMobile:
		'Подбираем жильё, которое улучшает жизнь сегодня и сохраняет ценность завтра.',
	descriptionDesktop:
		'Рассматриваем жилую недвижимость не только как пространство для жизни, но и как инвестицию в капитал. Комфорт, архитектура, локация и качество пространства — вместе с ликвидностью и потенциалом роста.'
} as const

export const RESIDENTIAL_HERO = {
	tags: {
		mobile: ['Жилая', 'Москва'] as const,
		desktop: ['Жилая недвижимость', 'Москва'] as const
	},
	title: 'Дом, в котором хочется жить. Актив, который выгодно иметь.',
	titleMobile: 'Дом для жизни и актив для капитала',
	descriptionMobile:
		'Подбираем недвижимость, которая делает жизнь лучше сегодня и сохраняет финансовую ценность завтра.',
	descriptionDesktop:
		'Мы рассматриваем жилую недвижимость не только как пространство для жизни, но и как инвестицию в капитал. Даже для личного пользования объект не должен становиться пассивом: он сохраняет востребованность, потенциал капитализации и возможность выгодной реализации. Наша задача — подобрать недвижимость, которая делает вашу жизнь лучше сегодня и сохраняет финансовую ценность завтра.',
	badgeTitle: 'Сам вкладываю в квартиры',
	badgeSubtitle: 'знаю рынок не по отчётам',
	imageSrc: '/residential-hero.png',
	imageAlt: 'Михаил Петров'
} as const
