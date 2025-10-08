import React, { useState } from 'react'
import styles from './VIdeos.module.css'
import IframeModal from '../../../Ui/IframeModal/IframeModal'
import work from '../../../../pages/api/work'
import ImgWithLoader from '../../../Ui/ImgWithLoader/ImgWithLoader'

const VIdeos = ({ topBar }) => {
	const [modal, setmodal] = useState(false)
	const [video_id, setvideo_id] = useState('')
	return (
		<div className='inner-sec-p'>
			<IframeModal modal={modal} setmodal={setmodal} videoId={video_id} />
			<div className={styles.wrapper}>
				{work?.map((work) => {
					const { type, title, video_id, thumbnail, id } = work
					return topBar === 'All' ? (
						<div>
							<ImgWithLoader src={thumbnail} width={640} height={360} alt={title} />
							<div className={styles.info}>
								<h2>{title}</h2>
								<button onClick={() => (setvideo_id(video_id), setmodal(true))}>Watch</button>
							</div>
						</div>
					) : (
						type === topBar && (
							<div className={styles.main_wrapper}>
								<ImgWithLoader src={thumbnail} width={640} height={360} alt={title} />
								<div className={styles.info}>
									<h2>{title}</h2>
									<button onClick={() => (setvideo_id(video_id), setmodal(true))}>Watch</button>
								</div>
							</div>
						)
					)
				})}
			</div>
		</div>
	)
}

export default VIdeos
