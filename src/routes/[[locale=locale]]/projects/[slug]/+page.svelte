<script lang="ts">
	import MoveUpRight from '@lucide/svelte/icons/move-up-right';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import { page } from '$app/state';
	import { getLocale, localizedHref, t } from '#lib/i18n.ts';
	import { needs, statuses } from '#lib/content/projects.ts';
	import { pages } from '#lib/content/pages.ts';
	import PageHeader from '#lib/components/ui/PageHeader.svelte';
	import Artwork from '#lib/components/ui/Artwork.svelte';
	import Avatar from '#lib/components/ui/Avatar.svelte';

	let { data } = $props();

	let locale = $derived(getLocale(page.url.pathname));
	let c = $derived(pages[locale]);
	let p = $derived(data.project);

	let facts = $derived([
		{ label: c.projects.genre, value: p.genre[locale] },
		{ label: c.projects.status, value: statuses[p.status][locale] },
		{ label: c.projects.engine, value: p.engine },
		{ label: c.projects.platforms, value: p.platforms.join(', ') }
	]);
</script>

<svelte:head>
	<title>{p.title[locale]} — Women4Women Games</title>
	<meta name="description" content={p.summary[locale]} />
</svelte:head>

<div class="page-shell">
	<PageHeader
		crumbs={[
			{ label: c.breadcrumbHome, href: localizedHref('/', locale) },
			{ label: t('projects', locale), href: localizedHref('/projects', locale) },
			{ label: p.title[locale] }
		]}
		eyebrow={`${p.genre[locale]} / ${p.platforms.join(', ')}`}
		title={p.title[locale]}
		intro={p.summary[locale]}
	/>

	<div class="cover">
		<Artwork art={p.art} />
	</div>

	<div class="layout">
		<div class="main">
			<h2 class="eyebrow">{c.projects.details}</h2>
			<p class="description">{p.description[locale]}</p>

			<section class="help" aria-labelledby="help-title">
				<h2 id="help-title" class="eyebrow">{c.projects.lookingFor}</h2>
				{#if p.needs.length}
					<ul class="chips">
						{#each p.needs as need}
							<li class="chip chip-accent">{needs[need][locale]}</li>
						{/each}
					</ul>
					<a class="btn btn-primary" href={localizedHref('/join', locale)}>
						{c.projects.offerHelp}
						<MoveUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
					</a>
				{:else}
					<p>{c.projects.noNeeds}</p>
				{/if}
			</section>
		</div>

		<aside class="side">
			<dl class="facts">
				{#each facts as fact}
					<div>
						<dt class="eyebrow">{fact.label}</dt>
						<dd>{fact.value}</dd>
					</div>
				{/each}
			</dl>

			<div class="block">
				<p class="eyebrow">{c.projects.team}</p>
				<ul class="team">
					{#each data.team as member (member.slug)}
						<li>
							<a href={localizedHref(`/members/${member.slug}`, locale)}>
								<span class="mini-avatar">
									<Avatar name={member.name[locale]} tone={member.tone} />
								</span>
								<span>
									<strong>{member.name[locale]}</strong>
									<small>{member.title[locale]}</small>
								</span>
							</a>
						</li>
					{/each}
				</ul>
			</div>

			{#if p.links.length}
				<div class="block">
					<p class="eyebrow">{c.projects.links}</p>
					<ul class="links">
						{#each p.links as link}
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
	</div>

	<a class="arrow-link back" href={localizedHref('/projects', locale)}>
		<ArrowLeft size={16} strokeWidth={2.5} aria-hidden="true" />
		{c.projects.back}
	</a>
</div>

<style>
	.cover {
		aspect-ratio: 21 / 8;
		min-height: 0;
		overflow: hidden;
		margin-bottom: var(--space-xl);
	}

	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 300px;
		gap: var(--space-2xl);
		padding: var(--space-lg) 0 var(--space-2xl);
		border-top: 1px solid var(--color-text);
	}

	.main,
	.side,
	.block,
	.help {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.side {
		gap: var(--space-lg);
	}

	.description {
		max-width: 62ch;
		font-size: 1.125rem;
	}

	.help {
		gap: var(--space-md);
		margin-top: var(--space-xl);
		padding: var(--space-lg);
		background-color: rgb(255 255 255 / 45%);
		border: 1px solid var(--color-surface);
		border-radius: var(--border-radius);
	}

	.chips,
	.links,
	.team {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.facts {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-md);
		margin: 0;
	}

	.facts dt {
		font-size: 0.6875rem;
		opacity: 0.7;
	}

	.facts dd {
		margin: 0;
		font-weight: 600;
	}

	.team {
		flex-direction: column;
		gap: var(--space-sm);
	}

	.team a {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		text-decoration: none;
	}

	.team a:hover strong {
		text-decoration: underline;
	}

	.team small {
		display: block;
		font-size: 0.8125rem;
		opacity: 0.75;
	}

	.mini-avatar {
		width: 48px;
		flex-shrink: 0;
	}

	.mini-avatar :global(.avatar) {
		aspect-ratio: 1;
	}

	.back {
		align-self: flex-start;
	}

	@media (max-width: 860px) {
		.layout {
			grid-template-columns: minmax(0, 1fr);
		}

		.cover {
			aspect-ratio: 16 / 9;
		}
	}
</style>
