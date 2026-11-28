import FadeIn from '../fadeIn/FadeIn'
import { PROJECT_CATEGORIES, PROJECT_TAGS_MOBILE } from './projects.data'

const tagClassName =
	'inline-flex items-center rounded-full bg-base-100 px-4 py-2.5 font-[family-name:var(--font-manrope)] text-sm font-semibold lg:px-5 lg:py-3 lg:text-base'

export const Projects = () => {
	return (
		<FadeIn tag='section' className='bg-base-200 py-12 lg:py-20'>
			<div className='cont flex flex-col gap-4 lg:gap-10'>
				<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[32px] font-bold leading-[38px] tracking-[-0.5px] lg:text-5xl lg:leading-[56px] lg:tracking-[-1px]'>
					Над чем я работал
				</h2>

				<ul className='m-0 flex list-none flex-wrap gap-2 p-0 lg:hidden'>
					{PROJECT_TAGS_MOBILE.map(tag => (
						<li key={tag} className={tagClassName}>
							{tag}
						</li>
					))}
				</ul>

				<div className='hidden flex-col gap-10 lg:flex'>
					{PROJECT_CATEGORIES.map(category => (
						<section
							key={category.id}
							className='flex flex-col gap-3.5'
							aria-labelledby={`projects-${category.id}`}
						>
							<h3
								id={`projects-${category.id}`}
								className='m-0 font-[family-name:var(--font-manrope)] text-lg font-bold text-muted'
							>
								{category.title}
							</h3>
							<ul className='m-0 flex list-none flex-wrap gap-2.5 p-0'>
								{category.tags.map(tag => (
									<li key={tag} className={tagClassName}>
										{tag}
									</li>
								))}
							</ul>
						</section>
					))}
				</div>
			</div>
		</FadeIn>
	)
}
