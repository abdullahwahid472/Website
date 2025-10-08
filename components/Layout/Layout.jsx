import React, { useState, useEffect } from 'react'
import styles from './Layout.module.css'
import { useRouter } from 'next/router'
import MainNavigation from '../Navbar/MainNavigation/MainNavigation'
import Footer from '../Footer/Footer'

const Layout = ({ children }) => {
	const router = useRouter()
	const [show, setshow] = useState(false)
	useEffect(() => {
		setshow(false)
		setTimeout(() => {
			setshow(true)
		}, 4000)
	}, [router])
	return (
		<div className={`${styles.body} transition ${show ? styles.show : undefined}`}>
			<MainNavigation />
			<div style={{ background: 'rgb(246 246 246)' }}>{children}</div>
			<Footer />
		</div>
	)
}

export default Layout
