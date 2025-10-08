import React, { useState } from 'react'
import styles from './Hero.module.css'
import ContactBtn from '../../../Ui/ContactBtn/ContactBtn'

const Hero = () => {
	return (
		<section className='sec-mb'>
			<div className={styles.iframe_wrapper}>
				<video autoPlay loop muted playsInline className='background-video'>
					<source src='/videos/hero.webm' type='video/webm' />
					Your browser does not support the video tag.
				</video>
			</div>
			<div className={styles.hero_wrapper}>
				<div className='sec-container hero'>
					<div className={`radius ${styles.video_card}`}>
						<h1>Animated Video Production With Proven Results</h1>
						<p>I make videos that break down barriers and connect people with businesses</p>
						<div className={styles.btn_wrapper}>
							<ContactBtn className={styles.a} />
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Hero
