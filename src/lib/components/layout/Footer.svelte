<script lang="ts">
	import { page } from '$app/state';
	import { getLocale, localizedHref, t } from '#lib/i18n.ts';

	let locale = $derived(getLocale(page.url.pathname));
	let links = $derived([
		{ label: t('guidelines', locale), href: localizedHref('/guidelines', locale) },
		{ label: t('contact', locale), href: localizedHref('/contact', locale) },
		{ label: t('socials', locale), href: localizedHref('/contact', locale) + '#socials' }
	]);
</script>

<footer class="footer">
	<small>© 2026 Women4Women Games</small>
	<ul>
		{#each links as link}
			<li><a href={link.href}>{link.label}</a></li>
		{/each}
	</ul>
</footer>

<style>
	.footer {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--space-sm) var(--space-lg);
		--gutter: clamp(var(--space-md), 3vw, var(--space-2xl));
		width: calc(100% - 2 * var(--gutter));
		max-width: calc(var(--container-width) - 2 * var(--gutter));
		margin: 0 auto;
		padding: var(--space-sm) 0 var(--space-lg);
		border-top: 1px solid var(--color-text);
		font-size: 0.75rem;
	}

	.footer > small {
		font-size: inherit;
		font-weight: 600;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	ul {
		display: flex;
		gap: var(--space-md);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	a {
		text-decoration: none;
	}

	a:hover {
		color: var(--color-primary);
		text-decoration: underline;
	}
</style>
