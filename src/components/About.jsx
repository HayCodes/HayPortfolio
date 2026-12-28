import { ChevronDown, Download } from 'lucide-react';
import { about, experience, profile, toolkit } from '../data/profile';

const About = () => (
	<section className='section' id='about'>
		<div className='about'>
			<div className='about-text'>
				<h2>About me</h2>
				{about.map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
				<ol className='jobs' aria-label='Experience and education'>
					{experience.map((job) => (
						<li key={job.place}>
							<span className='job-period'>{job.period ?? 'Education'}</span>
							<span>
								<strong>{job.place}</strong>
								{job.role}
							</span>
						</li>
					))}
				</ol>
				<a className='button button-line' href={profile.cv} download='Hussein Yusuf CV.pdf'>
					Download CV <Download size={18} />
				</a>
			</div>
			<img className='about-photo' src='/work/hussein.webp' alt='Hussein in a cap and sunglasses' width='720' height='860' loading='lazy' />
		</div>

		<details className='toolkit'>
			<summary>
				My toolkit <ChevronDown size={22} />
			</summary>
			<dl className='tools'>
				{toolkit.map((row) => (
					<div key={row.group}>
						<dt>{row.group}</dt>
						<dd>{row.items.join(', ')}</dd>
					</div>
				))}
			</dl>
		</details>
	</section>
);

export default About;
