<script lang="ts">
	import type { Locale } from '#lib/i18n.ts';
	import { localizedHref } from '#lib/i18n.ts';
	import { openTo, type Member } from '#lib/content/members.ts';
	import Avatar from '#lib/components/ui/Avatar.svelte';

	let { member, locale, helpsLabel }: { member: Member; locale: Locale; helpsLabel: string } =
		$props();

	let href = $derived(localizedHref(`/members/${member.slug}`, locale));
</script>

<article class="member-card">
	<div class="portrait">
		<Avatar name={member.name[locale]} tone={member.tone} />
	</div>
	<div class="body">
		<h3><a {href}>{member.name[locale]}</a></h3>
		<p class="meta">{member.title[locale]} · {member.city[locale]}</p>

		<p class="helps-label eyebrow">{helpsLabel}</p>
		<ul class="helps">
			{#each member.helpsWith[locale].slice(0, 2) as item}
				<li>{item}</li>
			{/each}
		</ul>

		<ul class="chips">
			{#each member.openTo as key}
				<li class="chip chip-accent">{openTo[key][locale]}</li>
			{/each}
		</ul>
	</div>
</article>

<style>
	.member-card {
		position: relative;
		display: grid;
		grid-template-columns: 96px minmax(0, 1fr);
		gap: var(--space-md);
		height: 100%;
		padding: var(--space-md);
		background-color: rgb(255 255 255 / 45%);
		border: 1px solid var(--color-surface);
		border-radius: var(--border-radius);
		transition:
			border-color var(--transition-fast),
			transform var(--transition-fast);
	}

	.member-card:hover {
		border-color: var(--color-text);
		transform: translateY(-2px);
	}

	.portrait :global(.avatar) {
		aspect-ratio: 4 / 5;
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: 4px;
		min-width: 0;
	}

	h3 {
		font-size: 1.25rem;
		font-weight: 800;
		color: var(--color-primary-dark);
	}

	/* Whole card is clickable via the heading link. */
	h3 a {
		text-decoration: none;
	}

	h3 a::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	.meta {
		font-size: 0.8125rem;
		opacity: 0.8;
	}

	.helps-label {
		margin-top: var(--space-sm);
		font-size: 0.6875rem;
		opacity: 0.7;
	}

	.helps {
		margin: 0;
		padding-left: 1.1em;
		font-size: 0.875rem;
		line-height: 1.45;
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin: auto 0 0;
		padding: var(--space-sm) 0 0;
		list-style: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.member-card {
			transition: none;
		}

		.member-card:hover {
			transform: none;
		}
	}
</style>
