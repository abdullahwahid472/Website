import { useEffect, useState } from 'react'
import Image from 'next/image'
import styles from './Claims.module.css'
import logo1 from '/public/claims/3m.svg'
import logo2 from '/public/claims/barstool-store.svg'
import logo3 from '/public/claims/budweiser.svg'
import logo4 from '/public/claims/buzzfeed.svg'
import logo5 from '/public/claims/forbes.svg'
import logo6 from '/public/claims/macys.svg'
import logo7 from '/public/claims/menshealth.svg'
import logo8 from '/public/claims/mrbeast.svg'

const Claims = () => {
	const [logos, setLogos] = useState([])
	useEffect(() => {
		const initialLogos = [logo1, logo2, logo3, logo4, logo5, logo6, logo7, logo8]

		setLogos([
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos,
			...initialLogos
		])
	}, [])

	return (
		<section className='sec-container'>
			<div className={`logos ${styles.logos}`}>
				<div className={`logos-slide ${styles.logos_slide}`}>
					{logos.map((logo, index) => (
						<span style={{ margin: '0 4rem' }}>
							<Image key={index} src={logo} alt={`logo${index}`} />
						</span>
					))}
				</div>
			</div>
		</section>
	)
}

export default Claims
