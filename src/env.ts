import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (value: string | undefined) => value?.trim() || undefined;

export const variables = defineEnvVars({
	RESEND_API_KEY: {
		description: 'Resend API key for emailing membership applications. Unset = save to data/applications.jsonl instead.',
		schema: optional
	},
	APPLICATIONS_TO: {
		description: 'Comma-separated moderator emails that receive new applications.',
		schema: (value) =>
			value
				?.split(',')
				.map((s) => s.trim())
				.filter(Boolean) ?? []
	},
	APPLICATIONS_FROM: {
		description: 'Sender address on a domain verified in Resend, e.g. "W4W <join@example.com>".',
		schema: (value) => optional(value) ?? 'Women4Women Games <onboarding@resend.dev>'
	}
});
