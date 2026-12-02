<script lang="ts">
	import type { Locale } from '#lib/i18n.ts';
	import { localizedHref } from '#lib/i18n.ts';
	import { needs, statuses, type Project } from '#lib/content/projects.ts';
	import Artwork from '#lib/components/ui/Artwork.svelte';

	let { project, locale }: { project: Project; locale: Locale } = $props();

	let href = $derived(localizedHref(`/projects/${project.slug}`, locale));
</script>

<article class="project-card">
	<div class="cover">
		<Artwork art={project.art} />
		<span class="status chip chip-muted">{statuses[project.status][locale]}</span>
	</div>
	<h3><a {href}>{project.title[locale]}</a></h3>
	<p class="meta">{project.genre[locale]} / {project.platforms.join(', ')}</p>
	<p class="summary">{project.summary[locale]}</p>
	{#if project.needs.length}
		<ul class="chips">
			{#each project.needs as need}
				<li class="chip chip-accent">{needs[need][locale]}</li>
			{/each}
		</ul>
	{/if}
</article>

<style>
	.project-card {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.cover {
		position: relative;
		aspect-ratio: 16 / 9;
		margin-bottom: var(--space-sm);
		overflow: hidden;
	}

	.cover :global(.artwork) {
		transition: transform var(--transition-normal);
	}

	.project-card:hover .cover :global(.artwork) {
		transform: scale(1.04);
	}

	.status {
		position: absolute;
		top: var(--space-sm);
		left: var(--space-sm);
		background-color: var(--color-background);
	}

	h3 {
		font-size: 1.25rem;
		font-weight: 800;
		color: var(--color-primary-dark);
	}

	h3 a {
		text-decoration: none;
	}

	h3 a::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	.project-card:hover h3 a {
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	.meta {
		font-size: 0.75rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.summary {
		font-size: 0.9375rem;
		line-height: 1.5;
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin: var(--space-xs) 0 0;
		padding: 0;
		list-style: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.cover :global(.artwork) {
			transition: none;
		}
	}
</style>
