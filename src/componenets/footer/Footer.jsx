import './footer.css';

const Footer = () => {
	return (
		<footer className='footer'>
			<div className='footer-container container'>
				<h1 className='footer-title'>HUSSEIN YUSUF</h1>

				<ul className='footer-list'>
					<li>
						<a href='#about' className='footer-link'>
							About
						</a>
					</li>
					<li>
						<a href='#projects' className='footer-link'>
							Projects
						</a>
					</li>
					<li>
						<a href='#testimonials' className='footer-link'>
							Testimonials
						</a>
					</li>
				</ul>

				<div className='footer-social'>
					<a
						href='https://github.com/haycodes'
						target='_blank'
						rel='noreferrer'
						className='footer-social-link'
					>
						<i class='bx bxl-github'></i>
					</a>
					<a
						href='https://x.com/elonboyyyy'
						target='_blank'
						rel='noreferrer'
						className='footer-social-link'
					>
						<i className='bx bxl-twitter'></i>
					</a>
					<a
						href='https://www.linkedin.com/in/this-is-hussein'
						target='_blank'
						rel='noreferrer'
						className='footer-social-link'
					>
						<i className='bx bxl-linkedin'></i>
					</a>
				</div>

				<span className='footer-copy'>&#169; Hussein Yusuf.</span>
			</div>
		</footer>
	);
};

export default Footer;
