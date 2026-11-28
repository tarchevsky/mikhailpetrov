import { PageIntro } from '@/components/pageIntro/PageIntro'
import { Talk } from '@/components/talk/Talk'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Коммерческая недвижимость',
	description:
		'Торговые центры, стрит-ритейл, офисы и многофункциональные комплексы'
}

export default function CommercialPage() {
	return (
		<>
			<PageIntro
				breadcrumbs={[
					{ label: 'Главная', href: '/' },
					{ label: 'Недвижимость', href: '/' },
					{ label: 'Коммерческая' }
				]}
				title='Коммерческая недвижимость, которая приносит доход'
				description='Торговые центры, стрит-ритейл, офисы и многофункциональные комплексы. Придумываю концепцию, нахожу арендаторов, управляю объектом и помогаю продать — на любом этапе жизни объекта.'
			/>
			<Talk />
		</>
	)
}
