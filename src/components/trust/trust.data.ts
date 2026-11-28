export interface ITrustFact {
	id: string
	number: string
	titleMobile: string
	titleDesktop: string
	descriptionMobile: string
	descriptionDesktop: string
}

export const TRUST_FACTS: ITrustFact[] = [
	{
		id: 'company',
		number: '01',
		titleMobile: 'Своя компания с 2005 года',
		titleDesktop: 'Своя компания с 2005 года',
		descriptionMobile: 'Основатель Smart Estate Moscow.',
		descriptionDesktop:
			'Основатель Smart Estate Moscow: концепции, аренда и управление торговой недвижимостью.'
	},
	{
		id: 'scope',
		number: '02',
		titleMobile: 'От ТЦ до квартир',
		titleDesktop: 'От торговых центров до квартир',
		descriptionMobile: 'Крупные ТРЦ и жилые объекты.',
		descriptionDesktop:
			'Работал с крупными ТРЦ Москвы и регионов, параллельно — с жилыми объектами.'
	},
	{
		id: 'invest',
		number: '03',
		titleMobile: 'Вкладываю сам',
		titleDesktop: 'Вкладываю сам',
		descriptionMobile: 'Знаю рынок не по отчётам.',
		descriptionDesktop:
			'Покупаю и продаю квартиры на свои деньги — знаю рынок не по отчётам.'
	}
]

export const TRUST_RANKING = {
	badge: 'CRE',
	badgeLabel: 'Commercial Real Estate',
	value: 'ТОП-100',
	description:
		'специалистов рынка коммерческой недвижимости по версии CRE',
	noteMobile: 'Год рейтинга уточнить у Михаила.',
	noteDesktop: 'Год рейтинга и номинацию уточнить у Михаила.'
} as const
