import type { Locale } from '#lib/i18n.ts';
import type { Application } from '#lib/join.ts';
import { levels } from '#lib/join.ts';
import { openTo, roles } from '#lib/content/members.ts';

/**
 * Builds and sends the "new application" email for moderators.
 * Kept free of SvelteKit imports so it can be tested with plain Node.
 */

export interface Email {
	subject: string;
	text: string;
	html: string;
}

const escape = (value: string) =>
	value.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);

export function buildApplicationEmail(a: Application, locale: Locale, receivedAt: Date): Email {
	const role = a.role ? roles[a.role].ru : '—';
	const rows: [string, string][] = [
		['Имя', a.name],
		['Почта', a.email],
		['Telegram / Discord', a.contact || '—'],
		['Специальность', role],
		['Опыт', a.level ? levels[a.level].ru : '—'],
		['Портфолио', a.portfolio || '—'],
		['Готова к', a.openTo.map((k) => openTo[k].ru).join(', ') || '—'],
		['Язык сайта', locale.toUpperCase()],
		['Получена', receivedAt.toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' }) + ' МСК']
	];
	const blocks: [string, string][] = [
		['Чем может помочь', a.canHelp],
		['С чем нужна помощь', a.needHelp || '—']
	];

	const subject = `Новая заявка: ${a.name} — ${role}`;

	const text = [
		subject,
		'',
		...rows.map(([k, v]) => `${k}: ${v}`),
		'',
		...blocks.flatMap(([k, v]) => [`${k}:`, v, '']),
		'Ответьте на это письмо — ответ уйдёт заявительнице.'
	].join('\n');

	const link = (v: string) =>
		/^https?:\/\//.test(v) ? `<a href="${escape(v)}">${escape(v)}</a>` : escape(v);

	const html = `<!doctype html>
<html lang="ru"><body style="margin:0;padding:24px;background:#f4eee3;font-family:Arial,sans-serif;color:#22241c">
<table role="presentation" width="100%" style="max-width:600px;margin:0 auto;background:#fffdf8;border:1px solid #d8d2cf">
<tr><td style="padding:20px 24px;background:#2f3418;color:#f4eee3">
<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase">Women4Women Games</div>
<div style="font-size:22px;font-weight:bold;margin-top:4px">Новая заявка</div>
</td></tr>
<tr><td style="padding:20px 24px">
<table role="presentation" width="100%" style="border-collapse:collapse;font-size:14px">
${rows
	.map(
		([k, v]) =>
			`<tr><td style="padding:6px 12px 6px 0;color:#8d8179;white-space:nowrap;vertical-align:top">${escape(k)}</td><td style="padding:6px 0">${k === 'Портфолио' ? link(v) : escape(v)}</td></tr>`
	)
	.join('\n')}
</table>
${blocks
	.map(
		([k, v]) =>
			`<h3 style="margin:20px 0 6px;font-size:14px;text-transform:uppercase;letter-spacing:1px">${escape(k)}</h3><p style="margin:0;font-size:15px;line-height:1.5;white-space:pre-wrap">${escape(v)}</p>`
	)
	.join('\n')}
<p style="margin:24px 0 0;font-size:13px;color:#8d8179">Ответьте на это письмо — ответ уйдёт заявительнице.</p>
</td></tr></table></body></html>`;

	return { subject, text, html };
}

export interface SendOptions {
	apiKey: string;
	from: string;
	to: string[];
	replyTo?: string;
	email: Email;
}

/** Sends via Resend's HTTP API (https://resend.com/docs/api-reference/emails/send-email). */
export async function sendWithResend({ apiKey, from, to, replyTo, email }: SendOptions): Promise<void> {
	const response = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${apiKey}`,
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({
			from,
			to,
			reply_to: replyTo,
			subject: email.subject,
			text: email.text,
			html: email.html
		}),
		signal: AbortSignal.timeout(10_000)
	});

	if (!response.ok) {
		const detail = await response.text().catch(() => '');
		throw new Error(`Resend responded ${response.status}: ${detail.slice(0, 300)}`);
	}
}
