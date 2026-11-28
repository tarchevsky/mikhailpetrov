import Breadcrumbs, {
	type BreadcrumbItem
} from '@/components/breadcrumbs/Breadcrumbs'
import FadeIn from '@/components/fadeIn/FadeIn'

interface IPageIntroProps {
	title: string
	description: string
	breadcrumbs?: BreadcrumbItem[]
}

export const PageIntro = ({
	title,
	description,
	breadcrumbs
}: IPageIntroProps) => {
	return (
		<FadeIn className='cont flex flex-col gap-3 py-10 lg:gap-4 lg:py-16'>
			{breadcrumbs && breadcrumbs.length > 0 ? (
				<Breadcrumbs items={breadcrumbs} />
			) : null}
			<h1 className='m-0 font-[family-name:var(--font-manrope)] font-extrabold'>
				{title}
			</h1>
			<p className='m-0 max-w-3xl text-muted'>{description}</p>
		</FadeIn>
	)
}
