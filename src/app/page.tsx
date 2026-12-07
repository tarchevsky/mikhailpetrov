import { CaseStudy } from '@/components/caseStudy/CaseStudy'
import { Chronicle } from '@/components/chronicle/Chronicle'
import { Clients } from '@/components/clients/Clients'
import { Hero } from '@/components/hero/Hero'
import { MeetingsTeaser } from '@/components/meetingsTeaser/MeetingsTeaser'
import { Projects } from '@/components/projects/Projects'
import { Residential } from '@/components/residential/Residential'
import { Services } from '@/components/services/Services'
import { Talk } from '@/components/talk/Talk'
import { TelegramFeed } from '@/components/telegramFeed/TelegramFeed'
import { Trust } from '@/components/trust/Trust'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Главная',
	description:
		'Михаил Петров — недвижимость, консультации и ритейл. Выбираю недвижимость, в которой есть будущее.'
}

export default function HomePage() {
	return (
		<>
			<Hero />
			<Services />
			<Residential />
			<Trust />
			<Projects />
			<CaseStudy />
			<Clients />
			<Chronicle />
			<MeetingsTeaser />
			<TelegramFeed />
			<Talk />
		</>
	)
}
