import React from 'react'
import styles from './Heading.module.css'

const Heading = () => {
	return (
		<div className={`sec-p ${styles.main_wrapper}`}>
			<h1>
				Abdullah Wahid <span className='gold-color'>/</span> 2D Animation
			</h1>
			<p>Check out some of our past work and get in touch with us so we can chat about how we can create great work for you too!</p>
		</div>
	)
}

export default Heading
