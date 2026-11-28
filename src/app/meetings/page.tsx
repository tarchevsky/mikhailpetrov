import { PageIntro } from '@/components/pageIntro/PageIntro'
import { Talk } from '@/components/talk/Talk'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Встречи и консалтинг',
	description: 'Встречи и консультации о рынке, бизнесе и жизни'
}

export default function MeetingsPage() {
	return (
		<>
			<PageIntro
				breadcrumbs={[
					{ label: 'Главная', href: '/' },
					{ label: 'Встречи и консалтинг' }
				]}
				title='Давайте поговорим о рынке, бизнесе и жизни'
				description='Провожу встречи и консультации. Рассказываю, как на самом деле устроена недвижимость, как строить своё дело и как решаться, когда страшно.'
			/>
			<Talk />
		</>
	)
}
