import './about.css';
import FilesSVG from '../../assets/files.svg?react';
import Info from './Info';
import MyCV from "/Hussein- Frontend Engineer.pdf"
import MyAvatar from "/my avatar.png"

const About = () => {
	return (
		<section className='about section' id='about'>
			<h2 className='section-title'>About Me</h2>
			<span className='section-subtitle'>My Introduction</span>

			<div className='about-container container grid'>
				<img
					src={MyAvatar}
					alt='about__img'
					className='about-img'
				/>

				<div className='about-data'>
					<Info />

					<p className='about-description'>
						Hi! I'm a frontend developer dedicated to helping founders and small teams bring their ideas to life. Using React, Next.js, and TailwindCSS, I create responsive UIs and tackle everything from MVPs to bug fixes. I value clear communication and collaboration, ensuring we’re aligned as we build your vision. Let’s connect and create something amazing!
					</p>

					<a
						download
href={MyCV}						target='_blank'
						rel='noreferrer'
						className='button button-flex'
					>
						Download CV <FilesSVG />
					</a>
				</div>
			</div>
		</section>
	);
};

export default About;
