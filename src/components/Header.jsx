import { useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { profile } from '../data/profile';
import { useActiveSection } from '../lib/hooks';

const LINKS = [
	{ id: 'work', label: 'Work' },
	{ id: 'about', label: 'About' },
	{ id: 'words', label: 'Words' },
];
const IDS = ['work', 'about', 'words', 'contact'];

const Header = ({ theme, onToggleTheme, onOpenMenu }) => {
	const active = useActiveSection(IDS);
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);

	return (
		<header className='header'>
			<nav className='nav' aria-label='Main'>
				<a href='#top' className='nav-name' onClick={close}>
					{profile.name}
				</a>

				<ul className={open ? 'nav-links is-open' : 'nav-links'} id='nav-links'>
					{LINKS.map((link) => (
						<li key={link.id}>
							<a href={`#${link.id}`} aria-current={active === link.id ? 'true' : undefined} onClick={close}>
								{link.label}
							</a>
						</li>
					))}
				</ul>

				<div className='nav-actions'>
					<button type='button' className='icon-button' onClick={onOpenMenu} aria-label='Search the site' title='Search (Ctrl or ⌘ K)'>
						<Search size={18} />
					</button>
					<button
						type='button'
						className='icon-button'
						onClick={onToggleTheme}
						aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
					>
						{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
					</button>
					<a href='#contact' className='button button-ink nav-cta' onClick={close}>
						Contact
					</a>
					<button
						type='button'
						className='icon-button nav-toggle'
						onClick={() => setOpen((value) => !value)}
						aria-expanded={open}
						aria-controls='nav-links'
						aria-label={open ? 'Close navigation' : 'Open navigation'}
					>
						{open ? <X size={20} /> : <Menu size={20} />}
					</button>
				</div>
			</nav>
		</header>
	);
};

export default Header;
