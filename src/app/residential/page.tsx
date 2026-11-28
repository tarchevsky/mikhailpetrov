import { PageIntro } from '@/components/pageIntro/PageIntro'
import { Talk } from '@/components/talk/Talk'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Жилая недвижимость',
	description: 'Помогаю купить, продать, сдать или вложиться в жильё'
}

export default function ResidentialPage() {
	return (
		<>
			<PageIntro
				breadcrumbs={[
					{ label: 'Главная', href: '/' },
					{ label: 'Недвижимость', href: '/' },
					{ label: 'Жилая' }
				]}
				title='Квартиры и дома без переплат и неприятных сюрпризов'
				description='Помогаю купить, продать, сдать или вложиться в жильё. Считаю, проверяю документы, торгуюсь за вас и довожу сделку до конца — как в коммерческих проектах.'
			/>
			<Talk />
		</>
	)
}
