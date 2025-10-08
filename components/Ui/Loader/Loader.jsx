import React from 'react'
import styles from './Loader.module.css'

const Loader = ({ className = '' }) => {
	return (
		<div className={styles.loader}>
			<div className={styles.circle}>
				<div className={styles.dot} />
				<div className={styles.outline} />
			</div>
			<div className={styles.circle}>
				<div className={styles.dot} />
				<div className={styles.outline} />
			</div>
			<div className={styles.circle}>
				<div className={styles.dot} />
				<div className={styles.outline} />
			</div>
			<div className={styles.circle}>
				<div className={styles.dot} />
				<div className={styles.outline} />
			</div>
		</div>
	)
}

export default Loader
