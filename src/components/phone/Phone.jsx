import { useEffect, useRef, useState } from 'react';
import {
	BatteryFull,
	Briefcase,
	Layers,
	Mail,
	MessageCircle,
	Moon,
	Signal,
	Sun,
	Wifi,
} from 'lucide-react';
import { profile, projects, socials } from '../../data/profile';
import { useLocalTime } from '../../lib/hooks';
import BrandIcon from '../BrandIcon';
import { ExperienceScreen, LiveApp, MessagesScreen, ToolkitScreen } from './screens';

const social = (id) => socials.find((item) => item.id === id);
const liveApps = Object.fromEntries(projects.filter((p) => p.app).map((p) => [p.id, p]));
const today = new Intl.DateTimeFormat('en-GB', {
	weekday: 'long',
	day: 'numeric',
	month: 'long',
	timeZone: profile.timeZone,
});

const APPS = [
	{ id: 'oasis', label: 'Oasis', className: 'app-oasis', icon: <img src='/work/oasis-icon.png' alt='' /> },
	{ id: 'gamblr', label: 'Gamblr', className: 'app-gamblr', icon: <img src='/work/gamblr-icon.png' alt='' /> },
	{ id: 'messages', label: 'Messages', className: 'app-messages', icon: <MessageCircle /> },
	{ id: 'experience', label: 'Experience', className: 'app-experience', icon: <Briefcase /> },
	{ id: 'toolkit', label: 'Toolkit', className: 'app-toolkit', icon: <Layers /> },
];

const Phone = ({ screen, setScreen, theme, onToggleTheme }) => {
	const time = useLocalTime();
	const [origin, setOrigin] = useState('50% 40%');
	const homeRef = useRef(null);
	const barRef = useRef(null);
	const lastApp = useRef(null);

	// Keep keyboard focus inside the phone when a screen opens or closes.
	useEffect(() => {
		if (screen) {
			lastApp.current = screen;
			barRef.current?.focus({ preventScroll: true });
		} else if (lastApp.current) {
			homeRef.current?.querySelector(`[data-app="${lastApp.current}"]`)?.focus({ preventScroll: true });
			lastApp.current = null;
		}
	}, [screen]);

	const open = (id) => (event) => {
		const icon = event.currentTarget;
		setOrigin(`${icon.offsetLeft + icon.offsetWidth / 2}px ${icon.offsetTop + 32}px`);
		setScreen(id);
	};

	const live = liveApps[screen];

	return (
		<div className='phone-wrap' id='phone'>
			<div className='phone' role='group' aria-label='Interactive phone'>
				<div className='phone-status' data-tone={screen === 'gamblr' ? 'dark' : undefined}>
					<span>{time}</span>
					<span className='phone-status-icons' aria-hidden='true'>
						<Signal size={17} /> <Wifi size={17} /> <BatteryFull size={21} />
					</span>
				</div>

				<div className='phone-home' ref={homeRef} inert={Boolean(screen)}>
					<div className='phone-clock'>
						<span>{today.format(new Date())}</span>
						<strong>{time}</strong>
						<span>{profile.city}</span>
					</div>

					<div className='phone-grid'>
						{APPS.map((app) => (
							<button key={app.id} type='button' data-app={app.id} className='phone-app' onClick={open(app.id)}>
								<span className={`phone-icon ${app.className}`}>{app.icon}</span>
								{app.label}
							</button>
						))}
						<button type='button' className='phone-app' onClick={onToggleTheme}>
							<span className='phone-icon app-theme'>{theme === 'dark' ? <Sun /> : <Moon />}</span>
							{theme === 'dark' ? 'Light' : 'Dark'}
						</button>
					</div>

					<div className='phone-dock'>
						<a href={`mailto:${profile.email}`} className='phone-icon app-mail' aria-label='Email me'>
							<Mail />
						</a>
						{['whatsapp', 'github', 'linkedin'].map((id) => (
							<a key={id} href={social(id).url} target='_blank' rel='noreferrer' className={`phone-icon app-${id}`} aria-label={social(id).label}>
								<BrandIcon id={id} size={32} />
							</a>
						))}
					</div>
				</div>

				{screen && (
					<div className='phone-screen' key={screen} style={{ transformOrigin: origin }} data-screen={screen}>
						{live && <LiveApp project={live} />}
						{screen === 'messages' && <MessagesScreen />}
						{screen === 'experience' && <ExperienceScreen />}
						{screen === 'toolkit' && <ToolkitScreen />}
						<button type='button' className='phone-bar' ref={barRef} onClick={() => setScreen(null)}>
							<span className='phone-bar-line' />
							Home
						</button>
					</div>
				)}
			</div>
			<p className='phone-note' aria-live='polite'>
				{live ? live.appNote : 'Tap an app to open it.'}
			</p>
		</div>
	);
};

export default Phone;
