import type { Locale } from '#lib/i18n.ts';
import { openTo, roles, type OpenTo, type Role } from '#lib/content/members.ts';

/** Shared between the join form (client) and its action (server). */

export const levels = {
	student: { ru: 'Учусь / начинаю', en: 'Learning / just starting' },
	junior: { ru: 'До 2 лет в индустрии', en: 'Under 2 years in games' },
	middle: { ru: '2–5 лет', en: '2–5 years' },
	senior: { ru: 'Больше 5 лет', en: 'More than 5 years' }
} satisfies Record<string, Record<Locale, string>>;

export type Level = keyof typeof levels;

export interface Application {
	name: string;
	email: string;
	contact: string;
	role: Role | '';
	level: Level | '';
	portfolio: string;
	canHelp: string;
	needHelp: string;
	openTo: OpenTo[];
	guidelines: boolean;
	consent: boolean;
}

export type Field = keyof Application;
export type ErrorCode = 'required' | 'email' | 'url' | 'tooLong' | 'mustAccept';
export type Errors = Partial<Record<Field, ErrorCode>>;

export const limits = { short: 120, long: 1500 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(data: FormData, key: string): string {
	const value = data.get(key);
	return typeof value === 'string' ? value.trim() : '';
}

function oneOf<T extends string>(value: string, allowed: Record<T, unknown>): T | '' {
	return Object.hasOwn(allowed, value) ? (value as T) : '';
}

/** `itch.io/me` → `https://itch.io/me`; leaves full URLs and empty values alone. */
function withProtocol(value: string): string {
	if (!value || /^[a-z][a-z\d+.-]*:/i.test(value)) return value;
	return `https://${value.replace(/^\/+/, '')}`;
}

export function parseApplication(data: FormData): Application {
	return {
		name: str(data, 'name'),
		email: str(data, 'email'),
		contact: str(data, 'contact'),
		role: oneOf(str(data, 'role'), roles),
		level: oneOf(str(data, 'level'), levels),
		portfolio: withProtocol(str(data, 'portfolio')),
		canHelp: str(data, 'canHelp'),
		needHelp: str(data, 'needHelp'),
		openTo: data
			.getAll('openTo')
			.filter((v): v is OpenTo => typeof v === 'string' && Object.hasOwn(openTo, v)),
		guidelines: data.get('guidelines') === 'on',
		consent: data.get('consent') === 'on'
	};
}

export function validateApplication(a: Application): Errors {
	const errors: Errors = {};

	if (!a.name) errors.name = 'required';
	else if (a.name.length > limits.short) errors.name = 'tooLong';

	if (!a.email) errors.email = 'required';
	else if (!EMAIL.test(a.email) || a.email.length > limits.short) errors.email = 'email';

	if (a.contact.length > limits.short) errors.contact = 'tooLong';
	if (!a.role) errors.role = 'required';

	if (a.portfolio) {
		try {
			const url = new URL(a.portfolio);
			if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.')) {
				errors.portfolio = 'url';
			}
		} catch {
			errors.portfolio = 'url';
		}
	}

	if (!a.canHelp) errors.canHelp = 'required';
	else if (a.canHelp.length > limits.long) errors.canHelp = 'tooLong';
	if (a.needHelp.length > limits.long) errors.needHelp = 'tooLong';

	if (!a.guidelines) errors.guidelines = 'mustAccept';
	if (!a.consent) errors.consent = 'mustAccept';

	return errors;
}
