import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { testimonials } from '../data/profile';

const Words = () => {
	const [index, setIndex] = useState(0);
	const current = testimonials[index];

	return (
		<section className='section' id='words'>
			<h2>What teammates say</h2>
			<div className='words'>
				<div className='words-people' role='group' aria-label='Choose a person'>
					{testimonials.map((person, i) => (
						<button key={person.name} type='button' aria-pressed={i === index} onClick={() => setIndex(i)}>
							<strong>{person.name}</strong>
							{person.title}
						</button>
					))}
				</div>
				<figure className='words-quote' key={current.name} aria-live='polite'>
					<blockquote>{current.quote}</blockquote>
					{current.link && (
						<figcaption>
							<a href={current.link} target='_blank' rel='noreferrer'>
								{current.name} on LinkedIn <ArrowUpRight size={16} />
							</a>
						</figcaption>
					)}
				</figure>
			</div>
		</section>
	);
};

export default Words;
