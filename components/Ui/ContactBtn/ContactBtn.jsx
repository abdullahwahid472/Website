import React, { useEffect, useState } from 'react'
import styles from './ContactBtn.module.css'

const ContactBtn = ({ className }) => {
	const [show, setshow] = useState(false)

	useEffect(() => {
		const resizeBtn = () => {
			if (window.matchMedia('(max-width: 480px)').matches) setshow(true)
			else setshow(false)
		}
		window.addEventListener('resize', resizeBtn)
		resizeBtn()
	}, [])
	return (
		<a href='https://mail.google.com/mail/?view=cm&fs=1&to=abdullahwahid072@gmail.com' target='_blank' className={`${styles.btn} ${className}`}>
			<button className={styles.button}>{show ? 'Contact Me' : 'abdullahwahid072@gmail.com'}</button>
		</a>
	)
}

export default ContactBtn
