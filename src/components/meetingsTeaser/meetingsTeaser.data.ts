export interface IMeetingsTeaserContent {
	badge: string
	titleDesktop: string
	titleMobile: string
	descriptionDesktop: string
	descriptionMobile: string
	ctaLabel: string
	href: string
	image: {
		src: string
		alt: string
	}
}

export const MEETINGS_TEASER: IMeetingsTeaserContent = {
	badge: 'А ещё',
	titleDesktop: 'Я люблю поговорить — провожу встречи и консультации',
	titleMobile: 'Я люблю поговорить — провожу встречи',
	descriptionDesktop:
		'Рассказываю, что видел на рынке, в бизнесе и в жизни. Без слайдов — с историями, цифрами и ошибками, на которых учился сам.',
	descriptionMobile: 'Что видел на рынке, в бизнесе и в жизни. Без слайдов.',
	ctaLabel: 'Про встречи  →',
	href: '/meetings',
	image: {
		src: '/meetings-teaser.jpg',
		alt: 'Михаил Петров'
	}
}
