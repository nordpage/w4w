<script lang="ts">
	import MoveUpRight from '@lucide/svelte/icons/move-up-right';
	import { page } from '$app/state';
	import { getLocale, localizedHref } from '#lib/i18n.ts';
	import { home } from '#lib/content/home.ts';
	import Artwork from '#lib/components/ui/Artwork.svelte';
	import Avatar from '#lib/components/ui/Avatar.svelte';
	import Leaves from '#lib/components/ui/Leaves.svelte';
	import CtaBanner from '#lib/components/ui/CtaBanner.svelte';
	import { projects } from '#lib/content/projects.ts';
	import { members } from '#lib/content/members.ts';

	const featured = projects.filter((p) => p.featured).slice(0, 3);
	const people = members.slice(0, 6);

	let locale = $derived(getLocale(page.url.pathname));
	let c = $derived(home[locale]);
	let href = (path: string) => localizedHref(path, locale);
</script>

<svelte:head>
	<title>Women4Women Games — {c.hero.eyebrow}</title>
	<meta name="description" content={c.hero.lead} />
</svelte:head>

<div class="page-shell">
	<header class="topbar">
		<span>{c.topbar.left}</span>
		<span>{c.topbar.right}</span>
	</header>

	<!-- Hero -->
	<section class="hero" aria-labelledby="hero-title">
		<div class="hero-text">
			<Leaves class="hero-leaves" />
			<p class="eyebrow">{c.hero.eyebrow}</p>
			<h1 id="hero-title">
				{#each c.hero.title as line}
					<span>{line}</span>
				{/each}
			</h1>
			<p class="lead">{c.hero.lead}</p>
			<a class="btn btn-primary" href={href('/join')}>
				{c.hero.cta}
				<MoveUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
			</a>
		</div>
		<div class="hero-art">
			<Artwork art="lake" label={c.hero.artLabel} />
		</div>
	</section>

	<!-- Mission -->
	<section class="section mission" aria-labelledby="mission-title">
		<div class="section-head">
			<p class="eyebrow">{c.mission.label}</p>
			<h2 id="mission-title">{c.mission.title}</h2>
		</div>
		<ol class="mission-list">
			{#each c.mission.items as item, i}
				<li>
					<a href={href(item.href)}>
						<span class="num">{String(i + 1).padStart(2, '0')}</span>
						<h3>{item.title}</h3>
						<p>{item.text}</p>
					</a>
				</li>
			{/each}
		</ol>
	</section>

	<!-- Featured projects -->
	<section class="section projects" aria-labelledby="projects-title">
		<div class="section-head">
			<p class="eyebrow">{c.projects.label}</p>
			<h2 id="projects-title">{c.projects.title}</h2>
		</div>
		<a class="more-link" href={href('/projects')}>
			{c.projects.viewAll}
			<MoveUpRight size={14} strokeWidth={2.5} aria-hidden="true" />
		</a>
		<ul class="project-grid">
			{#each featured as project (project.slug)}
				<li>
					<a class="card" href={href(`/projects/${project.slug}`)}>
						<div class="card-cover">
							<Artwork art={project.art} />
						</div>
						<h3>{project.title[locale]}</h3>
						<p class="meta">{project.genre[locale]} / {project.platforms.join(', ')}</p>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<!-- Community -->
	<section class="section people" aria-labelledby="people-title">
		<div class="section-head">
			<p class="eyebrow">{c.people.label}</p>
			<h2 id="people-title">{c.people.title}</h2>
			<p class="section-text">{c.people.text}</p>
			<a class="text-link" href={href('/members')}>
				{c.people.link}
				<MoveUpRight size={14} strokeWidth={2.5} aria-hidden="true" />
			</a>
		</div>
		<ul class="member-grid">
			{#each people as member (member.slug)}
				<li>
					<a
						href={href(`/members/${member.slug}`)}
						aria-label="{member.name[locale]}, {member.title[locale]}"
					>
						<Avatar name={member.name[locale]} tone={member.tone} />
						<span class="member-info" aria-hidden="true">
							<strong>{member.name[locale]}</strong>
							{member.title[locale]}
						</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<!-- Journal -->
	<section class="section journal" aria-labelledby="journal-title">
		<div class="section-head">
			<p class="eyebrow">{c.journal.label}</p>
			<h2 id="journal-title">{c.journal.title}</h2>
		</div>
		<a class="more-link" href={href('/journal')}>
			{c.journal.all}
			<MoveUpRight size={14} strokeWidth={2.5} aria-hidden="true" />
		</a>
		<div class="journal-body">
			<a class="journal-cover" href={href(c.journal.feature.href)} tabindex="-1" aria-hidden="true">
				<Artwork art="lantern" />
			</a>
			<article class="journal-feature">
				<p class="eyebrow">{c.journal.feature.kicker}</p>
				<h3><a href={href(c.journal.feature.href)}>{c.journal.feature.title}</a></h3>
				<p>{c.journal.feature.text}</p>
			</article>
			<ul class="journal-list">
				{#each c.journal.list as article}
					<li>
						<p class="eyebrow">{article.kicker}</p>
						<a href={href(article.href)}>
							{article.title}
							<MoveUpRight size={14} strokeWidth={2.5} aria-hidden="true" />
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- Join CTA -->
	<CtaBanner
		eyebrow={c.join.label}
		title={c.join.title}
		text={c.join.text}
		button={c.join.cta}
		href={href('/join')}
	/>
</div>

<style>
	/* Shared */

	h1,
	h2 {
		font-weight: 800;
		color: var(--color-primary-dark);
	}

	h2 {
		font-size: clamp(1.75rem, 2.6vw, 2.5rem);
		line-height: 1.05;
	}

	.more-link,
	.text-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		font-weight: 600;
		text-decoration: none;
	}

	.more-link:hover,
	.text-link:hover {
		color: var(--color-primary);
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	.section {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.75fr);
		gap: var(--space-lg) var(--space-xl);
		padding: var(--space-lg) 0 var(--space-xl);
		border-top: 1px solid var(--color-text);
	}

	.section-head {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
	}

	.section-text {
		max-width: 46ch;
		margin-top: var(--space-xs);
		font-size: 0.9375rem;
	}

	.more-link {
		grid-column: 2;
		grid-row: 1;
		justify-self: end;
		align-self: start;
	}

	/* Topbar */

	.topbar {
		display: flex;
		justify-content: space-between;
		gap: var(--space-md);
		padding: var(--space-md) 0 var(--space-sm);
		border-bottom: 1px solid var(--color-text);
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	/* Hero */

	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
		gap: var(--space-xl);
		padding: var(--space-lg) 0 var(--space-xl);
	}

	.hero-text {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.hero-text > :global(.hero-leaves) {
		position: absolute;
		top: -8px;
		right: 0;
		width: 38%;
		max-width: 190px;
		color: #c9b98f;
		opacity: 0.85;
		pointer-events: none;
	}

	h1 {
		position: relative;
		font-size: clamp(2.75rem, 5vw, 4.75rem);
		line-height: 0.92;
		letter-spacing: -0.04em;
	}

	h1 span {
		display: block;
	}

	.lead {
		max-width: 48ch;
	}

	.hero-art {
		min-height: 280px;
	}

	/* Mission */

	.mission-list {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.mission-list li + li {
		border-left: 1px solid var(--color-text);
	}

	.mission-list a {
		display: flex;
		flex-direction: column;
		gap: 2px;
		height: 100%;
		padding: 0 var(--space-lg);
		text-decoration: none;
	}

	.mission-list li:first-child a {
		padding-left: 0;
	}

	.mission-list .num {
		font-family: var(--font-heading);
		font-size: 1.375rem;
		font-weight: 500;
	}

	.mission-list h3 {
		font-size: 1.25rem;
		font-weight: 800;
		color: var(--color-primary-dark);
	}

	.mission-list p {
		font-size: 0.875rem;
		line-height: 1.45;
	}

	.mission-list a:hover h3 {
		color: var(--color-primary);
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	/* Projects */

	.project-grid {
		grid-column: 2;
		grid-row: 1;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-lg);
		margin: 0;
		padding: var(--space-xl) 0 0;
		list-style: none;
	}

	.card {
		display: flex;
		flex-direction: column;
		text-decoration: none;
	}

	.card-cover {
		aspect-ratio: 16 / 6;
		margin-bottom: var(--space-sm);
		overflow: hidden;
	}

	.card-cover :global(.artwork) {
		transition: transform var(--transition-normal);
	}

	.card:hover .card-cover :global(.artwork) {
		transform: scale(1.04);
	}

	.card h3 {
		font-size: 1.0625rem;
		font-weight: 800;
	}

	.meta {
		font-size: 0.75rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	/* People */

	.people .text-link {
		margin-top: var(--space-sm);
	}

	.member-grid {
		display: grid;
		grid-template-columns: repeat(3, 72px);
		gap: var(--space-md) var(--space-lg);
		align-content: start;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.member-grid a {
		position: relative;
		display: block;
		text-decoration: none;
	}

	.member-info {
		position: absolute;
		left: 50%;
		bottom: calc(100% + 6px);
		z-index: 1;
		display: flex;
		flex-direction: column;
		padding: 4px 8px;
		background-color: var(--color-primary-dark);
		color: var(--color-background);
		border-radius: var(--border-radius);
		font-size: 0.75rem;
		line-height: 1.3;
		white-space: nowrap;
		opacity: 0;
		transform: translate(-50%, 4px);
		transition:
			opacity var(--transition-fast),
			transform var(--transition-fast);
		pointer-events: none;
	}

	.member-grid a:hover .member-info,
	.member-grid a:focus-visible .member-info {
		opacity: 1;
		transform: translate(-50%, 0);
	}

	/* Journal */

	.journal-body {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr) minmax(0, 1.2fr);
		gap: var(--space-xl);
	}

	.journal-cover {
		display: block;
		aspect-ratio: 16 / 4.5;
	}

	.journal-feature {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
	}

	.journal-feature h3 {
		font-size: 1.25rem;
		font-weight: 800;
		color: var(--color-primary-dark);
	}

	.journal-feature h3 a {
		text-decoration: none;
	}

	.journal-feature h3 a:hover {
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	.journal-feature p:last-child {
		font-size: 0.875rem;
	}

	.journal-list {
		margin: 0;
		padding: 0 0 0 var(--space-xl);
		border-left: 1px solid var(--color-text);
		list-style: none;
	}

	.journal-list li {
		padding: var(--space-sm) 0;
	}

	.journal-list li + li {
		border-top: 1px solid var(--color-text);
	}

	.journal-list .eyebrow {
		font-size: 0.6875rem;
		font-weight: 500;
	}

	.journal-list a {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		font-weight: 600;
		text-decoration: none;
	}

	.journal-list a:hover {
		color: var(--color-primary);
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	/* Responsive */

	@media (max-width: 1200px) {
		.journal-body {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		}

		.journal-list {
			grid-column: 1 / -1;
			padding-left: 0;
			border-left: 0;
		}
	}

	@media (max-width: 860px) {
		.hero,
		.section {
			grid-template-columns: minmax(0, 1fr);
		}

		.hero-art {
			min-height: 0;
			aspect-ratio: 16 / 9;
		}

		.more-link {
			grid-column: 1;
			grid-row: auto;
			justify-self: start;
			order: 10;
		}

		.project-grid,
		.journal-body {
			grid-column: 1;
			grid-row: auto;
		}

		.project-grid {
			padding-top: 0;
		}

		.mission-list {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-md);
		}

		.mission-list li + li {
			border-left: 0;
			border-top: 1px solid var(--color-surface);
			padding-top: var(--space-md);
		}

		.mission-list a {
			padding: 0;
		}

		.project-grid {
			grid-template-columns: minmax(0, 1fr);
		}

		.card-cover {
			aspect-ratio: 16 / 7;
		}

		.member-grid {
			grid-template-columns: repeat(6, minmax(0, 1fr));
			gap: var(--space-sm);
		}

		.journal-body {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-md);
		}

		.journal-cover {
			aspect-ratio: 16 / 7;
		}

	}

	@media (max-width: 480px) {
		.member-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.topbar span:last-child {
			display: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.card-cover :global(.artwork),
		.member-info {
			transition: none;
		}
	}
</style>
