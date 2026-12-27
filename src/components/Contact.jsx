import { Check, Copy, Send } from 'lucide-react';
import { profile, socials } from '../data/profile';
import { useCopyEmail } from '../lib/hooks';
import { useContactForm } from '../lib/useContactForm';
import BrandIcon from './BrandIcon';

const COPY_LABEL = { idle: 'Copy email', copied: 'Email copied', failed: 'Copy failed' };

const Contact = () => {
	const [copyState, copyEmail] = useCopyEmail();
	const { status, handleSubmit } = useContactForm();
	const sending = status.type === 'sending';

	return (
		<section className='contact' id='contact'>
			<div className='contact-inner'>
				<div className='contact-text'>
					<h2>Have an app in mind?</h2>
					<p>Tell me what it should do and who it’s for.</p>
					<a className='contact-email' href={`mailto:${profile.email}`}>
						{profile.email}
					</a>
					<button type='button' className='button button-line' onClick={copyEmail} aria-live='polite'>
						{copyState === 'copied' ? <Check size={18} /> : <Copy size={18} />} {COPY_LABEL[copyState]}
					</button>
					<ul className='socials'>
						{socials.map((item) => (
							<li key={item.id}>
								<a href={item.url} target='_blank' rel='noreferrer'>
									<BrandIcon id={item.id} />
									<strong>{item.label}</strong>
									<span>{item.handle}</span>
								</a>
							</li>
						))}
					</ul>
				</div>

				<form className='form' onSubmit={handleSubmit}>
					<label htmlFor='name'>Name</label>
					<input id='name' name='name' type='text' autoComplete='name' required disabled={sending} />

					<label htmlFor='email'>Email</label>
					<input id='email' name='email' type='email' autoComplete='email' required disabled={sending} />

					<label htmlFor='project'>Message</label>
					<textarea id='project' name='project' rows='6' required disabled={sending} />

					<button type='submit' className='button button-ink' disabled={sending}>
						{sending ? 'Sending' : 'Send message'} <Send size={18} />
					</button>
					<p className={`form-status is-${status.type}`} role='status'>
						{status.text}
					</p>
				</form>
			</div>
			<footer className='footer'>
				<span>
					© {new Date().getFullYear()} {profile.name}
				</span>
				<a href='#top'>Back to top</a>
			</footer>
		</section>
	);
};

export default Contact;
