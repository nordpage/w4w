import type { Locale } from '#lib/i18n.ts';
import type { Art } from './home.ts';

/** Placeholder project showcase. Replace with real submissions later. */
type L = Record<Locale, string>;

export const statuses = {
	prototype: { ru: 'Прототип', en: 'Prototype' },
	'in-dev': { ru: 'В разработке', en: 'In development' },
	demo: { ru: 'Есть демо', en: 'Demo out' },
	released: { ru: 'Вышла', en: 'Released' }
} satisfies Record<string, L>;

export type Status = keyof typeof statuses;

/** Help a project is asking the community for. */
export const needs = {
	playtesters: { ru: 'Плейтестеры', en: 'Playtesters' },
	feedback: { ru: 'Фидбек', en: 'Feedback' },
	artist: { ru: 'Художница', en: 'Artist' },
	programmer: { ru: 'Программистка', en: 'Programmer' },
	audio: { ru: 'Звук', en: 'Audio' }
} satisfies Record<string, L>;

export type Need = keyof typeof needs;

export interface Project {
	slug: string;
	title: L;
	art: Art;
	genre: L;
	platforms: string[];
	engine: string;
	status: Status;
	team: string[];
	summary: L;
	description: L;
	needs: Need[];
	featured?: boolean;
	links: { label: string; href: string }[];
}

export const projects: Project[] = [
	{
		slug: 'quiet-ruins',
		title: { ru: 'Тихие руины', en: 'Quiet Ruins' },
		art: 'ruins',
		genre: { ru: 'Приключение', en: 'Adventure' },
		platforms: ['PC'],
		engine: 'Godot',
		status: 'demo',
		team: ['anna', 'vera', 'mila'],
		summary: {
			ru: 'Неспешное приключение о восстановлении заброшенного аббатства.',
			en: 'A slow adventure about restoring an abandoned abbey.'
		},
		description: {
			ru: 'Вы — реставратор, который приезжает в осеннюю долину, чтобы вернуть к жизни разрушенное аббатство. Каждая восстановленная арка открывает воспоминания бывших жителей. Демо на 40 минут уже доступно, ищем игроков для второго раунда плейтестов.',
			en: 'You are a restorer arriving in an autumn valley to bring a ruined abbey back to life. Every rebuilt arch unlocks memories of its former residents. A 40-minute demo is out; we’re looking for players for a second playtest round.'
		},
		needs: ['playtesters', 'audio'],
		featured: true,
		links: [{ label: 'itch.io', href: '#' }]
	},
	{
		slug: 'the-mill',
		title: { ru: 'Мельница', en: 'The Mill' },
		art: 'field',
		genre: { ru: 'Симулятор', en: 'Simulation' },
		platforms: ['PC', 'Mac'],
		engine: 'Unity',
		status: 'in-dev',
		team: ['olga', 'dasha', 'katya'],
		summary: {
			ru: 'Уютный симулятор фермы вокруг старой ветряной мельницы.',
			en: 'A cosy farming sim built around an old windmill.'
		},
		description: {
			ru: 'Выращивайте зерно, чините мельницу и торгуйте с соседними деревнями. Работаем над вертикальным срезом к весне и ищем программистку на системы торговли.',
			en: 'Grow grain, repair the mill and trade with neighbouring villages. We’re building a vertical slice for spring and looking for a programmer for the trading systems.'
		},
		needs: ['programmer', 'feedback'],
		featured: true,
		links: [{ label: 'Steam', href: '#' }]
	},
	{
		slug: 'winter-village',
		title: { ru: 'Зимняя деревня', en: 'Winter Village' },
		art: 'snow',
		genre: { ru: 'Инди / Головоломка', en: 'Indie / Puzzle' },
		platforms: ['PC', 'Web'],
		engine: 'Godot',
		status: 'prototype',
		team: ['liza', 'mila'],
		summary: {
			ru: 'Головоломка о письмах, которые нужно доставить до первой метели.',
			en: 'A puzzle game about delivering letters before the first blizzard.'
		},
		description: {
			ru: 'Прототип с джема: прокладывайте маршрут почтальонши по заснеженной деревне и узнавайте жителей по их письмам. Нужен свежий взгляд на сложность головоломок.',
			en: 'A jam prototype: plan a postwoman’s route through a snowy village and get to know residents through their letters. We need fresh eyes on puzzle difficulty.'
		},
		needs: ['playtesters', 'feedback', 'artist'],
		featured: true,
		links: [{ label: 'itch.io', href: '#' }]
	},
	{
		slug: 'lantern-tales',
		title: { ru: 'Сказки фонаря', en: 'Lantern Tales' },
		art: 'lantern',
		genre: { ru: 'Визуальная новелла', en: 'Visual novel' },
		platforms: ['PC', 'Mobile'],
		engine: "Ren'Py",
		status: 'released',
		team: ['liza', 'vera'],
		summary: {
			ru: 'Короткая новелла: истории, которые рассказывает старый фонарь.',
			en: 'A short novel: stories told by an old lantern.'
		},
		description: {
			ru: 'Пять коротких историй о людях, которые однажды держали этот фонарь в руках. Игра вышла в 2026 году — делимся опытом релиза в журнале.',
			en: 'Five short stories about people who once held this lantern. Released in 2026 — we wrote about the launch in the journal.'
		},
		needs: [],
		links: [{ label: 'itch.io', href: '#' }]
	},
	{
		slug: 'lake-keeper',
		title: { ru: 'Хранительница озера', en: 'Lake Keeper' },
		art: 'lake',
		genre: { ru: 'Исследование', en: 'Exploration' },
		platforms: ['PC'],
		engine: 'Unreal',
		status: 'in-dev',
		team: ['katya', 'nika'],
		summary: {
			ru: 'Атмосферное исследование озера и замка на холме.',
			en: 'An atmospheric exploration of a lake and a castle on the hill.'
		},
		description: {
			ru: 'Плывите на лодке по туманному озеру, собирайте карту и узнавайте, кто жил в замке. Нужна помощь со звуком и плейтестерки для первой главы.',
			en: 'Row across a misty lake, piece together the map and discover who lived in the castle. We need help with audio and playtesters for chapter one.'
		},
		needs: ['audio', 'playtesters'],
		links: []
	}
];

export function getProject(slug: string): Project | undefined {
	return projects.find((p) => p.slug === slug);
}

export function projectsByMember(slug: string): Project[] {
	return projects.filter((p) => p.team.includes(slug));
}
