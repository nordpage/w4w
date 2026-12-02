import type { Locale } from '#lib/i18n.ts';

/**
 * Placeholder member directory. Replace with real profiles
 * (CMS / database / signup form) once the community launches.
 */
type L = Record<Locale, string>;
type LList = Record<Locale, string[]>;

export const roles = {
	design: { ru: 'Геймдизайн', en: 'Game design' },
	art: { ru: 'Арт', en: 'Art' },
	code: { ru: 'Программирование', en: 'Programming' },
	narrative: { ru: 'Нарратив', en: 'Narrative' },
	qa: { ru: 'QA и плейтесты', en: 'QA & playtesting' },
	production: { ru: 'Продюсирование', en: 'Production' },
	audio: { ru: 'Звук и музыка', en: 'Audio & music' }
} satisfies Record<string, L>;

export type Role = keyof typeof roles;

/** What a member is open to — the core of mutual help. */
export const openTo = {
	playtesting: { ru: 'Плейтесты', en: 'Playtesting' },
	mentoring: { ru: 'Менторство', en: 'Mentoring' },
	reviews: { ru: 'Ревью работ', en: 'Portfolio & code reviews' },
	collab: { ru: 'Совместные проекты', en: 'Collaboration' }
} satisfies Record<string, L>;

export type OpenTo = keyof typeof openTo;

export interface Member {
	slug: string;
	name: L;
	role: Role;
	title: L;
	city: L;
	tone: number;
	bio: L;
	skills: string[];
	helpsWith: LList;
	openTo: OpenTo[];
	links: { label: string; href: string }[];
}

