import { ArrowDown, Play } from 'lucide-react';
import { profile } from '../data/profile';
import Phone from './phone/Phone';

const Hero = ({ screen, setScreen, theme, onToggleTheme }) => (
	<section className='hero' id='top'>
		<div className='hero-stripes' aria-hidden='true' />
		<div className='hero-inner'>
			<div className='hero-copy'>
				<h1>I build mobile apps. Try one.</h1>
				<p>
					I’m {profile.name}, a Flutter developer in Lagos with a background in React and Next.js. This phone works, and
					two of the apps on it are mine.
				</p>
				<div className='hero-actions'>
					<button type='button' className='button button-ink' onClick={() => setScreen('oasis')}>
						<Play size={18} /> Open Oasis
					</button>
					<a href='#work' className='button button-line'>
						See my work <ArrowDown size={18} />
					</a>
				</div>
			</div>
			<Phone screen={screen} setScreen={setScreen} theme={theme} onToggleTheme={onToggleTheme} />
		</div>
	</section>
);

export default Hero;
