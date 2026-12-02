import type { Locale } from '#lib/i18n.ts';

/**
 * Homepage copy. Swap placeholder projects / members / articles
 * for real data (CMS, markdown via mdsvex, or an API) later.
 */
export type Art = 'lake' | 'ruins' | 'field' | 'snow' | 'lantern';

export interface HomeContent {
	topbar: { left: string; right: string };
	hero: { eyebrow: string; title: string[]; lead: string; cta: string; artLabel: string };
	mission: {
		label: string;
		title: string;
		items: { title: string; text: string; href: string }[];
	};
	projects: {
		label: string;
		title: string;
		viewAll: string;
	};
	people: {
		label: string;
		title: string;
		text: string;
		link: string;
	};
	journal: {
		label: string;
		title: string;
		all: string;
		feature: { kicker: string; title: string; text: string; href: string };
		list: { kicker: string; title: string; href: string }[];
	};
	join: { label: string; title: string; text: string; cta: string };
}

const ru: HomeContent = {
	topbar: { left: 'Независимое геймдев-сообщество', right: 'С 2026' },
	hero: {
		eyebrow: 'Женщины — женщинам',
		title: ['Делаем', 'игры.', 'Вместе.'],
		lead: 'Профессиональное сообщество женщин в игровой индустрии. Создаём, тестируем и развиваем игры вместе.',
		cta: 'Вступить в сообщество',
		artLabel: 'Избранная работа / 01'
	},
	mission: {
		label: '01 / Наша миссия',
		title: 'Что мы делаем.',
		items: [
			{
				title: 'Плейтесты',
				text: 'Тестирование игр и конструктивная обратная связь.',
				href: '/playtesting'
			},
			{
				title: 'Помощь в разработке',
				text: 'Обмен опытом и профессиональная взаимопомощь.',
				href: '/dev-support'
			},
			{
				title: 'Знания',
				text: 'Статьи, встречи и практические знания.',
				href: '/journal'
			}
		]
	},
	projects: {
		label: '02 / Сделано участницами',
		title: 'Избранные проекты.',
		viewAll: 'Все проекты'
	},
	people: {
		label: '03 / Люди',
		title: 'Наше сообщество.',
		text: 'Разработчицы, художницы, геймдизайнеры, тестировщицы и другие специалисты игровой индустрии.',
		link: 'Познакомиться с участницами'
	},
	journal: {
		label: '04 / Журнал',
		title: 'Журнал.',
		all: 'Все статьи',
		feature: {
			kicker: 'Тема / Интервью',
			title: 'Истории за играми.',
			text: 'Анонс главного материала журнала.',
			href: '/journal'
		},
		list: [
			{ kicker: 'Геймдев / 01', title: 'От прототипа к демо', href: '/journal' },
			{ kicker: 'Плейтесты / 02', title: 'Как давать полезный фидбек', href: '/journal' },
			{ kicker: 'Интервью / 03', title: 'Знакомьтесь: разработчицы', href: '/interviews' }
		]
	},
	join: {
		label: '05 / Присоединяйся',
		title: 'Давай делать вместе.',
		text: 'Найди своих людей в GameDev.',
		cta: 'Стать участницей'
	}
};

const en: HomeContent = {
	topbar: { left: 'Independent gamedev community', right: 'Est. 2026' },
	hero: {
		eyebrow: 'By women. For women.',
		title: ['Women', 'building', 'games.', 'Together.'],
		lead: 'A professional community of women in the games industry. We build, playtest and grow games together.',
		cta: 'Join the community',
		artLabel: 'Featured artwork / 01'
	},
	mission: {
		label: '01 / Our mission',
		title: 'What we do.',
		items: [
			{
				title: 'Playtesting',
				text: 'Testing each other’s games and giving constructive feedback.',
				href: '/playtesting'
			},
			{
				title: 'Dev Support',
				text: 'Sharing experience and helping each other professionally.',
				href: '/dev-support'
			},
			{
				title: 'Knowledge',
				text: 'Articles, meetups and practical know-how.',
				href: '/journal'
			}
		]
	},
	projects: {
		label: '02 / Made by our members',
		title: 'Featured projects.',
		viewAll: 'View all'
	},
	people: {
		label: '03 / The people',
		title: 'Meet the community.',
		text: 'Developers, artists, game designers, testers and other specialists from across the games industry.',
		link: 'Meet our members'
	},
	journal: {
		label: '04 / Editorial',
		title: 'The Journal.',
		all: 'All articles',
		feature: {
			kicker: 'Feature / Interview',
			title: 'Stories behind the games.',
			text: 'A preview of the journal’s lead story.',
			href: '/journal'
		},
		list: [
			{ kicker: 'Gamedev / 01', title: 'From prototype to demo', href: '/journal' },
			{ kicker: 'Playtesting / 02', title: 'How to give better feedback', href: '/journal' },
			{ kicker: 'Interview / 03', title: 'Meet the developers', href: '/interviews' }
		]
	},
	join: {
		label: '05 / Join us',
		title: 'Let’s build together.',
		text: 'Find your people in GameDev.',
		cta: 'Become a member'
	}
};

export const home: Record<Locale, HomeContent> = { ru, en };
