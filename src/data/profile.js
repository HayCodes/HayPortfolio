// Everything the site says about you lives in this file.
// Update it here and the phone, page, command menu and footer all follow.

export const profile = {
	name: 'Hussein Yusuf',
	role: 'Mobile app developer',
	city: 'Lagos, Nigeria',
	timeZone: 'Africa/Lagos',
	email: 'reach.out.to.hussein@gmail.com',
	whatsapp: '2349032469798',
	cv: '/Hussein- Frontend Engineer.pdf',
};

export const socials = [
	{ id: 'github', label: 'GitHub', handle: 'HayCodes', url: 'https://github.com/HayCodes' },
	{ id: 'linkedin', label: 'LinkedIn', handle: 'this-is-hussein', url: 'https://www.linkedin.com/in/this-is-hussein' },
	{ id: 'x', label: 'X', handle: '@elonboyyyy', url: 'https://x.com/elonboyyyy' },
	{ id: 'whatsapp', label: 'WhatsApp', handle: 'Chat with me', url: `https://wa.me/${profile.whatsapp}?text=Hello%20Hussein` },
];

export const about = [
	'I started on the web in 2022 and spent nearly three years shipping React and Next.js products: chat, video calls and a student deals platform. Now I build mobile apps with Flutter.',
	'The web work still shows. I care about load time, slow connections and what a screen does when a request fails, because chat and video calls taught me to.',
];

export const experience = [
	{
		period: '2026 – Now',
		place: 'Mobile app development',
		role: 'Flutter and Dart',
		detail: 'Building Oasis, a furniture store app, and Gamblr, a gaming app interface.',
	},
	{
		period: 'Jan – Sep 2025',
		place: 'Minutly',
		role: 'Frontend engineer, remote',
		detail: 'Built real-time calls on Agora and sign-in with Firebase Auth, then made calls hold up on slow connections.',
	},
	{
		period: 'May 2024 – Jul 2025',
		place: 'DialMe',
		role: 'Frontend engineer, remote',
		detail: 'Built real-time chat with Socket.IO, added multiple languages and cut media costs by 80% with Cloudinary and caching.',
	},
	{
		period: 'Feb 2023 – Mar 2024',
		place: 'Unideals',
		role: 'Frontend engineer, remote',
		detail: 'Added OneSignal notifications and improved organic search traffic by 60%.',
	},
	{
		period: '2019 – 2024',
		place: 'University of Ilorin',
		role: 'B.Sc. Biochemistry',
		detail: null,
	},
];

export const toolkit = [
	{ group: 'Mobile', items: ['Flutter', 'Dart', 'BLoC', 'GoRouter', 'Dio', 'GetIt'] },
	{ group: 'Web', items: ['TypeScript', 'React', 'Next.js', 'Vue', 'Tailwind CSS', 'TanStack', 'Redux'] },
	{ group: 'Real-time and services', items: ['Agora', 'Socket.IO', 'Firebase', 'OneSignal', 'Cloudinary'] },
	{ group: 'Shipping', items: ['Git', 'GitHub Actions', 'REST APIs', 'Vercel', 'Netlify'] },
];

