import '../styles/globals.css'
import '../styles/reset.css'
import Layout from '../components/Layout/Layout'
import PageTransition from '../components/PageTransition/PageTransition'

function MyApp({ Component, pageProps }) {
	return (
		<PageTransition>
			<Layout>
				<Component {...pageProps} />
			</Layout>
		</PageTransition>
	)
}

export default MyApp
