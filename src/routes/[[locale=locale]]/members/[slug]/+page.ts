import { error } from '@sveltejs/kit';
import { getMember } from '#lib/content/members.ts';
import { projectsByMember } from '#lib/content/projects.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const member = getMember(params.slug);
	if (!member) error(404, 'Member not found');

	return { member, projects: projectsByMember(member.slug) };
};
