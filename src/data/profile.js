// Everything the site says about you lives in this file.
// Update it here and the phone, page, command menu and footer all follow.

export const profile = {
	name: 'Hussein Yusuf',
	role: 'Software Engineer',
	city: 'Lagos, Nigeria',
	timeZone: 'Africa/Lagos',
	email: 'reach.out.to.hussein@gmail.com',
	whatsapp: '2349032469798',
	cv: '/hussein-yusuf-cv.pdf',
};

export const socials = [
	{ id: 'github', label: 'GitHub', handle: 'HayCodes', url: 'https://github.com/HayCodes' },
	{ id: 'linkedin', label: 'LinkedIn', handle: 'this-is-hussein', url: 'https://www.linkedin.com/in/this-is-hussein' },
	{ id: 'x', label: 'X', handle: '@reach_hussein', url: 'https://x.com/reach_hussein' },
	{ id: 'whatsapp', label: 'WhatsApp', handle: 'Chat with me', url: `https://wa.me/${profile.whatsapp}?text=Hello%20Hussein` },
];

export const about = [
	'I build mobile apps with Flutter and web apps with Next.js. My mobile work is live on the App Store and Google Play: staff scheduling and task boards for Radiant diGiLog, and paid chat and calls for DialMe.',
	'Right now I’m at GoonTrip, building a travel web app where people search flights, buy eSIMs and collect a whole trip in one bag.',
];

export const experience = [
	{
		period: 'May 2026 – Now',
		place: 'GoonTrip',
		role: 'Frontend engineer',
	},
	{
		period: 'Mar – Aug 2026',
		place: 'Radiant diGiLog',
		role: 'Mobile engineer',
	},
	{
		period: 'Nov 2025 – Mar 2026',
		place: 'Minutly',
		role: 'Software engineer',
	},
	{
		period: 'Dec 2023 – Sep 2025',
		place: 'DialMe',
		role: 'Software engineer',
	},
	{
		period: 'Feb 2023 – Mar 2024',
		place: 'Unideals',
		role: 'Frontend engineer',
	},
	{
		period: null,
		place: 'University of Ilorin',
		role: 'B.Sc. Biochemistry',
	},
];

export const toolkit = [
	{ group: 'Mobile', items: ['Flutter', 'Dart', 'Android Studio', 'Xcode', 'App Store and Play Store releases'] },
	{ group: 'Architecture', items: ['Clean Architecture', 'BLoC', 'Riverpod', 'GetIt', 'Dio'] },
	{ group: 'Web', items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'] },
	{ group: 'Real-time and services', items: ['Agora', 'Socket.IO', 'Firebase', 'Stripe', 'OneSignal', 'Cloudinary'] },
	{ group: 'Tools', items: ['Git', 'GitHub Actions', 'Figma', 'Jira', 'Trello'] },
];

export const projects = [
	{
		id: 'digilog',
		name: 'Radiant diGiLog',
		kind: 'mobile',
		summary: 'A workforce app for shifts, tasks, attendance and leave.',
		body: 'I shipped four modules of this Flutter app: tasks, shift scheduling, leave and notes. That included a drag-and-drop Kanban board, open shifts that staff can claim or trade with admin approval, and leave balances worked out from company policy.',
		stack: ['Flutter', 'Riverpod', 'Clean Architecture', 'Dio', 'Firebase'],
		image: '/work/digilog.webp',
		tint: '#c9b8f5',
		links: [
			{ label: 'App Store', url: 'https://apps.apple.com/us/app/radiant-digilog/id6766849964' },
			{ label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.digilog.app' },
		],
	},
	{
		id: 'dialme',
		name: 'DialMe',
		kind: 'mobile',
		summary: 'Paid private chat and calls between creators and their audience.',
		body: 'I worked on DialMe across Flutter and Next.js: real-time chat, video and audio calls for up to 10 people, several languages and cheaper media handling. The web and Android apps are now called Midnight Talk.',
		stack: ['Flutter', 'Next.js', 'Agora', 'Socket.IO', 'Cloudinary'],
		image: '/work/dialme.webp',
		tint: '#b9d6cb',
		links: [
			{ label: 'App Store', url: 'https://apps.apple.com/us/app/dialme/id6749075896' },
			{ label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=app.dialme' },
			{ label: 'Web app', url: 'https://dialme.chat' },
		],
	},
	{
		id: 'oasis',
		name: 'Oasis',
		kind: 'mobile',
		summary: 'A furniture store app with browsing, categories and product pages.',
		body: 'Built with Flutter and split by feature, with BLoC for state and GoRouter for navigation. It has sign-in, password reset, a filterable shop, sorting, loading skeletons and a retry screen for when a request fails.',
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
		id: 'midnight-talk',
		name: 'Midnight Talk',
		kind: 'web',
		summary: 'Video and audio calls from a shared link. Formerly DialMe Now and Minutly.',
		body: 'A call app built on Agora, with video and audio-only calls and a layout made for phones first. I led the frontend redesign and added Stripe payments.',
		stack: ['Flutter', 'Next.js', 'Agora', 'Stripe'],
		image: '/work/midnight-talk.webp',
		tint: '#f6c9cf',
		links: [{ label: 'Visit site', url: 'https://dialme.now' }],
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
		links: [{ label: 'Visit site', url: 'https://myunideals.com' }],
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
	{ ask: 'What do you build?', reply: 'Mobile apps with Flutter and web apps with Next.js.' },
	{ ask: 'Can I try one?', reply: 'Yes. Go back to the home screen and tap Gamblr or Oasis. Both are the real apps.' },
	{ ask: 'Where do you work?', reply: 'GoonTrip, on a travel web app with flights, eSIMs and trip planning. Before that, I built Flutter apps at Radiant diGiLog, Minutly and DialMe.' },
	{ ask: 'How do I reach you?', reply: `Email ${profile.email}, or use the form at the bottom of this page.` },
];
