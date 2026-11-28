import { TELEGRAM_URL } from '@/constants/contacts.constants'

export interface ITelegramPost {
	id: string
	title: string
	descriptionDesktop: string
	descriptionMobile: string
	href: string
	showOnMobile: boolean
}

export interface ITelegramFeedSection {
	title: string
	subtitleDesktop: string
	subtitleMobile: string
	ctaLabel: string
	ctaHref: string
	avatar: {
		src: string
		alt: string
	}
	label: string
	readLabel: string
}

export const TELEGRAM_FEED_SECTION: ITelegramFeedSection = {
	title: 'Пишу в Telegram',
	subtitleDesktop:
		'@mikhailptrv — про ритейл, торговые центры и что творится на рынке',
	subtitleMobile: '@mikhailptrv — о ритейле и рынке',
	ctaLabel: 'Подписаться',
	ctaHref: TELEGRAM_URL,
	avatar: {
		src: '/telegram-avatar.png',
		alt: 'Telegram-канал Михаила Петрова'
	},
	label: 'Пост в канале',
	readLabel: 'Читать →'
}

export const TELEGRAM_POSTS: ITelegramPost[] = [
	{
		id: 'store',
		title: 'Магазин перестаёт быть магазином',
		descriptionDesktop:
			'Что за формат White Store у М.Видео и зачем сейчас вообще нужен обычный магазин.',
		descriptionMobile: 'Как меняется роль офлайн-магазина.',
		href: TELEGRAM_URL,
		showOnMobile: true
	},
	{
		id: 'luxury',
		title: 'Люкс теряет рынок',
		descriptionDesktop:
			'Что творится с люксом и чем это аукнется торговым центрам.',
		descriptionMobile: 'Что происходит с премиальным сегментом.',
		href: TELEGRAM_URL,
		showOnMobile: true
	},
	{
		id: 'services',
		title: 'Сфера обслуживания всё?',
		descriptionDesktop:
			'Новый арендный бизнес: сервисы, которые заезжают в ТЦ.',
		descriptionMobile: '',
		href: TELEGRAM_URL,
		showOnMobile: false
	}
]
