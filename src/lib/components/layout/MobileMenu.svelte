<script lang="ts">
	import X from '@lucide/svelte/icons/x';
	import { page } from '$app/state';
	import { getLocale, t } from '#lib/i18n.ts';
	import Logo from './Logo.svelte';
	import Navigation from './Navigation.svelte';

	let { open = $bindable(false) }: { open?: boolean } = $props();

	let dialog: HTMLDialogElement;
	let locale = $derived(getLocale(page.url.pathname));

	$effect(() => {
		if (open && !dialog.open) dialog.showModal();
		if (!open && dialog.open) dialog.close();
	});
</script>

<dialog
	id="mobile-menu"
	bind:this={dialog}
	onclose={() => (open = false)}
	onclick={(event) => {
		if (event.target === dialog) open = false;
	}}
>
	<div class="panel">
		<div class="panel-head">
			<Logo compact />
			<button type="button" class="close" onclick={() => (open = false)}>
				<X size={22} aria-hidden="true" />
				<span class="visually-hidden">{t('closeMenu', locale)}</span>
			</button>
		</div>
		<Navigation onnavigate={() => (open = false)} />
	</div>
</dialog>

<style>
	dialog {
		width: min(340px, 100vw);
		max-width: none;
		height: 100dvh;
		max-height: none;
		margin: 0 0 0 auto;
		padding: 0;
		border: 0;
		background-color: var(--color-sidebar);
		color: var(--color-background);
	}

	dialog::backdrop {
		background-color: rgb(20 22 12 / 55%);
	}

	dialog[open] {
		animation: slide-in 200ms ease-out;
	}

	.panel {
		display: flex;
		flex-direction: column;
		gap: var(--space-xl);
		min-height: 100%;
		padding: var(--space-md) var(--space-lg) var(--space-xl);
	}

	.panel-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.close {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		background: transparent;
		color: inherit;
		border: 1px solid rgb(255 255 255 / 30%);
		border-radius: var(--border-radius);
	}

	.close:hover {
		color: var(--color-accent);
		border-color: var(--color-accent);
	}

	@keyframes slide-in {
		from {
			transform: translateX(100%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		dialog[open] {
			animation: none;
		}
	}
</style>
