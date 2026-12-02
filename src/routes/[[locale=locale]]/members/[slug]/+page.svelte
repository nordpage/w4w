<script lang="ts">
	import MoveUpRight from '@lucide/svelte/icons/move-up-right';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import { page } from '$app/state';
	import { getLocale, localizedHref, t } from '#lib/i18n.ts';
	import { openTo, roles } from '#lib/content/members.ts';
	import { pages } from '#lib/content/pages.ts';
	import PageHeader from '#lib/components/ui/PageHeader.svelte';
	import Avatar from '#lib/components/ui/Avatar.svelte';
	import ProjectCard from '#lib/components/projects/ProjectCard.svelte';

	let { data } = $props();

	let locale = $derived(getLocale(page.url.pathname));
	let c = $derived(pages[locale]);
	let m = $derived(data.member);
</script>

<svelte:head>
	<title>{m.name[locale]} — {m.title[locale]} — Women4Women Games</title>
	<meta name="description" content={m.bio[locale]} />
</svelte:head>

<div class="page-shell">
	<PageHeader
		crumbs={[
			{ label: c.breadcrumbHome, href: localizedHref('/', locale) },
			{ label: t('members', locale), href: localizedHref('/members', locale) },
			{ label: m.name[locale] }
		]}
		eyebrow={`${roles[m.role][locale]} · ${m.city[locale]}`}
		title={m.name[locale]}
		intro={m.title[locale]}
	/>

	<div class="profile">
		<aside class="side">
			<div class="portrait">
				<Avatar name={m.name[locale]} tone={m.tone} />
			</div>

			<div class="block">
				<p class="eyebrow">{c.members.openTo}</p>
				<ul class="chips">
					{#each m.openTo as key}
						<li class="chip chip-accent">{openTo[key][locale]}</li>
					{/each}
				</ul>
			</div>

			{#if m.links.length}
				<div class="block">
					<p class="eyebrow">{c.members.contact}</p>
					<ul class="links">
						{#each m.links as link}
							<li>
								<a class="arrow-link" href={link.href} rel="noopener">
									{link.label}
									<MoveUpRight size={14} strokeWidth={2.5} aria-hidden="true" />
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/if}
		</aside>

		<div class="main">
			<p class="bio">{m.bio[locale]}</p>

			<section class="block">
				<h2 class="eyebrow">{c.members.helpsWith}</h2>
				<ol class="helps">
					{#each m.helpsWith[locale] as item, i}
						<li>
							<span class="num">{String(i + 1).padStart(2, '0')}</span>
							{item}
						</li>
					{/each}
				</ol>
			</section>

			<section class="block">
				<h2 class="eyebrow">{c.members.skills}</h2>
				<ul class="chips">
					{#each m.skills as skill}
						<li class="chip">{skill}</li>
					{/each}
				</ul>
			</section>
		</div>
	</div>

	{#if data.projects.length}
		<section class="projects">
			<h2>{c.members.projects}</h2>
			<ul>
				{#each data.projects as project (project.slug)}
					<li><ProjectCard {project} {locale} /></li>
				{/each}
			</ul>
		</section>
	{/if}

	<a class="arrow-link back" href={localizedHref('/members', locale)}>
		<ArrowLeft size={16} strokeWidth={2.5} aria-hidden="true" />
		{c.members.back}
	</a>
</div>

<style>
	.profile {
		display: grid;
		grid-template-columns: 260px minmax(0, 1fr);
		gap: var(--space-2xl);
		padding: var(--space-lg) 0 var(--space-2xl);
		border-top: 1px solid var(--color-text);
	}

	.side,
	.main {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
	}

	.portrait :global(.avatar) {
		aspect-ratio: 4 / 5;
	}

	.block {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.chips,
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 6px var(--space-md);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.chips {
		gap: 6px;
	}

	.bio {
		max-width: 60ch;
		font-family: var(--font-heading);
		font-size: clamp(1.25rem, 2vw, 1.625rem);
		font-weight: 600;
		line-height: 1.35;
		color: var(--color-primary-dark);
	}

	.helps {
		margin: 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid var(--color-surface);
	}

	.helps li {
		display: flex;
		gap: var(--space-md);
		padding: var(--space-sm) 0;
		border-bottom: 1px solid var(--color-surface);
		font-size: 1.0625rem;
	}

	.num {
		font-variant-numeric: tabular-nums;
		opacity: 0.5;
	}

	.projects {
		padding: var(--space-lg) 0 var(--space-2xl);
		border-top: 1px solid var(--color-text);
	}

	.projects h2 {
		margin-bottom: var(--space-lg);
		font-size: clamp(1.75rem, 2.6vw, 2.5rem);
		font-weight: 800;
		color: var(--color-primary-dark);
	}

	.projects ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
		gap: var(--space-xl) var(--space-lg);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.back {
		align-self: flex-start;
	}

	@media (max-width: 760px) {
		.profile {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-lg);
		}

		.portrait {
			max-width: 200px;
		}
	}
</style>
