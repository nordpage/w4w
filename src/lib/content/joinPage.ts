import type { Locale } from '#lib/i18n.ts';
import type { ErrorCode } from '#lib/join.ts';

export const joinPage = {
	ru: {
		crumb: 'Вступить',
		eyebrow: '05 / Присоединяйся',
		title: 'Вступить в сообщество.',
		intro: 'Расскажите немного о себе: чем занимаетесь, чем можете помочь другим и какая помощь нужна вам. Мы прочитаем заявку и напишем в течение недели.',
		steps: {
			title: 'Как это работает',
			items: [
				{ title: 'Заявка', text: 'Заполните форму — это займёт пару минут.' },
				{ title: 'Знакомство', text: 'Модераторка напишет вам на почту или в мессенджер.' },
				{ title: 'Добро пожаловать', text: 'Вы получаете доступ к чатам, плейтестам и каталогу участниц.' }
			]
		},
		sections: {
			about: 'О вас',
			work: 'Ваша работа',
			help: 'Взаимопомощь',
			final: 'Почти всё'
		},
		fields: {
			name: { label: 'Имя', hint: 'Как к вам обращаться' },
			email: { label: 'Почта', hint: 'Сюда придёт ответ на заявку' },
			contact: { label: 'Telegram или Discord', hint: 'Необязательно, но так быстрее' },
			role: { label: 'Специальность', placeholder: 'Выберите…' },
			level: { label: 'Опыт', placeholder: 'Необязательно' },
			portfolio: { label: 'Портфолио или проект', hint: 'Ссылка на itch.io, ArtStation, GitHub…' },
			canHelp: {
				label: 'Чем вы можете помочь другим?',
				hint: 'Например: ревью кода на Godot, фидбек по UI, вычитка текстов'
			},
			needHelp: {
				label: 'С чем нужна помощь вам?',
				hint: 'Необязательно. Например: найти плейтестеров, разобраться с FMOD'
			},
			openTo: { label: 'К чему вы готовы' },
			guidelines: { before: 'Я прочитала ', link: 'правила сообщества', after: ' и согласна их соблюдать' },
			consent: { label: 'Согласна на обработку персональных данных для рассмотрения заявки' }
		},
		optional: 'необязательно',
		submit: 'Отправить заявку',
		sending: 'Отправляем…',
		formError: 'Проверьте поля, отмеченные ниже.',
		serverError: 'Не получилось сохранить заявку. Попробуйте ещё раз чуть позже.',
		success: {
			title: 'Заявка отправлена!',
			text: 'Спасибо! Мы прочитаем её и ответим на указанную почту в течение недели. А пока можно познакомиться с участницами и их проектами.',
			members: 'Участницы',
			projects: 'Проекты'
		},
		errors: {
			required: 'Заполните это поле',
			email: 'Похоже, в адресе ошибка',
			url: 'Похоже, это не ссылка',
			tooLong: 'Слишком длинно — сократите, пожалуйста',
			mustAccept: 'Без этого мы не сможем принять заявку'
		} satisfies Record<ErrorCode, string>
	},
	en: {
		crumb: 'Join',
		eyebrow: '05 / Join us',
		title: 'Join the community.',
		intro: 'Tell us a little about yourself: what you do, how you can help others and what help you need. We’ll read your application and reply within a week.',
		steps: {
			title: 'How it works',
			items: [
				{ title: 'Apply', text: 'Fill in the form — it takes a couple of minutes.' },
				{ title: 'Say hello', text: 'A moderator will reach out by email or messenger.' },
				{ title: 'Welcome', text: 'You get access to the chats, playtests and member directory.' }
			]
		},
		sections: {
			about: 'About you',
			work: 'Your work',
			help: 'Mutual help',
			final: 'Almost done'
		},
		fields: {
			name: { label: 'Name', hint: 'What should we call you' },
			email: { label: 'Email', hint: 'We’ll reply here' },
			contact: { label: 'Telegram or Discord', hint: 'Optional, but faster' },
			role: { label: 'Discipline', placeholder: 'Choose…' },
			level: { label: 'Experience', placeholder: 'Optional' },
			portfolio: { label: 'Portfolio or project', hint: 'A link to itch.io, ArtStation, GitHub…' },
			canHelp: {
				label: 'How can you help others?',
				hint: 'E.g. Godot code reviews, UI feedback, proofreading'
			},
			needHelp: {
				label: 'What do you need help with?',
				hint: 'Optional. E.g. finding playtesters, getting started with FMOD'
			},
			openTo: { label: 'You’re open to' },
			guidelines: { before: 'I have read the ', link: 'community guidelines', after: ' and agree to follow them' },
			consent: { label: 'I agree to my personal data being processed to review this application' }
		},
		optional: 'optional',
		submit: 'Send application',
		sending: 'Sending…',
		formError: 'Please check the fields marked below.',
		serverError: 'We couldn’t save your application. Please try again a bit later.',
		success: {
			title: 'Application sent!',
			text: 'Thank you! We’ll read it and reply to your email within a week. Meanwhile, meet our members and their projects.',
			members: 'Members',
			projects: 'Projects'
		},
		errors: {
			required: 'Please fill this in',
			email: 'That email doesn’t look right',
			url: 'That doesn’t look like a link',
			tooLong: 'Too long — please shorten it',
			mustAccept: 'We can’t accept the application without this'
		} satisfies Record<ErrorCode, string>
	}
} satisfies Record<Locale, unknown>;
