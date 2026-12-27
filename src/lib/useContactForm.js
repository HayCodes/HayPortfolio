import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { profile } from '../data/profile';

// Read each variable by name: using import.meta.env as an object would put
// every VITE_ variable into the public bundle.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const useContactForm = () => {
	const [status, setStatus] = useState({ type: 'idle', text: '' });

	const handleSubmit = async (event) => {
		event.preventDefault();
		const form = event.currentTarget;
		const fields = Object.fromEntries(new FormData(form));
		const params = {
			name: fields.name.trim(),
			email: fields.email.trim(),
			project: fields.project.trim(),
		};

		if (!params.name || !params.email || !params.project) {
			setStatus({ type: 'error', text: 'Fill in your name, email and message, then send again.' });
			return;
		}

		setStatus({ type: 'sending', text: '' });
		try {
			await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, {
				publicKey: PUBLIC_KEY,
			});
			form.reset();
			setStatus({ type: 'success', text: 'Message sent. I’ll reply by email.' });
		} catch (error) {
			console.error('Contact form failed:', error);
			setStatus({ type: 'error', text: `Your message didn’t send. Try again, or email ${profile.email}.` });
		}
	};

	return { status, handleSubmit };
};
