<script lang="ts">
	import { page } from '$app/state';
	import { getLocale, localizedHref, t } from '#lib/i18n.ts';
	import { members, openTo, roles, type OpenTo, type Role } from '#lib/content/members.ts';
	import { pages } from '#lib/content/pages.ts';
	import PageHeader from '#lib/components/ui/PageHeader.svelte';
	import FilterBar, { type FilterGroup } from '#lib/components/ui/FilterBar.svelte';
	import MemberCard from '#lib/components/members/MemberCard.svelte';
	import CtaBanner from '#lib/components/ui/CtaBanner.svelte';

	let locale = $derived(getLocale(page.url.pathname));
	let c = $derived(pages[locale]);

	let role = $derived(page.url.searchParams.get('role'));
	let open = $derived(page.url.searchParams.get('open'));

	let filtered = $derived(
		members.filter(
			(m) => (!role || m.role === role) && (!open || m.openTo.includes(open as OpenTo))
		)
	);

	let groups: FilterGroup[] = $derived([
		{
			param: 'role',
			label: c.members.role,
			options: (Object.keys(roles) as Role[])
				.map((key) => ({
					value: key,
					label: roles[key][locale],
					count: members.filter((m) => m.role === key).length
				}))
				.filter((o) => o.count > 0)
		},
		{
			param: 'open',
			label: c.members.openTo,
			options: (Object.keys(openTo) as OpenTo[]).map((key) => ({
				value: key,
				label: openTo[key][locale],
				count: members.filter((m) => m.openTo.includes(key)).length
			}))
		}
	]);
</script>

<svelte:head>
	<title>{c.members.title.replace(/\.$/, "")} — Women4Women Games</title>
	<meta name="description" content={c.members.intro} />
</svelte:head>

<div class="page-shell">
	<PageHeader
		crumbs={[
			{ label: c.breadcrumbHome, href: localizedHref('/', locale) },
			{ label: t('members', locale) }
		]}
		eyebrow={c.members.eyebrow}
		title={c.members.title}
		intro={c.members.intro}
	/>

	<FilterBar
		{groups}
		allLabel={c.all}
		resetLabel={c.reset}
		resultLabel={c.found(filtered.length)}
	/>

	{#if filtered.length}
		<ul class="grid">
			{#each filtered as member (member.slug)}
				<li><MemberCard {member} {locale} helpsLabel={c.members.helpsWith} /></li>
			{/each}
		</ul>
	{:else}
		<p class="empty">{c.nothing}</p>
	{/if}

	<CtaBanner
		title={c.members.cta.title}
		text={c.members.cta.text}
		button={c.members.cta.button}
		href={localizedHref('/join', locale)}
	/>
</div>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
		gap: var(--space-md);
		margin: 0;
		padding: var(--space-lg) 0 var(--space-2xl);
		list-style: none;
	}

	.empty {
		padding: var(--space-2xl) 0;
		font-size: 1.125rem;
	}
</style>
