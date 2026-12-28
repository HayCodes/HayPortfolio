import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/profile';

const FILTERS = [
	{ id: 'all', label: 'All' },
	{ id: 'mobile', label: 'Mobile' },
	{ id: 'web', label: 'Web' },
];

const Work = ({ onOpen }) => {
	const [filter, setFilter] = useState('all');
	const shown = projects.filter((project) => filter === 'all' || project.kind === filter);

	return (
		<section className='section' id='work'>
			<div className='section-head'>
				<h2>Work</h2>
				<div className='segmented' role='group' aria-label='Filter projects'>
					{FILTERS.map((item) => (
						<button key={item.id} type='button' aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>
							{item.label}
						</button>
					))}
				</div>
			</div>

			<ul className='work-grid'>
				{shown.map((project) => (
					<li key={project.id} className={`work-card is-${project.kind}`}>
						<button type='button' onClick={() => onOpen(project.id)}>
							<span className='work-frame' style={{ backgroundColor: project.tint }}>
								<img src={project.image} alt={`${project.name} screenshot`} loading='lazy' />
							</span>
							<span className='work-caption'>
								<span>
									<span className='work-name'>{project.name}</span>
									<span className='work-summary'>{project.summary}</span>
								</span>
								<span className='work-arrow' aria-hidden='true'>
									<ArrowUpRight size={20} />
								</span>
							</span>
						</button>
					</li>
				))}
			</ul>
		</section>
	);
};

export default Work;
