import { useCallback, useEffect, useState } from 'react';
import About from './components/About';
import CommandMenu from './components/CommandMenu';
import Contact from './components/Contact';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectDialog from './components/ProjectDialog';
import Words from './components/Words';
import Work from './components/Work';
import { projects } from './data/profile';
import { scrollToId, useTheme } from './lib/hooks';

function App() {
	const [theme, toggleTheme] = useTheme();
	const [screen, setScreen] = useState(null);
	const [projectId, setProjectId] = useState(null);
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		const handleKey = (event) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault();
				setMenuOpen((open) => !open);
			}
		};
		window.addEventListener('keydown', handleKey);
		return () => window.removeEventListener('keydown', handleKey);
	}, []);

	const openScreen = useCallback((id) => {
		setScreen(id);
		if (id) scrollToId('phone');
	}, []);

	const runApp = useCallback(
		(id) => {
			setProjectId(null);
			openScreen(id);
		},
		[openScreen]
	);

	return (
		<>
			<a className='skip-link' href='#main'>
				Skip to content
			</a>
			<Header theme={theme} onToggleTheme={toggleTheme} onOpenMenu={() => setMenuOpen(true)} />
			<main id='main'>
				<Hero screen={screen} setScreen={openScreen} theme={theme} onToggleTheme={toggleTheme} />
				<Work onOpen={setProjectId} />
				<About />
				<Words />
				<Contact />
			</main>
			<ProjectDialog project={projects.find((p) => p.id === projectId)} onClose={() => setProjectId(null)} onRun={runApp} />
			<CommandMenu
				open={menuOpen}
				onClose={() => setMenuOpen(false)}
				onOpenProject={setProjectId}
				onRun={runApp}
				onToggleTheme={toggleTheme}
			/>
		</>
	);
}

export default App;
