import Link from 'next/link'

export interface BreadcrumbItem {
	label: string
	href?: string
}

interface BreadcrumbsProps {
	items: BreadcrumbItem[]
	className?: string
}

const Breadcrumbs = ({ items, className }: BreadcrumbsProps) => {
	if (!items || items.length === 0) return null

	return (
		<nav aria-label='Хлебные крошки' className={className}>
			<ol className='m-0 flex list-none items-center gap-1 p-0 text-sm text-muted-light'>
				{items.map((item, idx) => (
					<li key={idx} className='flex items-center gap-1'>
						{item.href && idx !== items.length - 1 ? (
							<Link
								href={item.href}
								className='text-muted-light no-underline hover:underline'
							>
								{item.label}
							</Link>
						) : (
							<span>{item.label}</span>
						)}
						{idx < items.length - 1 ? (
							<span aria-hidden='true'>/</span>
						) : null}
					</li>
				))}
			</ol>
		</nav>
	)
}

export default Breadcrumbs
