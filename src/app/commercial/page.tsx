import { CaseStudy } from '@/components/caseStudy/CaseStudy'
import { Clients } from '@/components/clients/Clients'
import { CommercialFaq } from '@/components/commercial/CommercialFaq'
import { CommercialHero } from '@/components/commercial/CommercialHero'
import { CommercialObjects } from '@/components/commercial/CommercialObjects'
import { CommercialProcess } from '@/components/commercial/CommercialProcess'
import { CommercialProjects } from '@/components/commercial/CommercialProjects'
import { CommercialServices } from '@/components/commercial/CommercialServices'
import { CommercialStats } from '@/components/commercial/CommercialStats'
import { Talk } from '@/components/talk/Talk'
import { Trust } from '@/components/trust/Trust'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Коммерческая недвижимость',
	description:
		'От идеи и концепции до арендаторов, управления и продажи актива. Smart Estate Moscow · торговая и коммерческая недвижимость'
}

export default function CommercialPage() {
	return (
		<>
			<CommercialHero />
			<CommercialStats />
			<CommercialObjects />
			<CommercialServices />
			<CommercialProcess />
			<Trust />
			<CommercialProjects />
			<CaseStudy />
			<Clients />
			<CommercialFaq />
			<Talk
				title='Обсудить мой объект'
				updateBlockId='commercial-talk'
			/>
		</>
	)
}
