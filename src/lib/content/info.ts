import type { Locale } from '#lib/i18n.ts';

/** Copy for the static pages: guidelines, about, contact, error. */

export interface Section {
	title: string;
	text: string;
	points?: string[];
}

interface InfoContent {
	guidelines: { eyebrow: string; title: string; intro: string; updated: string; sections: Section[]; outro: string };
	about: {
		eyebrow: string;
		title: string;
		intro: string;
		sections: Section[];
		cta: { title: string; text: string; button: string };
	};
	contact: {
		eyebrow: string;
		title: string;
		intro: string;
		channels: { label: string; value: string; href: string; text: string }[];
		note: string;
	};
	error: { notFound: string; notFoundText: string; generic: string; genericText: string; home: string; members: string };
}

export const info: Record<Locale, InfoContent> = {
	ru: {
		guidelines: {
			eyebrow: 'Сообщество',
			title: 'Правила.',
			intro: 'Women4Women Games — пространство, где можно спросить «глупый» вопрос, показать сырой прототип и получить честный, но бережный фидбек. Эти правила помогают его таким сохранить.',
			updated: 'Обновлено: декабрь 2026',
			sections: [
				{
					title: 'Уважение прежде всего',
					text: 'Мы разные по опыту, возрасту, специальности и взглядам. Это наша сила.',
					points: [
						'Никаких оскорблений, травли, сексизма, расизма, гомофобии и трансфобии.',
						'Критикуйте работу, а не человека.',
						'Не обесценивайте начинающих: все когда-то делали первую игру.'
					]
				},
				{
					title: 'Фидбек, который помогает',
					text: 'Плейтесты и ревью — сердце сообщества. Хороший отзыв конкретный и отвечает на вопрос, который задала автор.',
					points: [
						'Сначала то, что работает, потом — что можно улучшить.',
						'Говорите о своём опыте: «мне было непонятно», а не «это плохо».',
						'Если автор просит фидбек только по одной теме — уважайте это.'
					]
				},
				{
					title: 'Чужая работа — чужая',
					text: 'Проекты, билды и материалы, которыми делятся участницы, принадлежат их авторам.',
					points: [
						'Не публикуйте и не пересылайте чужие билды, скриншоты и документы без разрешения.',
						'Соблюдайте NDA и просьбы о конфиденциальности.',
						'Указывайте авторство, если ссылаетесь на чужую работу.'
					]
				},
				{
					title: 'Публикации на сайте',
					text: 'Статьи и карточки игр проходят модерацию перед публикацией.',
					points: [
						'Пишите о своём опыте и своих проектах, без скрытой рекламы.',
						'Используйте только изображения, на которые у вас есть права.',
						'Модераторы могут попросить правки или отклонить материал — с объяснением причины.'
					]
				},
				{
					title: 'Безопасность',
					text: 'Мы бережём личные данные участниц.',
					points: [
						'Не публикуйте чужие контакты, адреса и личную информацию.',
						'Не пишите в личку с непрошенными предложениями, не связанными с геймдевом.',
						'О любом неприятном случае сообщайте модераторам — анонимно, если нужно.'
					]
				},
				{
					title: 'Если правила нарушены',
					text: 'Модераторы сначала напишут лично и попросят исправить ситуацию. При повторных или серьёзных нарушениях — временная или постоянная блокировка. Спорное решение можно обсудить с другой модераторкой.'
				}
			],
			outro: 'Есть вопрос или хотите сообщить о нарушении? Напишите нам через страницу контактов.'
		},
		about: {
			eyebrow: '02 / О нас',
			title: 'О нас.',
			intro: 'Women4Women Games — сообщество женщин в геймдеве: разработчиц, художниц, геймдизайнеров, сценаристок, тестировщиц и продюсеров. Мы помогаем друг другу делать игры.',
			sections: [
				{
					title: 'Зачем мы это делаем',
					text: 'В геймдеве женщин всё ещё меньше, и многие из нас работают в одиночку или оказываются единственными в команде. Нам не хватало места, где можно спросить совета у тех, кто понимает, найти плейтестеров для прототипа или соавторку для джема. Поэтому мы сделали его сами.'
				},
				{
					title: 'Что мы делаем',
					text: 'Всё строится на взаимопомощи: сегодня помогаете вы, завтра — вам.',
					points: [
						'Плейтесты — участницы играют в проекты друг друга и дают структурированный фидбек.',
						'Помощь в разработке — менторство, ревью кода, арта, дизайна и питчей.',
						'Журнал — статьи, интервью и обзоры, которые пишут участницы.',
						'Каталог проектов — витрина игр, которые мы делаем.'
					]
				},
				{
					title: 'Кто может вступить',
					text: 'Женщины и небинарные люди, которые делают игры или хотят начать, — на любом уровне, от студенток до ведущих специалисток. Мы просим заполнить короткую заявку, чтобы сохранить пространство безопасным.'
				}
			],
			cta: {
				title: 'Давайте делать игры вместе',
				text: 'Заполните заявку — модераторы ответят в течение пары дней.',
				button: 'Вступить'
			}
		},
		contact: {
			eyebrow: 'Связь',
			title: 'Контакты.',
			intro: 'По вопросам вступления, модерации, партнёрств и прессы.',
			channels: [
				{ label: 'Почта', value: 'hello@example.com', href: 'mailto:hello@example.com', text: 'Общие вопросы, пресса и партнёрства.' },
				{ label: 'Telegram', value: '@w4w_games', href: '#', text: 'Новости и анонсы плейтестов.' },
				{ label: 'Discord', value: 'W4W Games', href: '#', text: 'Основное общение сообщества — для участниц.' }
			],
			note: 'Сообщить о нарушении правил можно анонимно — напишите любой модераторке в Discord или на почту.'
		},
		error: {
			notFound: 'Страница не найдена.',
			notFoundText: 'Возможно, её переместили или ссылка с опечаткой.',
			generic: 'Что-то сломалось.',
			genericText: 'Мы уже знаем. Попробуйте обновить страницу чуть позже.',
			home: 'На главную',
			members: 'К участницам'
		}
	},
	en: {
		guidelines: {
			eyebrow: 'Community',
			title: 'Guidelines.',
			intro: 'Women4Women Games is a place to ask the "silly" question, show a rough prototype and get honest but kind feedback. These guidelines help keep it that way.',
			updated: 'Updated: December 2026',
			sections: [
				{
					title: 'Respect first',
					text: 'We differ in experience, age, craft and views. That is our strength.',
					points: [
						'No insults, harassment, sexism, racism, homophobia or transphobia.',
						'Critique the work, not the person.',
						'Don’t dismiss beginners: everyone made a first game once.'
					]
				},
				{
					title: 'Feedback that helps',
					text: 'Playtests and reviews are the heart of the community. Good feedback is specific and answers the question the author asked.',
					points: [
						'Start with what works, then what could be better.',
						'Speak from your experience: "I was confused", not "this is bad".',
						'If the author asks for feedback on one topic only, respect that.'
					]
				},
				{
					title: 'Their work is theirs',
					text: 'Projects, builds and materials members share belong to their authors.',
					points: [
						'Don’t publish or forward others’ builds, screenshots or documents without permission.',
						'Honour NDAs and requests for confidentiality.',
						'Credit the author when you reference someone’s work.'
					]
				},
				{
					title: 'Publishing on the site',
					text: 'Articles and game pages are reviewed by moderators before they go live.',
					points: [
						'Write about your own experience and projects, with no hidden advertising.',
						'Only use images you have the rights to.',
						'Moderators may ask for edits or decline a submission, always with a reason.'
					]
				},
				{
					title: 'Safety',
					text: 'We protect our members’ personal data.',
					points: [
						'Don’t post other people’s contacts, addresses or personal information.',
						'No unsolicited DMs unrelated to game development.',
						'Report anything that made you uncomfortable to the moderators, anonymously if you prefer.'
					]
				},
				{
					title: 'When rules are broken',
					text: 'Moderators will first reach out privately and ask to fix the situation. Repeated or serious violations lead to a temporary or permanent ban. You can ask another moderator to review a disputed decision.'
				}
			],
			outro: 'Have a question or want to report something? Reach us via the contact page.'
		},
		about: {
			eyebrow: '02 / About',
			title: 'About us.',
			intro: 'Women4Women Games is a community of women in game development: developers, artists, designers, writers, QA and producers. We help each other make games.',
			sections: [
				{
					title: 'Why we exist',
					text: 'There are still fewer women in games, and many of us work solo or end up the only woman on the team. We lacked a place to ask advice from people who get it, find playtesters for a prototype or a partner for a jam. So we built one.'
				},
				{
					title: 'What we do',
					text: 'Everything runs on mutual help: today you help, tomorrow you get help.',
					points: [
						'Playtesting: members play each other’s projects and give structured feedback.',
						'Dev support: mentoring and reviews of code, art, design and pitches.',
						'Journal: articles, interviews and reviews written by members.',
						'Projects: a showcase of the games we make.'
					]
				},
				{
					title: 'Who can join',
					text: 'Women and non-binary people who make games or want to start, at any level, from students to leads. We ask for a short application to keep the space safe.'
				}
			],
			cta: {
				title: 'Let’s build games together',
				text: 'Fill in the application and moderators will reply within a couple of days.',
				button: 'Join us'
			}
		},
		contact: {
			eyebrow: 'Contact',
			title: 'Contact.',
			intro: 'For membership, moderation, partnerships and press.',
			channels: [
				{ label: 'Email', value: 'hello@example.com', href: 'mailto:hello@example.com', text: 'General questions, press and partnerships.' },
				{ label: 'Telegram', value: '@w4w_games', href: '#', text: 'News and playtest announcements.' },
				{ label: 'Discord', value: 'W4W Games', href: '#', text: 'Where the community talks, for members.' }
			],
			note: 'You can report a guideline violation anonymously: message any moderator on Discord or by email.'
		},
		error: {
			notFound: 'Page not found.',
			notFoundText: 'It may have moved, or the link has a typo.',
			generic: 'Something broke.',
			genericText: 'We’re on it. Please try again a bit later.',
			home: 'Go home',
			members: 'Browse members'
		}
	}
};
