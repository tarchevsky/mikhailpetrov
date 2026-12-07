import type {
	ICommercialObject,
	ICommercialService,
	ICommercialStat,
	ICommercialStep
} from './commercial.types'

export const COMMERCIAL_HERO = {
	tags: {
		mobile: ['Коммерческая', 'Smart Estate Moscow'] as const,
		desktop: ['Smart Estate Moscow', 'Коммерческая недвижимость'] as const
	},
	title: 'Недвижимость — это бизнес. Я знаю, как сделать его эффективным.',
	titleMobile: 'Недвижимость — это бизнес',
	descriptionMobile:
		'От идеи и концепции до арендаторов, управления и продажи. Спецпредложение: property-туры по торговым центрам.',
	descriptionDesktop:
		'От идеи и концепции до арендаторов, управления, роста стоимости и продажи актива. Более 28 лет в торговой недвижимости — реализованные проекты, работа с крупнейшими ТЦ, своя команда и практика управления активами. Спецпредложение: property-туры по торговым центрам.',
	badgeTitle: 'Smart Estate Moscow',
	badgeSubtitle: 'Коммерческая недвижимость',
	imageSrc: '/commercial-hero.png',
	imageAlt: 'Михаил Петров'
} as const

export const COMMERCIAL_STATS: ICommercialStat[] = [
	{
		id: 'cre',
		value: 'ТОП-100',
		valueAccent: true,
		labelMobile: 'специалистов по версии CRE',
		labelDesktop: 'специалистов рынка по версии CRE'
	},
	{
		id: 'years',
		value: '28+',
		labelMobile: 'лет в торговой недвижимости',
		labelDesktop: 'лет в торговой недвижимости'
	},
	{
		id: 'malls',
		value: '12+',
		labelMobile: 'торговых центров',
		labelDesktop: 'торговых центров: концепции и реконцепции'
	},
	{
		id: 'geo',
		value: 'Москва',
		labelMobile: 'и регионы',
		labelDesktop: 'и регионы'
	}
]

export const COMMERCIAL_OBJECTS: ICommercialObject[] = [
	{
		id: 'malls',
		title: 'Торговые центры и ТРЦ',
		descriptionMobile: 'Концепции, реконцепции, арендаторы',
		descriptionDesktop: 'Концепции, реконцепции, пул арендаторов'
	},
	{
		id: 'street',
		title: 'Стрит-ритейл',
		descriptionMobile: 'Подбор арендаторов',
		descriptionDesktop: 'Подбор арендаторов, позиционирование улицы'
	},
	{
		id: 'offices',
		title: 'Офисы и Light Industrial',
		descriptionMobile:
			'Концепции, брокеридж, корпоративные арендаторы, управление',
		descriptionDesktop:
			'Офисы и производственно-складская недвижимость Light Industrial: концепции инфраструктурных объектов, позиционирование, коммерческая модель, брокеридж, корпоративные арендаторы, управление и подготовка к реализации'
	},
	{
		id: 'mixed',
		title: 'Многофункциональные комплексы',
		descriptionMobile: 'Кластеры и смешанные форматы',
		descriptionDesktop: 'Кластеры, фуд-холлы, смешанные форматы'
	}
]

export const COMMERCIAL_SERVICES_INTRO = {
	title: 'Что мы делаем',
	descriptionMobile:
		'Один объект. Весь цикл создания, развития и реализации. Smart Estate Moscow — на всех ключевых этапах.',
	descriptionDesktop:
		'Один объект. Весь цикл создания, развития и реализации. Недвижимость не становится успешным активом сама по себе: стоимость и эффективность задают концепция, локация, продукт, арендаторы, управление, доходы и востребованность рынком. Smart Estate Moscow работает с коммерческой недвижимостью на всех ключевых этапах жизненного цикла.'
} as const

export const COMMERCIAL_SERVICES: ICommercialService[] = [
	{
		id: 'concept',
		number: '1',
		title: 'Концепция и реконцепция',
		descriptionMobile: 'Для кого объект и кого посадить.',
		descriptionDesktop:
			'Для кого объект, как его разбить и кого посадить. Фуд-холлы, детские и фэшн-зоны.'
	},
	{
		id: 'rent',
		number: '2',
		title: 'Аренда и брокеридж',
		descriptionMobile: 'Арендаторы и переговоры.',
		descriptionDesktop: 'Ищу арендаторов, веду переговоры за собственника.'
	},
	{
		id: 'management',
		number: '3',
		title: 'Управление',
		descriptionMobile: 'Держу объект заполненным.',
		descriptionDesktop: 'Беру объект в управление и держу его заполненным.'
	},
	{
		id: 'marketing',
		number: '4',
		title: 'Маркетинг',
		descriptionMobile: 'Привожу и удерживаю людей.',
		descriptionDesktop: 'Думаю, как привести в объект людей и удержать их.'
	},
	{
		id: 'expertise',
		number: '5',
		title: 'Экспертиза и оценка',
		descriptionMobile: 'Проверка перед сделкой.',
		descriptionDesktop:
			'Оцениваю объект, проверяю перед сделкой, советую, что делать дальше.'
	},
	{
		id: 'sale',
		number: '6',
		title: 'Продажа объекта',
		descriptionMobile: 'Подготовка и поиск покупателя.',
		descriptionDesktop: 'Готовлю объект к продаже и ищу покупателя.'
	}
]

export const COMMERCIAL_PROCESS_INTRO = {
	title: 'От участка до продажи актива',
	note: 'Мы можем подключиться на любом этапе — и выстроить весь процесс от начала до результата.'
} as const

export const COMMERCIAL_STEPS: ICommercialStep[] = [
	{
		id: 'strategy',
		number: '01',
		title: 'Идея и стратегия',
		descriptionMobile: 'Рынок, локация, потенциал, позиционирование',
		descriptionDesktop:
			'Анализ рынка, локации, потенциала и инвестиционной целесообразности. Формирование стратегии развития объекта и его будущего позиционирования.'
	},
	{
		id: 'concept',
		number: '02',
		title: 'Концепция и продукт',
		descriptionMobile: 'Зонирование, арендаторы, площади',
		descriptionDesktop:
			'Создание концепции, функционального зонирования, состава арендаторов, структуры площадей и конкурентного предложения.'
	},
	{
		id: 'design',
		number: '03',
		title: 'Проектирование и реализация',
		descriptionMobile: 'Экспертиза и сопровождение реализации',
		descriptionDesktop:
			'Коммерческая экспертиза проектных решений, адаптация пространства под будущих пользователей и арендаторов, сопровождение реализации концепции.'
	},
	{
		id: 'commercialization',
		number: '04',
		title: 'Коммерциализация',
		descriptionMobile: 'Арендаторы, брокеридж, запуск',
		descriptionDesktop:
			'Поиск и привлечение арендаторов, управление брокериджем, переговоры, формирование арендной стратегии и запуск объекта.'
	},
	{
		id: 'management',
		number: '05',
		title: 'Управление и развитие',
		descriptionMobile: 'Доходы, арендаторы, маркетинг',
		descriptionDesktop:
			'Управление коммерческими показателями, арендаторами, маркетингом и операционной эффективностью. Оптимизация доходов и поиск новых возможностей развития.'
	},
	{
		id: 'sale',
		number: '06',
		title: 'Повышение стоимости и продажа',
		descriptionMobile: 'Подготовка актива и сделка',
		descriptionDesktop:
			'Анализ актива, подготовка к продаже, поиск покупателя, инвестиционная упаковка, переговоры и сопровождение сделки.'
	}
]
