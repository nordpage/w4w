<script lang="ts">
	import { page } from '$app/state';
	import { getLocale, localizedHref } from '#lib/i18n.ts';

	let { compact = false }: { compact?: boolean } = $props();

	let locale = $derived(getLocale(page.url.pathname));
</script>

<a class="logo" class:compact href={localizedHref('/', locale)} aria-label="Women4Women Games">
	<span class="mark" aria-hidden="true">W<span class="four">4</span>W.</span>
	{#if !compact}
		<span class="caption" aria-hidden="true">Women4Women<br />Games</span>
	{/if}
</a>

<style>
	.logo {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		text-decoration: none;
	}

	.mark {
		font-family: var(--font-heading);
		font-size: 3.25rem;
		font-weight: 800;
		line-height: 1;
		letter-spacing: -0.04em;
	}

	.compact .mark {
		font-size: 1.75rem;
	}

	.four {
		color: #c8682f;
	}

	.caption {
		font-size: 0.875rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		line-height: 1.4;
		text-transform: uppercase;
	}
</style>
