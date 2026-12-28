import { useEffect, useRef, useState } from 'react';
import { chat, experience, profile, toolkit } from '../../data/profile';

export const LiveApp = ({ project }) => {
	const [status, setStatus] = useState('loading');

	// Flutter announces its first painted frame on its own window, so listen there.
	const handleLoad = (event) => {
		const win = event.currentTarget.contentWindow;
		win.addEventListener('flutter-first-frame', () => setStatus('ready'), { once: true });
		if (win.document.querySelector('flutter-view, flt-glass-pane')) setStatus('ready');
	};

	useEffect(() => {
		const id = setTimeout(() => setStatus((s) => (s === 'loading' ? 'slow' : s)), 15000);
		return () => clearTimeout(id);
	}, []);

	return (
		<div className='live-app'>
			{status !== 'ready' && (
				<div className='live-app-loading' role='status'>
					<strong>{project.name}</strong>
					<span className='live-app-progress' />
					{status === 'slow' ? (
						<span>
							This is taking a while. <a href={project.app}>Open it in the full page</a>
						</span>
					) : (
						<span>Starting the app</span>
					)}
				</div>
			)}
			<iframe src={project.app} title={`${project.name} running live`} onLoad={handleLoad} />
		</div>
	);
};

export const MessagesScreen = () => {
	const [log, setLog] = useState([{ from: 'me', text: `Hi, I’m ${profile.name.split(' ')[0]}. Ask me something.` }]);
	const [typing, setTyping] = useState(false);
	const [asked, setAsked] = useState([]);
	const endRef = useRef(null);
	const timer = useRef(null);

	useEffect(() => () => clearTimeout(timer.current), []);
	useEffect(() => {
		const list = endRef.current;
		list.scrollTop = list.scrollHeight;
	}, [log, typing]);

	const ask = (item) => {
		setAsked((list) => [...list, item.ask]);
		setLog((list) => [...list, { from: 'you', text: item.ask }]);
		setTyping(true);
		timer.current = setTimeout(() => {
			setTyping(false);
			setLog((list) => [...list, { from: 'me', text: item.reply }]);
		}, 900);
	};

	const left = chat.filter((item) => !asked.includes(item.ask));

	return (
		<div className='phone-page phone-messages'>
			<h2>Messages</h2>
			<div className='bubbles' ref={endRef} aria-live='polite'>
				{log.map((message, index) => (
					<p key={index} className={`bubble bubble-${message.from}`}>
						{message.text}
					</p>
				))}
				{typing && (
					<p className='bubble bubble-me bubble-typing' aria-label='Typing'>
						<i />
						<i />
						<i />
					</p>
				)}
			</div>
			<div className='quick-replies'>
				{left.map((item) => (
					<button key={item.ask} type='button' onClick={() => ask(item)} disabled={typing}>
						{item.ask}
					</button>
				))}
				{left.length === 0 && !typing && <a href='#contact'>Send me a real message</a>}
			</div>
		</div>
	);
};

export const ExperienceScreen = () => (
	<div className='phone-page'>
		<h2>Experience</h2>
		<ul className='phone-list'>
			{experience.map((item) => (
				<li key={item.place}>
					<strong>{item.place}</strong>
					<span>{item.role}</span>
					{item.period && <small>{item.period}</small>}
				</li>
			))}
		</ul>
	</div>
);

export const ToolkitScreen = () => (
	<div className='phone-page'>
		<h2>Toolkit</h2>
		{toolkit.map((row) => (
			<section key={row.group} className='phone-tools'>
				<h3>{row.group}</h3>
				<p>{row.items.join(', ')}</p>
			</section>
		))}
	</div>
);
