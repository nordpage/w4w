<script lang="ts">
	import MoveUpRight from '@lucide/svelte/icons/move-up-right';
	import { page } from '$app/state';
	import {
		getLocale,
		locales,
		localizedHref,
		navigation,
		socialLinks,
		stripLocale,
		t
	} from '#lib/i18n.ts';

	/** Called after any link is followed (used to close the mobile menu). */
	let { onnavigate }: { onnavigate?: () => void } = $props();

	let locale = $derived(getLocale(page.url.pathname));
	let currentPath = $derived(stripLocale(page.url.pathname));

	function isActive(href: string): boolean {
		if (href === '/') return currentPath === '/';
		return currentPath === href || currentPath.startsWith(`${href}/`);
	}
</script>

<nav aria-label="Main navigation">
	{#each navigation as group}
		<div class="nav-group">
			{#if group.title}
				<p class="nav-title">{t(group.title, locale)}</p>
			{/if}

			{#each group.links as link}
				<a
					href={localizedHref(link.href, locale)}
					class:active={isActive(link.href)}
					aria-current={isActive(link.href) ? 'page' : undefined}
					onclick={onnavigate}
				>
					{#if link.num}<span class="num">{link.num} /</span>{/if}
					{t(link.key, locale)}
				</a>
			{/each}
		</div>
	{/each}
</nav>

<a class="join-button" href={localizedHref('/join', locale)} onclick={onnavigate}>
	{t('joinUs', locale)}
	<MoveUpRight size={18} strokeWidth={2.5} aria-hidden="true" />
</a>

<div class="nav-footer">
	<div class="language-switcher" role="group" aria-label={t('language', locale)}>
		{#each locales as language, index}
			{#if index > 0}<span class="divider" aria-hidden="true">/</span>{/if}
			<a
				href={localizedHref(currentPath, language)}
				hreflang={language}
				lang={language}
				class:active={locale === language}
				aria-current={locale === language ? 'true' : undefined}
				data-sveltekit-noscroll
				onclick={onnavigate}
			>
				{language.toUpperCase()}
			</a>
		{/each}
	</div>

	<div class="social-links">
		{#each socialLinks as social, index}
			{#if index > 0}<span class="dot" aria-hidden="true">·</span>{/if}
			<a href={social.href} rel="noopener">{social.label}</a>
		{/each}
	</div>
</div>

<style>
	nav {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
	}

	.nav-group {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.nav-title {
		margin-bottom: var(--space-xs);
		padding: 0 var(--space-sm) var(--space-xs);
		border-bottom: 1px solid rgb(255 255 255 / 25%);
		font-size: 0.8125rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.nav-group a {
		display: flex;
		align-items: center;
		gap: 0.4em;
		min-height: 36px;
		padding: var(--space-xs) var(--space-sm);
		border-radius: var(--border-radius);
		text-decoration: none;
		transition:
			background-color var(--transition-fast),
			color var(--transition-fast);
	}

	.num {
		font-variant-numeric: tabular-nums;
	}

	.nav-group a.active {
		background-color: rgb(225 157 41 / 28%);
		color: #fff;
		font-weight: 600;
	}

	.nav-group a:not(.active):hover {
		background-color: rgb(255 255 255 / 10%);
		color: var(--color-accent);
	}

	.join-button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-sm);
		min-height: 48px;
		padding: var(--space-sm) var(--space-md);
		background-color: #c8682f;
		color: #fff;
		border-radius: var(--border-radius);
		font-size: 1.125rem;
		font-weight: 600;
		text-decoration: none;
		transition: background-color var(--transition-fast);
	}

	.join-button:hover {
		background-color: var(--color-accent);
		color: var(--color-primary-dark);
	}

	.nav-footer {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		font-size: 0.9375rem;
	}

	.language-switcher {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.language-switcher a {
		padding-bottom: 2px;
		border-bottom: 1px solid transparent;
		text-decoration: none;
		opacity: 0.7;
	}

	.language-switcher a:hover {
		opacity: 1;
	}

	.language-switcher a.active {
		border-bottom-color: currentColor;
		font-weight: 700;
		opacity: 1;
	}

	.divider {
		opacity: 0.4;
	}

	.social-links a {
		text-decoration: none;
	}

	.dot {
		margin-inline: 0.5em;
	}

	.social-links a:hover {
		color: var(--color-accent);
	}

	@media (prefers-reduced-motion: reduce) {
		.nav-group a,
		.join-button {
			transition: none;
		}
	}
</style>
