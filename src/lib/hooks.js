import { useCallback, useEffect, useState } from 'react';
import { profile } from '../data/profile';

export const useTheme = () => {
	const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');

	const toggleTheme = useCallback(() => {
		setTheme((current) => {
			const next = current === 'dark' ? 'light' : 'dark';
			document.documentElement.dataset.theme = next;
			try {
				localStorage.setItem('theme', next);
			} catch {
				// Storage can be blocked; the theme still applies for this visit.
			}
			return next;
		});
	}, []);

	return [theme, toggleTheme];
};

const formatter = new Intl.DateTimeFormat('en-GB', {
	hour: '2-digit',
	minute: '2-digit',
	timeZone: profile.timeZone,
});

export const useLocalTime = () => {
	const [time, setTime] = useState(() => formatter.format(new Date()));

	useEffect(() => {
		const id = setInterval(() => setTime(formatter.format(new Date())), 5000);
		return () => clearInterval(id);
	}, []);

	return time;
};

export const useActiveSection = (ids) => {
	const [active, setActive] = useState(null);

	useEffect(() => {
		const update = () => {
			const line = window.innerHeight * 0.4;
			let current = null;
			for (const id of ids) {
				const el = document.getElementById(id);
				if (el && el.getBoundingClientRect().top <= line) current = id;
			}
			setActive(current);
		};
		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	}, [ids]);

	return active;
};

export const useCopyEmail = () => {
	const [state, setState] = useState('idle');

	const copy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(profile.email);
			setState('copied');
		} catch {
			setState('failed');
		}
		setTimeout(() => setState('idle'), 2500);
	}, []);

	return [state, copy];
};

export const scrollToId = (id) => document.getElementById(id)?.scrollIntoView();
