import React, { useEffect, useState } from 'react'
import styles from './MainNavigation.module.css'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import logo from '/public/logo.png'
import MobileNavigation from '../MobileNavigation/MobileNavigation'

const MainNavigation = () => {
	const router = useRouter()
	const [scroll, setscroll] = useState(false)
	useEffect(() => {
		const scrollNav = () => {
			if (window.scrollY > 10) {
				setscroll(true)
			} else {
				setscroll(false)
			}
		}

		window.addEventListener('scroll', scrollNav)

		return () => {
			window.removeEventListener('scroll', scrollNav)
		}
	}, [])

	return (
		<header className={`${scroll ? styles.scroll_padd : undefined} white-bg transition ${styles.header_wrapper}`}>
			<div className={`${styles.nav_container} `}>
				{router?.asPath !== '/' ? (
					<Link href={'/'} legacyBehavior>
						<a className={styles.logo_wrapper}>
							<Image src={logo} width={50} height={50} />
						</a>
					</Link>
				) : (
					<a className={styles.logo_wrapper}>
						<Image src={logo} width={50} height={50} />
					</a>
				)}
				<ul className={styles.list}>
					<li className={router?.asPath === '/3danimation' ? styles.active_nav : undefined}>
						{router?.asPath !== '/3danimation' ? (
							<Link href='/3danimation' legacyBehavior>
								<a>3D Animation</a>
							</Link>
						) : (
							<a>3D Animation</a>
						)}
					</li>
					<li className={router?.asPath === '/2danimation' ? styles.active_nav : undefined}>
						{router?.asPath !== '/2danimation' ? (
							<Link href='/2danimation' legacyBehavior>
								<a>2D Animation</a>
							</Link>
						) : (
							<a>2D Animation</a>
						)}
					</li>

					<li className={router?.asPath === '/contact' ? styles.active_nav : undefined}>
						{router?.asPath !== '/contact' ? (
							<Link href='/contact' legacyBehavior>
								<a>Contact</a>
							</Link>
						) : (
							<a>Contact</a>
						)}
					</li>
					<MobileNavigation />
				</ul>
			</div>
		</header>
	)
}

export default MainNavigation
