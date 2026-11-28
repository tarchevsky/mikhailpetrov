import { Fragment, memo } from 'react'
import type { HtagProps } from './types'

const Htag = memo(
	({ tag, children, className, dangerouslySetInnerHTML }: HtagProps) => {
		const Tag = tag

		const renderContent = () => {
			if (typeof children === 'string') {
				return children.split('<br />').map((text, index, array) => (
					<Fragment key={index}>
						{text}
						{index < array.length - 1 && <br />}
					</Fragment>
				))
			}
			return children
		}

		if (dangerouslySetInnerHTML) {
			return (
				<Tag
					className={`${
						className ? className + ' ' : ''
					}font-roboto font-semibold leading-tight tracking-[0.46px] text-black mb-5`}
					dangerouslySetInnerHTML={dangerouslySetInnerHTML}
				/>
			)
		}

		return (
			<Tag
				className={`${
					className ? className + ' ' : ''
				}font-roboto font-semibold leading-tight tracking-[0.46px] text-black mb-5`}
			>
				{renderContent()}
			</Tag>
		)
	}
)

Htag.displayName = 'Htag'

export default Htag
