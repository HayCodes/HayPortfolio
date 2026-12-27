import { useEffect, useRef } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import BrandIcon from './BrandIcon';

const ProjectDialog = ({ project, onClose, onRun }) => {
	const ref = useRef(null);

	useEffect(() => {
		const dialog = ref.current;
		if (project && !dialog.open) dialog.showModal();
		if (!project && dialog.open) dialog.close();
	}, [project]);

	return (
		<dialog
			ref={ref}
			className='dialog project-dialog'
			aria-labelledby='project-title'
			onClose={onClose}
			onClick={(event) => event.target === ref.current && ref.current.close()}
		>
			{project && (
				<div className='dialog-body'>
					<button type='button' className='icon-button dialog-close' onClick={() => ref.current.close()} aria-label='Close'>
						<X size={20} />
					</button>
					<div className={`work-frame is-${project.kind}`} style={{ backgroundColor: project.tint }}>
						<img src={project.image} alt={`${project.name} screenshot`} />
					</div>
					<div className='project-text'>
						<h2 id='project-title'>{project.name}</h2>
						<p>{project.body}</p>
						<ul className='chips' aria-label='Built with'>
							{project.stack.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
						<div className='project-links'>
							{project.app && (
								<button type='button' className='button button-ink' onClick={() => onRun(project.id)}>
									<Play size={18} /> Open on the phone
								</button>
							)}
							{project.links?.map((link) => (
								<a key={link.url} className='button button-ink' href={link.url} target='_blank' rel='noreferrer'>
									{link.label} <ArrowUpRight size={18} />
								</a>
							))}
							{project.source && (
								<a className='button button-line' href={project.source} target='_blank' rel='noreferrer'>
									<BrandIcon id='github' size={18} /> Source code
								</a>
							)}
						</div>
					</div>
				</div>
			)}
		</dialog>
	);
};

export default ProjectDialog;
