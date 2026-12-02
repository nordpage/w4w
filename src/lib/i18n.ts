export const locales = ['ru', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export function isLocale(value: unknown): value is Locale {
	return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

/** Locale from a pathname like `/ru/members`; falls back to the default. */
export function getLocale(pathname: string): Locale {
	const first = pathname.split('/')[1];
	return isLocale(first) ? first : defaultLocale;
}

/** Pathname without its locale prefix: `/ru/members` → `/members`. */
export function stripLocale(pathname: string): string {
	return pathname.replace(/^\/(ru|en)(?=\/|$)/, '') || '/';
}

export function localizedHref(href: string, locale: Locale): string {
	return `/${locale}${href === '/' ? '' : href}`;
}

type Dict = Record<Locale, string>;

/** Shared UI strings (navigation, buttons, footer). */
export const ui = {
	brandCaption: { ru: 'Women4Women<br>Games', en: 'Women4Women<br>Games' },
	home: { ru: 'Главная', en: 'Home' },
	about: { ru: 'О нас', en: 'About' },
	community: { ru: 'Сообщество', en: 'Community' },
	members: { ru: 'Участницы', en: 'Members' },
	projects: { ru: 'Проекты', en: 'Projects' },
	playtesting: { ru: 'Плейтесты', en: 'Playtesting' },
	devSupport: { ru: 'Помощь в разработке', en: 'Dev Support' },
	editorial: { ru: 'Журнал', en: 'Editorial' },
	journal: { ru: 'Статьи', en: 'Journal' },
	interviews: { ru: 'Интервью', en: 'Interviews' },
	reviews: { ru: 'Обзоры', en: 'Reviews' },
	joinUs: { ru: 'Вступить', en: 'Join us' },
	menu: { ru: 'Меню', en: 'Menu' },
	closeMenu: { ru: 'Закрыть меню', en: 'Close menu' },
	language: { ru: 'Язык', en: 'Language' },
	guidelines: { ru: 'Правила', en: 'Guidelines' },
	contact: { ru: 'Контакты', en: 'Contact' },
	socials: { ru: 'Соцсети', en: 'Socials' }
} satisfies Record<string, Dict>;

export type UiKey = keyof typeof ui;

export function t(key: UiKey, locale: Locale): string {
	return ui[key][locale];
}

export const navigation: { title: UiKey | null; links: { key: UiKey; href: string; num?: string }[] }[] = [
	{
		title: null,
		links: [
			{ key: 'home', href: '/', num: '01' },
			{ key: 'about', href: '/about', num: '02' }
		]
	},
	{
		title: 'community',
		links: [
			{ key: 'members', href: '/members' },
			{ key: 'projects', href: '/projects' },
			{ key: 'playtesting', href: '/playtesting' },
			{ key: 'devSupport', href: '/dev-support' }
		]
	},
	{
		title: 'editorial',
		links: [
			{ key: 'journal', href: '/journal' },
			{ key: 'interviews', href: '/interviews' },
			{ key: 'reviews', href: '/reviews' }
		]
	}
];

export const socialLinks = [
	{ label: 'Discord', href: '#' },
	{ label: 'Telegram', href: '#' }
];
