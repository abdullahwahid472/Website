import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import styles from './PageTransition.module.css'
import Image from 'next/image'
import logo from '/public/logo.png'
import usePreviousRoute from '../../config/usePreviousRoute'

const PageTransition = ({ children }) => {
	const router = useRouter()
	const [isAnimating, setIsAnimating] = useState(false)
	const [image, setimage] = useState(false)
	const [nextUrl, setNextUrl] = useState(null)
	const prevUrl = usePreviousRoute()
	useEffect(() => {
		// if (prevUrl !== null) {
		const handleRouteChangeStart = (url) => {
			if (url !== router.pathname) {
				setIsAnimating(true)
				setNextUrl(url)
				setTimeout(() => {
					setimage(true)
				}, 1000)
			}
		}
		if (prevUrl == null) {
			setIsAnimating(true)
			setTimeout(() => {
				setimage(true)
			}, 1000)
			setTimeout(() => {
				setimage(false)
			}, 2500)
			setTimeout(() => {
				setIsAnimating(false)
			}, 4000)
		}
		const handleRouteChangeComplete = () => {
			setTimeout(() => {
				setimage(false)
			}, 2500)
			setTimeout(() => {
				setIsAnimating(false)
			}, 4000)
		}

		router.events.on('routeChangeStart', handleRouteChangeStart)
		router.events.on('routeChangeComplete', handleRouteChangeComplete)

		return () => {
			router.events.off('routeChangeStart', handleRouteChangeStart)
			router.events.off('routeChangeComplete', handleRouteChangeComplete)
		}
		// } else {
		// 	setIsAnimating(true)
		// 	setTimeout(() => {
		// 		setIsAnimating(false)
		// 	}, 2000)
		// }
	}, [router])

	useEffect(() => {
		if (isAnimating && nextUrl) {
			const timer = setTimeout(() => {
				router.push(nextUrl)
			}, 3000)

			return () => clearTimeout(timer)
		}
	}, [isAnimating, nextUrl, router])

	return (
		<>
			<div className={isAnimating ? styles.transition_screen : undefined}>
				<div className={`${styles.image} ${image ? styles.show : undefined}`}>
					<Image src={logo} width={250} height={250} alt='abdullah wahid' />
				</div>
			</div>
			<div className={`${styles.page_content} ${isAnimating ? styles.hide : undefined}`}>{children}</div>
		</>
	)
}

export default PageTransition