export const members: Member[] = [
	{
		slug: 'anna',
		name: { ru: 'Анна', en: 'Anna' },
		role: 'design',
		title: { ru: 'Геймдизайнер', en: 'Game designer' },
		city: { ru: 'Москва', en: 'Moscow' },
		tone: 0,
		bio: {
			ru: 'Восемь лет в мобильных играх, сейчас делаю камерные приключения. Люблю разбирать прототипы и искать, где игроку становится скучно.',
			en: 'Eight years in mobile games, now making small narrative adventures. I love taking prototypes apart and finding where players get bored.'
		},
		skills: ['Level design', 'Economy', 'Figma', 'Unity'],
		helpsWith: {
			ru: ['Разбор геймдизайн-документа', 'Баланс и экономика', 'Подготовка к собеседованию'],
			en: ['Game design doc reviews', 'Balance & economy', 'Interview prep']
		},
		openTo: ['mentoring', 'reviews', 'playtesting'],
		links: [{ label: 'Telegram', href: '#' }]
	},
	{
		slug: 'vera',
		name: { ru: 'Вера', en: 'Vera' },
		role: 'art',
		title: { ru: '2D-художница', en: '2D artist' },
		city: { ru: 'Санкт-Петербург', en: 'Saint Petersburg' },
		tone: 1,
		bio: {
			ru: 'Рисую фоны и концепты для инди-игр. Сейчас работаю над визуалом «Тихих руин».',
			en: 'I paint backgrounds and concepts for indie games. Currently working on the visuals for Quiet Ruins.'
		},
		skills: ['Concept art', 'Backgrounds', 'Procreate', 'Photoshop'],
		helpsWith: {
			ru: ['Ревью портфолио', 'Визуальный стиль проекта', 'Арт-пайплайн для маленькой команды'],
			en: ['Portfolio reviews', 'Visual direction', 'Art pipelines for small teams']
		},
		openTo: ['reviews', 'collab'],
		links: [
			{ label: 'ArtStation', href: '#' },
			{ label: 'Telegram', href: '#' }
		]
	},
	{
		slug: 'mila',
		name: { ru: 'Мила', en: 'Mila' },
		role: 'code',
		title: { ru: 'Программистка, Godot', en: 'Programmer, Godot' },
		city: { ru: 'Белград', en: 'Belgrade' },
		tone: 2,
		bio: {
			ru: 'Пишу геймплей и инструменты на Godot и C#. Помогаю тем, кто впервые собирает билд и не понимает, почему всё сломалось.',
			en: 'I write gameplay and tools in Godot and C#. Happy to help anyone shipping their first build and wondering why everything broke.'
		},
		skills: ['Godot', 'C#', 'GDScript', 'Tools'],
		helpsWith: {
			ru: ['Код-ревью', 'Архитектура небольшой игры', 'Сборка и публикация на itch.io'],
			en: ['Code reviews', 'Small-game architecture', 'Building & publishing on itch.io']
		},
		openTo: ['mentoring', 'reviews', 'collab'],
		links: [{ label: 'GitHub', href: '#' }]
	},
	{
		slug: 'liza',
		name: { ru: 'Лиза', en: 'Liza' },
		role: 'narrative',
		title: { ru: 'Нарративный дизайнер', en: 'Narrative designer' },
		city: { ru: 'Тбилиси', en: 'Tbilisi' },
		tone: 3,
		bio: {
			ru: 'Пишу диалоги и ветвящиеся истории. Верю, что хороший квест начинается с хорошего персонажа.',
			en: 'I write dialogue and branching stories. A good quest starts with a good character.'
		},
		skills: ['Ink', 'Twine', 'Dialogue', 'Worldbuilding'],
		helpsWith: {
			ru: ['Сюжет и персонажи', 'Редактура текстов', 'Ветвящиеся диалоги'],
			en: ['Plot & characters', 'Text editing', 'Branching dialogue']
		},
		openTo: ['reviews', 'collab', 'playtesting'],
		links: [{ label: 'itch.io', href: '#' }]
	},
	{
		slug: 'nika',
		name: { ru: 'Ника', en: 'Nika' },
		role: 'qa',
		title: { ru: 'QA-инженер', en: 'QA engineer' },
		city: { ru: 'Алматы', en: 'Almaty' },
		tone: 4,
		bio: {
			ru: 'Ломаю игры профессионально. Организую плейтесты в сообществе и учу писать понятные баг-репорты.',
			en: 'I break games for a living. I run community playtests and teach people to write clear bug reports.'
		},
		skills: ['Test plans', 'Bug reports', 'Playtest sessions', 'Jira'],
		helpsWith: {
			ru: ['Организация плейтеста', 'Анкеты для игроков', 'Тест-план перед релизом'],
			en: ['Running a playtest', 'Player surveys', 'Pre-release test plans']
		},
		openTo: ['playtesting', 'mentoring'],
		links: [{ label: 'Telegram', href: '#' }]
	},
	{
		slug: 'olga',
		name: { ru: 'Ольга', en: 'Olga' },
		role: 'production',
		title: { ru: 'Продюсер', en: 'Producer' },
		city: { ru: 'Ереван', en: 'Yerevan' },
		tone: 5,
		bio: {
			ru: 'Довожу проекты до релиза. Помогаю с планированием, питчами и поиском издателя.',
			en: 'I get projects to release. I help with planning, pitches and finding a publisher.'
		},
		skills: ['Roadmaps', 'Pitch decks', 'Steam', 'Publishing'],
		helpsWith: {
			ru: ['Питч издателю', 'Планирование до демо', 'Страница в Steam'],
			en: ['Publisher pitches', 'Planning to demo', 'Steam store pages']
		},
		openTo: ['mentoring', 'reviews'],
		links: [{ label: 'LinkedIn', href: '#' }]
	},
	{
		slug: 'dasha',
		name: { ru: 'Даша', en: 'Dasha' },
		role: 'audio',
		title: { ru: 'Композитор', en: 'Composer' },
		city: { ru: 'Новосибирск', en: 'Novosibirsk' },
		tone: 1,
		bio: {
			ru: 'Пишу музыку и звуки для инди-игр. Работала над «Мельницей» и паре джемовых проектов.',
			en: 'I write music and sound for indie games. Worked on The Mill and a couple of jam projects.'
		},
		skills: ['FMOD', 'Reaper', 'Soundtrack', 'SFX'],
		helpsWith: {
			ru: ['Звук в первом проекте', 'Интеграция FMOD', 'Бриф для композитора'],
			en: ['Audio for a first project', 'FMOD integration', 'Writing a composer brief']
		},
		openTo: ['collab', 'reviews'],
		links: [{ label: 'SoundCloud', href: '#' }]
	},
	{
		slug: 'katya',
		name: { ru: 'Катя', en: 'Katya' },
		role: 'art',
		title: { ru: '3D-художница', en: '3D artist' },
		city: { ru: 'Казань', en: 'Kazan' },
		tone: 3,
		bio: {
			ru: 'Делаю стилизованные 3D-окружения в Blender. Учусь техарту и делюсь находками.',
			en: 'I make stylised 3D environments in Blender. Learning tech art and sharing what I find.'
		},
		skills: ['Blender', 'Substance', 'Unity', 'Stylised'],
		helpsWith: {
			ru: ['Оптимизация моделей', 'Стилизованные текстуры', 'Портфолио 3D'],
			en: ['Model optimisation', 'Stylised texturing', '3D portfolios']
		},
		openTo: ['playtesting', 'collab'],
		links: [{ label: 'ArtStation', href: '#' }]
	}
];

export function getMember(slug: string): Member | undefined {
	return members.find((m) => m.slug === slug);
}
