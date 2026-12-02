<script lang="ts">
	import Logo from './Logo.svelte';
	import Navigation from './Navigation.svelte';
	import Leaves from '#lib/components/ui/Leaves.svelte';
</script>

<aside class="sidebar">
	<Logo />
	<Navigation />
	<Leaves class="sidebar-leaves" />
</aside>

<style>
	.sidebar {
		position: sticky;
		top: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-xl);
		height: 100dvh;
		overflow-x: hidden;
		overflow-y: auto;
		padding: var(--space-lg) var(--space-lg) var(--space-xl);
		background-color: var(--color-sidebar);
		color: var(--color-background);
	}

	.sidebar > :global(*) {
		position: relative;
		flex-shrink: 0;
	}

	.sidebar > :global(.sidebar-leaves) {
		flex-shrink: 1;
		width: 190px;
		min-height: 0;
		margin: auto 0 calc(-1 * var(--space-xl)) calc(-1 * var(--space-lg));
		color: #6b6a3a;
		opacity: 0.8;
		transform: scaleX(-1);
		pointer-events: none;
	}

	@media (max-width: 1024px) {
		.sidebar {
			display: none;
		}
	}

	@media (max-height: 820px) {
		.sidebar > :global(.sidebar-leaves) {
			display: none;
		}
	}
</style>
