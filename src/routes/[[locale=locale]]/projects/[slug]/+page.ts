import { error } from '@sveltejs/kit';
import { getMember, type Member } from '#lib/content/members.ts';
import { getProject } from '#lib/content/projects.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const project = getProject(params.slug);
	if (!project) error(404, 'Project not found');

	const team = project.team.map(getMember).filter((m): m is Member => Boolean(m));
	return { project, team };
};
