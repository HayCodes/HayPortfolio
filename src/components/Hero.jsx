import { ArrowDown, MapPin, Play } from 'lucide-react';
import { experience, profile } from '../data/profile';
import { useLocalTime } from '../lib/hooks';
import LagosScene from './LagosScene';
import Phone from './phone/Phone';

const Hero = ({ screen, setScreen, theme, onToggleTheme }) => {
	const time = useLocalTime();
	const [job] = experience;

	return (
		<section className='hero' id='top'>
			<div className='hero-inner'>
				<div className='hero-copy'>
					<div className='hero-hello'>
						<img src='/work/hussein.webp' alt='' width='52' height='52' />
						<span>
							<strong>Hi, I’m {profile.name.split(' ')[0]}</strong>
							{job.role} at {job.place}
						</span>
					</div>
					<h1>
						I build mobile apps. <mark>Try one.</mark>
					</h1>
					<p>I’m a software engineer in Lagos working in Flutter and Next.js. This phone works, and two of the apps on it are mine.</p>
					<div className='hero-actions'>
						<button type='button' className='button button-ink' onClick={() => setScreen('oasis')}>
							<Play size={18} /> Open Oasis
						</button>
						<a href='#work' className='button button-line'>
							See my work <ArrowDown size={18} />
						</a>
					</div>
					<p className='hero-place'>
						<MapPin size={17} /> {profile.city}, {time}
					</p>
				</div>
				<div className='hero-stage'>
					<LagosScene />
					<Phone screen={screen} setScreen={setScreen} theme={theme} onToggleTheme={onToggleTheme} />
				</div>
			</div>
		</section>
	);
};

export default Hero;
