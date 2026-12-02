import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { APPLICATIONS_FROM, APPLICATIONS_TO, RESEND_API_KEY } from '$app/env/private';
import type { Application } from '#lib/join.ts';
import type { Locale } from '#lib/i18n.ts';
import { buildApplicationEmail, sendWithResend } from './email.ts';

/**
 * Delivers a membership application.
 *
 * - With RESEND_API_KEY set: emails it to APPLICATIONS_TO (reply goes to the applicant).
 * - Without it (local development): appends a JSON line to data/applications.jsonl,
 *   which is git-ignored because it holds personal data.
 *
 * See .env.example for setup.
 */
const FILE = path.resolve('data', 'applications.jsonl');

export async function saveApplication(application: Application, locale: Locale): Promise<void> {
	const receivedAt = new Date();

	if (RESEND_API_KEY) {
		if (!APPLICATIONS_TO.length) {
			throw new Error('RESEND_API_KEY is set but APPLICATIONS_TO is empty');
		}
		await sendWithResend({
			apiKey: RESEND_API_KEY,
			from: APPLICATIONS_FROM,
			to: APPLICATIONS_TO,
			replyTo: application.email,
			email: buildApplicationEmail(application, locale, receivedAt)
		});
		return;
	}

	const record = { ...application, locale, receivedAt: receivedAt.toISOString() };
	await mkdir(path.dirname(FILE), { recursive: true });
	await appendFile(FILE, JSON.stringify(record) + '\n', 'utf8');
}
