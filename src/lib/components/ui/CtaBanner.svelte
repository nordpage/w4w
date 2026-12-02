<script lang="ts">
	import MoveUpRight from '@lucide/svelte/icons/move-up-right';
	import Leaves from './Leaves.svelte';

	let {
		eyebrow,
		title,
		text,
		button,
		href
	}: { eyebrow?: string; title: string; text: string; button: string; href: string } = $props();
</script>

<section class="cta" aria-label={title}>
	<Leaves class="cta-leaves" />
	<div>
		{#if eyebrow}<p class="eyebrow">{eyebrow}</p>{/if}
		<h2>{title}</h2>
		<p class="text">{text}</p>
	</div>
	<a class="btn btn-light" {href}>
		{button}
		<MoveUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
	</a>
</section>

<style>
	.cta {
		position: relative;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-lg);
		padding: var(--space-md) clamp(var(--space-md), 3vw, var(--space-2xl));
		background-color: var(--color-primary-dark);
		color: var(--color-background);
		border-radius: 2px;
	}

	.cta > * {
		position: relative;
	}

	.cta > :global(.cta-leaves) {
		position: absolute;
		left: 42%;
		top: 50%;
		width: 200px;
		color: #6b6a3a;
		transform: translateY(-50%) rotate(-90deg);
		pointer-events: none;
	}

	h2 {
		font-size: clamp(1.75rem, 2.6vw, 2.5rem);
		font-weight: 800;
		line-height: 1.05;
		color: var(--color-background);
	}

	.text {
		font-size: 0.875rem;
		opacity: 0.85;
	}

	@media (max-width: 860px) {
		.cta {
			flex-direction: column;
			align-items: flex-start;
			padding-block: var(--space-lg);
		}

		.cta > :global(.cta-leaves) {
			left: auto;
			right: -40px;
		}
	}
</style>
