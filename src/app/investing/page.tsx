import { PageIntro } from '@/components/pageIntro/PageIntro'
import { Talk } from '@/components/talk/Talk'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Инвестирование',
	description: 'Инвестирование в недвижимость — объекты, цифры и практика'
}

export default function InvestingPage() {
	return (
		<>
			<PageIntro
				breadcrumbs={[
					{ label: 'Главная', href: '/' },
					{ label: 'Инвестирование' }
				]}
				title='Покупаю квартиры, делаю ремонт и продаю — и честно рассказываю, как это работает'
				description='Инвестирование в недвижимость — моё второе дело после торговых центров. Здесь показываю объекты, цифры и ошибки, на которых учусь сам.'
			/>
			<Talk />
		</>
	)
}
