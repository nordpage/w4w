<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		crumbs,
		eyebrow,
		title,
		intro,
		aside
	}: {
		crumbs: { label: string; href?: string }[];
		eyebrow?: string;
		title: string;
		intro?: string;
		aside?: Snippet;
	} = $props();
</script>

<header class="page-header">
	<nav class="crumbs" aria-label="Breadcrumb">
		<ol>
			{#each crumbs as crumb, i}
				<li>
					{#if crumb.href && i < crumbs.length - 1}
						<a href={crumb.href}>{crumb.label}</a>
					{:else}
						<span aria-current="page">{crumb.label}</span>
					{/if}
				</li>
			{/each}
		</ol>
	</nav>

	<div class="head">
		<div class="text">
			{#if eyebrow}<p class="eyebrow">{eyebrow}</p>{/if}
			<h1>{title}</h1>
			{#if intro}<p class="intro">{intro}</p>{/if}
		</div>
		{#if aside}
			<div class="aside">{@render aside()}</div>
		{/if}
	</div>
</header>

<style>
	.crumbs {
		padding: var(--space-md) 0 var(--space-sm);
		border-bottom: 1px solid var(--color-text);
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	ol {
		display: flex;
		flex-wrap: wrap;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li + li::before {
		content: '/';
		margin-inline: 0.6em;
		opacity: 0.5;
	}

	a {
		text-decoration: none;
		opacity: 0.7;
	}

	a:hover {
		opacity: 1;
		text-decoration: underline;
	}

	.head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--space-lg);
		padding: var(--space-xl) 0 var(--space-lg);
	}

	.text {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		max-width: 62ch;
	}

	h1 {
		font-size: clamp(2.5rem, 4.5vw, 4rem);
		font-weight: 800;
		line-height: 0.95;
		letter-spacing: -0.04em;
		color: var(--color-primary-dark);
	}

	.intro {
		font-size: 1.0625rem;
	}
</style>
