import Hand from '../../assets/hand.svg?react';
import Send from '../../assets/send.svg?react';

const Info = () => {
	return (
		<div className='home-info'>
			<h1 className='home-title'>
				Hussein Yusuf <Hand />
			</h1>
			<h3 className='home-subtitle'>FrontEnd Developer</h3>
			<p className='home-description'>
				I’m passionate about transforming ideas into fast, reliable web applications. <br></br>I help startups build and launch clean, functional products using React and Next.js, all while prioritizing best practices and scalable SEO. Let’s create something impactful together!
			</p>

			<a href='#contact' className='button button-flex'>
				Say Hello <Send />
			</a>
		</div>
	);
};

export default Info;
