import React from 'react'
import styles from './Footer.module.css'
import Image from 'next/image'
import logo from '/public/logo.png'
import Link from 'next/link'

const Footer = () => {
	return (
		<footer className={`inner-sec-pt ${styles.main_wrapper}`}>
			<div className={`sec-container ${styles.info_wrapper}`}>
				<Image src={logo} alt='logo' width={100} height={100} />
				<div className={styles.social}>
					<ul>
						<li>
							<a href={'https://www.linkedin.com/in/abdullahwahid072'} rel='noreferrer' target='_blank'>
								LinkedIn
							</a>{' '}
						</li>
						<li>
							<a href={'https://www.behance.net/abdullahwahid52'} target='_blank' rel='noreferrer'>
								Behance
							</a>
						</li>
						<li>
							<a href='https://mail.google.com/mail/?view=cm&fs=1&to=abdullahwahid072@gmail.com' rel='noreferrer' target='_blank'>
								Gmail
							</a>
						</li>
					</ul>
				</div>
			</div>
			<div className={styles.lower_wrapper}>
				&copy; CopyRight Claimed | Produced By{' '}
				<Link href={'/'} legacyBehavior>
					<a>Abdullah Wahid </a>
				</Link>{' '}
			</div>
		</footer>
	)
}

export default Footer
