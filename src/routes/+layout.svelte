<script lang="ts">
	import '#lib/styles/global.css';

	import Sidebar from '#lib/components/layout/Sidebar.svelte';
	import MobileHeader from '#lib/components/layout/MobileHeader.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';
	import favicon from '#lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="app-layout">
	<Sidebar />

	<div class="main-column">
		<MobileHeader />
		<main class="main-content">
			{@render children()}
		</main>
		<Footer />
	</div>
</div>

<style>
	.app-layout {
		display: grid;
		grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
		min-height: 100dvh;
	}

	.main-column {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.main-content {
		flex: 1;
		min-width: 0;
	}

	@media (max-width: 1024px) {
		.app-layout {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
