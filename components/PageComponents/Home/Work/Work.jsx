import React, { useEffect, useRef, useState } from 'react'
import styles from './Work.module.css'
import IframeWithLoader from '../../../Ui/IframeWithLoader/IframeWithLoader'
import IframeModal from '../../../Ui/IframeModal/IframeModal'
import MoreBtn from '../../../Ui/MoreBtn/MoreBtn'

const Work = () => {
	const [videoId, setvideoId] = useState('')
	const [modal, setmodal] = useState(false)

	return (
		<>
			<IframeModal videoId={videoId} modal={modal} setmodal={setmodal} />
			<section className='inner-sec-p'>
				<div className={styles.floating}>
					<MoreBtn text={'More'} link={'/2danimation'} />
				</div>
				<div className='sec-container'>
					<div className={styles.work_wrapper}>
						<div className={`radius ${styles.work}`}>
							<video style={{ width: '100%', cursor: 'zoom-in' }} onClick={() => (setmodal(true), setvideoId('851334089'))} autoPlay loop muted playsInline className='background-video'>
								<source src='/videos/work1.webm' type='video/webm' />
								Your browser does not support the video tag.
							</video>
						</div>
						<div className={`radius ${styles.work}`}>
							<video style={{ width: '100%', cursor: 'zoom-in' }} onClick={() => (setmodal(true), setvideoId('1022887758'))} autoPlay loop muted playsInline className='background-video'>
								<source src='/videos/work2.webm' type='video/webm' />
								Your browser does not support the video tag.
							</video>
						</div>
						<div className={`radius ${styles.work}`}>
							<video style={{ width: '100%', cursor: 'zoom-in' }} onClick={() => (setmodal(true), setvideoId('1028367572'))} autoPlay loop muted playsInline className='background-video'>
								<source src='/videos/work3.webm' type='video/webm' />
								Your browser does not support the video tag.
							</video>
						</div>
						<div className={`radius ${styles.work}`}>
							<div className='overlay' onClick={() => (setmodal(true), setvideoId('854588941'))} />
							<IframeWithLoader className={styles.open} src={'https://player.vimeo.com/video/854588941?controls=0&autoplay=1&loop=1&muted=1'} title={'work4'} />
						</div>
					</div>
				</div>
			</section>
		</>
	)
}

export default Work
