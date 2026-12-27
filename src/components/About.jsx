import { Download } from 'lucide-react';
import { about, experience, profile, toolkit } from '../data/profile';

const About = () => (
	<section className='section' id='about'>
		<div className='about'>
			<div className='about-text'>
				<h2>Phone and browser</h2>
				{about.map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
				<a className='button button-line' href={profile.cv} download='Hussein Yusuf CV.pdf'>
					Download CV <Download size={18} />
				</a>
			</div>
			<img className='about-photo' src='/work/hussein.webp' alt='Hussein in a cap and sunglasses' width='720' height='860' loading='lazy' />
		</div>

		<h3 className='sub-head'>Experience</h3>
		<ol className='jobs'>
			{experience.map((job) => (
				<li key={job.place}>
					<span className='job-period'>{job.period}</span>
					<span className='job-place'>
						<strong>{job.place}</strong>
						{job.role}
					</span>
					<span className='job-detail'>{job.detail}</span>
				</li>
			))}
		</ol>

		<h3 className='sub-head'>Toolkit</h3>
		<dl className='tools'>
			{toolkit.map((row) => (
				<div key={row.group}>
					<dt>{row.group}</dt>
					<dd>{row.items.join(', ')}</dd>
				</div>
			))}
		</dl>
	</section>
);

export default About;
