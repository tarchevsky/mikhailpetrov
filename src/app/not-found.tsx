import FadeIn from '@/components/fadeIn/FadeIn'
import Link from 'next/link'

export default function NotFound() {
	return (
		<FadeIn className='cont flex flex-col gap-4 py-16'>
			<h1 className='m-0 font-[family-name:var(--font-manrope)] font-extrabold'>
				Страница не найдена
			</h1>
			<p className='m-0 text-muted'>
				Такой страницы нет. Вернитесь на главную или выберите раздел в меню.
			</p>
			<p className='m-0'>
				<Link href='/' className='link'>
					На главную
				</Link>
			</p>
		</FadeIn>
	)
}
