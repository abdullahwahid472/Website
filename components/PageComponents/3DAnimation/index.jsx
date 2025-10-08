import React, { useState } from 'react'
import Heading from './Heading/Heading'
import TopBar from './TopBar/TopBar'
import VIdeos from './VIdeos/VIdeos'

const ThreeDanimation = () => {
	const [topBar, settopBar] = useState('All')

	return (
		<div className='sec-container'>
			<Heading />
			<TopBar settopBar={settopBar} topBar={topBar} />
			<VIdeos topBar={topBar} />
		</div>
	)
}

export default ThreeDanimation
