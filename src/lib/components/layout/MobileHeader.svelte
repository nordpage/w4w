<script lang="ts">
	import Menu from '@lucide/svelte/icons/menu';
	import { page } from '$app/state';
	import { getLocale, t } from '#lib/i18n.ts';
	import Logo from './Logo.svelte';
	import MobileMenu from './MobileMenu.svelte';

	let open = $state(false);
	let locale = $derived(getLocale(page.url.pathname));
</script>

<header class="mobile-header">
	<Logo compact />
	<button
		type="button"
		class="menu-button"
		aria-expanded={open}
		aria-controls="mobile-menu"
		onclick={() => (open = true)}
	>
		<Menu size={22} aria-hidden="true" />
		<span>{t('menu', locale)}</span>
	</button>
</header>

<MobileMenu bind:open />

<style>
	.mobile-header {
		position: sticky;
		top: 0;
		z-index: 20;
		display: none;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-md);
		padding: var(--space-sm) var(--space-md);
		background-color: var(--color-sidebar);
		color: var(--color-background);
	}

	.menu-button {
		display: inline-flex;
		align-items: center;
		gap: var(--space-sm);
		min-height: 44px;
		padding: var(--space-sm) var(--space-md);
		background: transparent;
		color: inherit;
		border: 1px solid rgb(255 255 255 / 30%);
		border-radius: var(--border-radius);
		font-weight: 600;
	}

	.menu-button:hover {
		border-color: var(--color-accent);
		color: var(--color-accent);
	}

	@media (max-width: 1024px) {
		.mobile-header {
			display: flex;
		}
	}
</style>
