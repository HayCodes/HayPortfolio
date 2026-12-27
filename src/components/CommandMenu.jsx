import { useEffect, useMemo, useRef, useState } from 'react';
import { profile, projects, socials } from '../data/profile';
import { scrollToId } from '../lib/hooks';

const CommandMenu = ({ open, onClose, onOpenProject, onRun, onToggleTheme }) => {
	const ref = useRef(null);
	const listRef = useRef(null);
	const [query, setQuery] = useState('');
	const [index, setIndex] = useState(0);

	useEffect(() => {
		const dialog = ref.current;
		if (open && !dialog.open) {
			setQuery('');
			setIndex(0);
			dialog.showModal();
		}
		if (!open && dialog.open) dialog.close();
	}, [open]);

	const commands = useMemo(
		() => [
			...projects.filter((p) => p.app).map((p) => ({ label: `Open ${p.name} on the phone`, hint: 'App', run: () => onRun(p.id) })),
			...projects.map((p) => ({ label: p.name, hint: 'Project', run: () => onOpenProject(p.id) })),
			{ label: 'Work', hint: 'Section', run: () => scrollToId('work') },
			{ label: 'About and experience', hint: 'Section', run: () => scrollToId('about') },
			{ label: 'What teammates say', hint: 'Section', run: () => scrollToId('words') },
			{ label: 'Contact', hint: 'Section', run: () => scrollToId('contact') },
			...socials.map((s) => ({ label: s.label, hint: 'Link', run: () => window.open(s.url, '_blank', 'noopener') })),
			{ label: 'Email me', hint: 'Link', run: () => window.location.assign(`mailto:${profile.email}`) },
			{ label: 'Switch light or dark mode', hint: 'Setting', run: onToggleTheme },
		],
		[onOpenProject, onRun, onToggleTheme]
	);

	const matches = commands.filter((c) => `${c.label} ${c.hint}`.toLowerCase().includes(query.trim().toLowerCase()));

	const choose = (command) => {
		if (!command) return;
		ref.current.close();
		command.run();
	};

	const move = (next) => {
		setIndex(next);
		listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' });
	};

	const handleKeyDown = (event) => {
		if (event.key === 'ArrowDown' && matches.length) {
			event.preventDefault();
			move((index + 1) % matches.length);
		} else if (event.key === 'ArrowUp' && matches.length) {
			event.preventDefault();
			move((index - 1 + matches.length) % matches.length);
		} else if (event.key === 'Enter') {
			event.preventDefault();
			choose(matches[index]);
		}
	};

	return (
		<dialog
			ref={ref}
			className='dialog command'
			aria-label='Search the site'
			onClose={onClose}
			onClick={(event) => event.target === ref.current && ref.current.close()}
		>
			<div className='dialog-body'>
				<input
					autoFocus
					type='text'
					role='combobox'
					aria-expanded='true'
					aria-controls='command-list'
					aria-activedescendant={matches[index] ? `command-${index}` : undefined}
					aria-label='Search projects, sections and links'
					placeholder='Search projects, sections and links'
					value={query}
					onChange={(event) => {
						setQuery(event.target.value);
						setIndex(0);
					}}
					onKeyDown={handleKeyDown}
				/>
				<ul id='command-list' role='listbox' ref={listRef}>
					{matches.map((command, i) => (
						<li
							key={command.label}
							id={`command-${i}`}
							role='option'
							aria-selected={i === index}
							onMouseMove={() => setIndex(i)}
							onClick={() => choose(command)}
						>
							{command.label} <span>{command.hint}</span>
						</li>
					))}
				</ul>
				{matches.length === 0 && <p className='command-empty'>Nothing matches “{query}”.</p>}
			</div>
		</dialog>
	);
};

export default CommandMenu;
