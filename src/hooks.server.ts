import type { Handle } from '@sveltejs/kit/hooks';
import { getLocale } from '#lib/i18n.ts';

/** Sets `<html lang>` to match the locale in the URL. */
export const handle: Handle = ({ event, resolve }) => {
	const lang = getLocale(event.url.pathname);
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang)
	});
};
