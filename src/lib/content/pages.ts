import type { Locale } from '#lib/i18n.ts';

/** Copy for the Members and Projects sections. */
export const pages = {
	ru: {
		breadcrumbHome: 'Главная',
		all: 'Все',
		reset: 'Сбросить фильтры',
		nothing: 'Никого не нашлось. Попробуйте другие фильтры.',
		nothingProjects: 'Проектов не нашлось. Попробуйте другие фильтры.',
		found: (n: number) => `Найдено: ${n}`,
		members: {
			eyebrow: '03 / Люди',
			title: 'Участницы.',
			intro: 'Разработчицы, художницы, геймдизайнеры, тестировщицы и продюсеры. У каждой в профиле написано, с чем она готова помочь, — просто напишите ей.',
			role: 'Специальность',
			openTo: 'Готова к',
			helpsWith: 'Может помочь с',
			skills: 'Инструменты и навыки',
			projects: 'Проекты',
			contact: 'Связаться',
			back: 'Все участницы',
			profile: 'Профиль',
			cta: {
				title: 'Хотите в каталог?',
				text: 'Вступите в сообщество и расскажите, чем можете помочь другим.',
				button: 'Стать участницей'
			}
		},
		projects: {
			eyebrow: '02 / Сделано участницами',
			title: 'Проекты.',
			intro: 'Игры, которые делают участницы сообщества. Многие ищут плейтестеров, фидбек или людей в команду — загляните, вдруг нужна именно ваша помощь.',
			status: 'Стадия',
			needs: 'Ищут',
			lookingFor: 'Команда ищет',
			noNeeds: 'Сейчас помощь не нужна — просто поиграйте!',
			team: 'Команда',
			details: 'О проекте',
			engine: 'Движок',
			platforms: 'Платформы',
			genre: 'Жанр',
			links: 'Ссылки',
			offerHelp: 'Предложить помощь',
			back: 'Все проекты',
			cta: {
				title: 'Делаете игру?',
				text: 'Добавьте проект в витрину и найдите плейтестеров и единомышленниц.',
				button: 'Добавить проект'
			}
		}
	},
	en: {
		breadcrumbHome: 'Home',
		all: 'All',
		reset: 'Reset filters',
		nothing: 'No one matches. Try other filters.',
		nothingProjects: 'No projects match. Try other filters.',
		found: (n: number) => `${n} found`,
		members: {
			eyebrow: '03 / The people',
			title: 'Members.',
			intro: 'Developers, artists, game designers, testers and producers. Every profile says what she’s happy to help with — just reach out.',
			role: 'Discipline',
			openTo: 'Open to',
			helpsWith: 'Can help with',
			skills: 'Tools & skills',
			projects: 'Projects',
			contact: 'Get in touch',
			back: 'All members',
			profile: 'Profile',
			cta: {
				title: 'Want to be listed?',
				text: 'Join the community and tell others what you can help with.',
				button: 'Become a member'
			}
		},
		projects: {
			eyebrow: '02 / Made by our members',
			title: 'Projects.',
			intro: 'Games our members are making. Many are looking for playtesters, feedback or teammates — have a look, they may need exactly your help.',
			status: 'Stage',
			needs: 'Looking for',
			lookingFor: 'The team is looking for',
			noNeeds: 'No help needed right now — just play it!',
			team: 'Team',
			details: 'About',
			engine: 'Engine',
			platforms: 'Platforms',
			genre: 'Genre',
			links: 'Links',
			offerHelp: 'Offer help',
			back: 'All projects',
			cta: {
				title: 'Making a game?',
				text: 'Add it to the showcase and find playtesters and like-minded people.',
				button: 'Add a project'
			}
		}
	}
} satisfies Record<Locale, unknown>;
