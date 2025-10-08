import React from 'react'
import styles from './TopBar.module.css'
import list from '../../../../pages/api/3dworklist'

const TopBar = ({ topBar, settopBar }) => {
	return (
		<div className={styles.radio_input}>
			{list?.map((list) => {
				return (
					<p key={list?.id} onClick={() => settopBar(list?.name)} className={topBar === list?.name ? styles.active_tab : undefined}>
						{list?.name}
					</p>
				)
			})}
		</div>
	)
}

export default TopBar
