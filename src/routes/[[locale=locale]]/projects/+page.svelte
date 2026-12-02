<script lang="ts">
	import { page } from '$app/state';
	import { getLocale, localizedHref, t } from '#lib/i18n.ts';
	import { needs, projects, statuses, type Need, type Status } from '#lib/content/projects.ts';
	import { pages } from '#lib/content/pages.ts';
	import PageHeader from '#lib/components/ui/PageHeader.svelte';
	import FilterBar, { type FilterGroup } from '#lib/components/ui/FilterBar.svelte';
	import ProjectCard from '#lib/components/projects/ProjectCard.svelte';
	import CtaBanner from '#lib/components/ui/CtaBanner.svelte';

	let locale = $derived(getLocale(page.url.pathname));
	let c = $derived(pages[locale]);

	let status = $derived(page.url.searchParams.get('status'));
	let need = $derived(page.url.searchParams.get('need'));

	let filtered = $derived(
		projects.filter(
			(p) => (!status || p.status === status) && (!need || p.needs.includes(need as Need))
		)
	);

	let groups: FilterGroup[] = $derived([
		{
			param: 'need',
			label: c.projects.needs,
			options: (Object.keys(needs) as Need[]).map((key) => ({
				value: key,
				label: needs[key][locale],
				count: projects.filter((p) => p.needs.includes(key)).length
			}))
		},
		{
			param: 'status',
			label: c.projects.status,
			options: (Object.keys(statuses) as Status[]).map((key) => ({
				value: key,
				label: statuses[key][locale],
				count: projects.filter((p) => p.status === key).length
			}))
		}
	]);
</script>

<svelte:head>
	<title>{c.projects.title.replace(/\.$/, "")} — Women4Women Games</title>
	<meta name="description" content={c.projects.intro} />
</svelte:head>

<div class="page-shell">
	<PageHeader
		crumbs={[
			{ label: c.breadcrumbHome, href: localizedHref('/', locale) },
			{ label: t('projects', locale) }
		]}
		eyebrow={c.projects.eyebrow}
		title={c.projects.title}
		intro={c.projects.intro}
	/>

	<FilterBar
		{groups}
		allLabel={c.all}
		resetLabel={c.reset}
		resultLabel={c.found(filtered.length)}
	/>

	{#if filtered.length}
		<ul class="grid">
			{#each filtered as project (project.slug)}
				<li><ProjectCard {project} {locale} /></li>
			{/each}
		</ul>
	{:else}
		<p class="empty">{c.nothingProjects}</p>
	{/if}

	<CtaBanner
		title={c.projects.cta.title}
		text={c.projects.cta.text}
		button={c.projects.cta.button}
		href={localizedHref('/join', locale)}
	/>
</div>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
		gap: var(--space-2xl) var(--space-lg);
		margin: 0;
		padding: var(--space-lg) 0 var(--space-2xl);
		list-style: none;
	}

	.empty {
		padding: var(--space-2xl) 0;
		font-size: 1.125rem;
	}
</style>
