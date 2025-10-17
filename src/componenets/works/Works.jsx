import { Data } from './Data';
import Work from './Work';
import './works.css';

const Works = () => {
	return (
		<section className='work section' id='projects'>
			<h2 className='section-title'>Projects</h2>
			<span className='section-subtitle'>My most recent works</span>

			<div className='works-container container grid'>
				{Data.map((item) => (
					<Work item={item} key={item.id} />
				))}
			</div>
		</section>
	);
};

export default Works;
