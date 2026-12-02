<script lang="ts">
	import { page } from '$app/state';
	import { getLocale, localizedHref } from '#lib/i18n.ts';
	import { info } from '#lib/content/info.ts';
	import Leaves from '#lib/components/ui/Leaves.svelte';

	let locale = $derived(getLocale(page.url.pathname));
	let c = $derived(info[locale].error);
	let notFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{page.status} — Women4Women Games</title>
</svelte:head>

<div class="page-shell">
	<section class="error">
		<Leaves class="error-leaves" />
		<p class="code">{page.status}</p>
		<h1>{notFound ? c.notFound : c.generic}</h1>
		<p>{notFound ? c.notFoundText : c.genericText}</p>
		<div class="actions">
			<a class="btn btn-primary" href={localizedHref('/', locale)}>{c.home}</a>
			<a class="arrow-link" href={localizedHref('/members', locale)}>{c.members} →</a>
		</div>
	</section>
</div>

<style>
	.error {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		padding: clamp(var(--space-2xl), 10vw, 160px) 0;
		overflow: hidden;
	}

	.error :global(.error-leaves) {
		position: absolute;
		right: -40px;
		top: 20px;
		width: min(420px, 60vw);
		color: var(--color-primary);
		opacity: 0.18;
		pointer-events: none;
	}

	.code {
		font-family: var(--font-heading);
		font-size: clamp(5rem, 16vw, 12rem);
		font-weight: 800;
		line-height: 0.85;
		letter-spacing: -0.06em;
		color: #c8682f;
	}

	h1 {
		font-size: clamp(2rem, 4vw, 3.25rem);
		font-weight: 800;
		letter-spacing: -0.03em;
		color: var(--color-primary-dark);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-lg);
		margin-top: var(--space-md);
	}
</style>
