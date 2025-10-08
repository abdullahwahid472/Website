import React from 'react'
import styles from './MoreBtn.module.css'
import Link from 'next/link'

const MoreBtn = ({ link, text }) => {
	return (
		<Link href={link ? link : '/'} legacyBehavior>
			<a>
				<button className={styles.Btn}>
					<div className={styles.sign}>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={4} stroke='var(--white)' className='size-6'>
							<path strokeLinecap='round' strokeLinejoin='round' d='M12 4.5v15m7.5-7.5h-15' />
						</svg>
					</div>

					<div className={styles.text}>{text}</div>
				</button>
			</a>
		</Link>
	)
}

export default MoreBtn
