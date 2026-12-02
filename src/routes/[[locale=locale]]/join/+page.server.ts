import { fail } from '@sveltejs/kit';
import { getLocale } from '#lib/i18n.ts';
import { parseApplication, validateApplication } from '#lib/join.ts';
import { saveApplication } from '#lib/server/applications.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, url }) => {
		const data = await request.formData();

		// Honeypot: real people never see or fill this field.
		if (data.get('website')) return { success: true as const };

		const application = parseApplication(data);
		const errors = validateApplication(application);

		if (Object.keys(errors).length) {
			return fail(400, { values: application, errors });
		}

		try {
			await saveApplication(application, getLocale(url.pathname));
		} catch (err) {
			console.error('Failed to save application', err);
			return fail(500, { values: application, errors: {}, serverError: true as const });
		}

		return { success: true as const };
	}
};