export const projects = [
	{
		id: 'oasis',
		name: 'Oasis',
		kind: 'mobile',
		summary: 'A furniture store app with browsing, categories and product pages.',
		body: 'Built with Flutter and split by feature, with BLoC for state and GoRouter for navigation. It has sign-in, password reset, sorting, grid and list views, loading skeletons and a retry screen for when a request fails.',
		stack: ['Flutter', 'Dart', 'BLoC', 'GoRouter', 'Dio'],
		image: '/work/oasis.webp',
		tint: '#d9d4f7',
		source: 'https://github.com/HayCodes/Oasis-App',
		app: '/apps/oasis/index.html',
		appNote: 'This is the real app running on sample products. Sign-in is off in the demo.',
	},
	{
		id: 'gamblr',
		name: 'Gamblr',
		kind: 'mobile',
		summary: 'Onboarding, sign-up and PIN security for a gaming app.',
		body: 'A Flutter build of the full entry flow: animated splash, onboarding carousel, sign-up, one-time code, PIN creation, identity check and password reset. It is an interface demo, so any details you type stay on the page.',
		stack: ['Flutter', 'Dart', 'Material 3'],
		image: '/work/gamblr.webp',
		tint: '#bfe3c6',
		source: 'https://github.com/HayCodes/Gamblr-App',
		app: '/apps/gamblr/index.html',
		appNote: 'This is the real app. It is a demo, so use made-up details.',
	},
	{
		id: 'fotolab',
		name: 'FotoLab',
		kind: 'web',
		summary: 'Turns a portrait into a correctly sized passport photo and print sheet.',
		body: 'A Next.js and FastAPI app that crops to official photo sizes, replaces backgrounds and lays out sheets for printing. It works on the original pixels and never regenerates a face.',
		stack: ['Next.js', 'TypeScript', 'FastAPI', 'Python'],
		image: '/work/fotolab.webp',
		tint: '#c9d8ff',
		source: 'https://github.com/HayCodes/FotoLab',
	},
	{
		id: 'dialme',
		name: 'DialMe',
		kind: 'web',
		summary: 'Paid private messaging between creators and their audience.',
		body: 'A real-time messaging platform where people pay only when they want to chat. I worked on the chat itself, language support and media handling.',
		stack: ['Next.js', 'TypeScript', 'Socket.IO', 'Tailwind CSS'],
		image: '/work/dialme.webp',
		tint: '#b9d6cb',
		live: 'https://dialme.chat',
	},
	{
		id: 'dialme-now',
		name: 'DialMe Now',
		kind: 'web',
		summary: 'Video and audio calls from a shared link. Formerly Minutly.',
		body: 'A call app built on Agora, with video, audio-only calls and a layout made for phones first. I focused on keeping calls going when the connection is weak.',
		stack: ['Next.js', 'Agora', 'Firebase Auth', 'Tailwind CSS'],
		image: '/work/dialme-now.webp',
		tint: '#f6c9cf',
		live: 'https://dialme.now',
	},
	{
		id: 'unideals',
		name: 'Unideals',
		kind: 'web',
		summary: 'Student discounts across the Middle East and North Africa.',
		body: 'A deals platform that collects student offers from brands and retailers. I added push notifications and worked on search visibility and interface performance.',
		stack: ['Next.js', 'OneSignal', 'Tailwind CSS'],
		image: '/work/unideals.webp',
		tint: '#ffd0bf',
		live: 'https://myunideals.com',
	},
	{
		id: 'solnest',
		name: 'SolNest',
		kind: 'web',
		summary: 'Waitlist page for a savings product on Solana.',
		body: 'A launch page that explains the product and collects email addresses, then notifies people when the waitlist closes.',
		stack: ['Next.js', 'TypeScript', 'Python', 'Tailwind CSS'],
		image: '/work/solnest.webp',
		tint: '#b8c4ee',
	},
];

export const testimonials = [
	{
		name: 'Okiki Omisande',
		title: 'Blockchain security researcher',
		link: 'https://www.linkedin.com/in/okiki-omisande-b672a7229',
		quote: 'Hussein is the kind of developer who makes hard things feel straightforward. We’ve worked together on projects where things got messy fast — and every time, he brought structure, patience, and a sharp eye for what actually matters. He doesn’t just write code, he thinks in systems, and that’s rare. Any team would be lucky to have him.',
	},
	{
		name: 'Felix Dawodu',
		title: 'Software developer',
		link: 'https://www.linkedin.com/in/felix-dawodu-ba2b08211',
		quote: 'Working with Hussein has been a consistently smooth experience. He’s methodical, proactive, and always willing to dig deep into tricky problems. On our recent project, I particularly admired how quickly he could turn feedback into elegant solutions. You definitely want him on your team.',
	},
	{
		name: 'Oluwasegun Babalola',
		title: 'UI/UX designer',
		link: null,
		quote: 'Hussein is a developer with a rare eye for user-centric design. His knack for rapid iteration and attention to detail ensured a seamless bridge between UX and implementation. He’s the kind of technical partner who elevates both product and process.',
	},
	{
		name: 'Alamutu Khalid',
		title: 'Full-stack engineer',
		link: 'https://www.linkedin.com/in/alamutu-khalid',
		quote: 'We’ve collaborated on multiple projects. Hussein has a sharp eye for detail and moves fast. He brings energy, curiosity, and a real drive to ship functional code. He’s the type of engineer you want in your team.',
	},
];

// The scripted chat inside the phone's Messages app.
export const chat = [
	{ ask: 'What do you build?', reply: 'Mobile apps with Flutter. Before that, web apps with React and Next.js.' },
	{ ask: 'Can I try one?', reply: 'Yes. Go back to the home screen and tap Gamblr or Oasis. Both are the real apps.' },
	{ ask: 'What did you do before mobile?', reply: 'Frontend for DialMe, Minutly and Unideals: chat, video calls and student deals.' },
	{ ask: 'How do I reach you?', reply: `Email ${profile.email}, or use the form at the bottom of this page.` },
];
