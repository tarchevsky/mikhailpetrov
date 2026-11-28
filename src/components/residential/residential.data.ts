export interface IResidentialService {
	id: string
	title: string
	descriptionMobile: string
	descriptionDesktop: string
}

export const RESIDENTIAL_SERVICES: IResidentialService[] = [
	{
		id: 'selection',
		title: 'Подбор и покупка',
		descriptionMobile: 'Варианты под задачу и бюджет',
		descriptionDesktop: 'Ищу варианты под задачу и бюджет'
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
		id: 'invest',
		title: 'Вложения в квартиры',
		descriptionMobile: 'Покупка под ремонт и перепродажу',
		descriptionDesktop: 'Покупка под ремонт и перепродажу'
	}
]

export const RESIDENTIAL_PAGE_HREF = '/residential'
