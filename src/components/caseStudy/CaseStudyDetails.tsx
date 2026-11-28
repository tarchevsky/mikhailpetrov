import type { ICaseDetails } from './caseStudy.data'

interface ICaseStudyDetailsProps {
	details: ICaseDetails
}

export const CaseStudyDetails = ({ details }: ICaseStudyDetailsProps) => {
	return (
		<div className='flex flex-col gap-3.5 lg:gap-6'>
			<div className='grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-4'>
				<section className='rounded-3xl bg-base-100 p-5 lg:p-8'>
					<h4 className='m-0 text-xs font-medium tracking-wide text-muted lg:text-[13px]'>
						ЧТО БЫЛО
					</h4>
					<p className='m-0 mt-2.5 text-[15px] leading-[1.45] lg:mt-3.5 lg:text-[17px]'>
						<span className='lg:hidden'>{details.wasMobile}</span>
						<span className='hidden lg:inline'>{details.wasDesktop}</span>
					</p>
				</section>
				<section className='rounded-3xl bg-base-100 p-5 lg:p-8'>
					<h4 className='m-0 text-xs font-medium tracking-wide text-muted lg:text-[13px]'>
						ЧТО СДЕЛАЛИ
					</h4>
					<ul className='m-0 mt-2.5 list-none space-y-1 p-0 text-[15px] leading-[1.45] lg:hidden'>
						{details.didMobile.map(line => (
							<li key={line}>— {line}</li>
						))}
					</ul>
					<ul className='m-0 mt-3.5 hidden list-none space-y-1 p-0 text-[17px] leading-[1.45] lg:block'>
						{details.didDesktop.map(line => (
							<li key={line}>— {line}</li>
						))}
					</ul>
				</section>
				<section className='rounded-3xl bg-base-100 p-5 lg:p-8'>
					<h4 className='m-0 text-xs font-medium tracking-wide text-muted lg:text-[13px]'>
						ЧТО ПОЛУЧИЛОСЬ
					</h4>
					<p className='m-0 mt-2.5 text-[15px] leading-[1.45] lg:mt-3.5 lg:text-[17px]'>
						<span className='lg:hidden'>{details.resultMobile}</span>
						<span className='hidden lg:inline'>{details.resultDesktop}</span>
					</p>
				</section>
			</div>

			<blockquote className='m-0 rounded-3xl bg-secondary px-5 py-6 text-secondary-content lg:flex lg:items-center lg:gap-6 lg:px-10 lg:py-8'>
				<p className='m-0 text-lg leading-[1.4] lg:text-[26px]'>
					«{details.quote}»
				</p>
				<footer className='mt-3 text-[13px] lg:mt-0 lg:shrink-0 lg:text-[15px]'>
					— {details.quoteAuthor}
				</footer>
			</blockquote>
		</div>
	)
}
