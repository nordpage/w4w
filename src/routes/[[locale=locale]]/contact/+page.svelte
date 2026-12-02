<script lang="ts">
	import { page } from '$app/state';
	import { getLocale, localizedHref, t } from '#lib/i18n.ts';
	import { info } from '#lib/content/info.ts';
	import PageHeader from '#lib/components/ui/PageHeader.svelte';

	let locale = $derived(getLocale(page.url.pathname));
	let c = $derived(info[locale].contact);
</script>

<svelte:head>
	<title>{c.title.replace(/\.$/, '')} — Women4Women Games</title>
	<meta name="description" content={c.intro} />
</svelte:head>

<div class="page-shell">
	<PageHeader
		crumbs={[{ label: t('home', locale), href: localizedHref('/', locale) }, { label: t('contact', locale) }]}
		eyebrow={c.eyebrow}
		title={c.title}
		intro={c.intro}
	/>

	<ul class="channels" id="socials">
		{#each c.channels as channel}
			<li>
				<p class="eyebrow">{channel.label}</p>
				<a class="value" href={channel.href}>{channel.value}</a>
				<p>{channel.text}</p>
			</li>
		{/each}
	</ul>

	<p class="note">{c.note}</p>
</div>

<style>
	.channels {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
		gap: var(--space-md);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.channels li {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		padding: var(--space-lg);
		border: 1px solid var(--color-surface);
		border-radius: var(--border-radius);
		background: #fffdf8;
	}

	.value {
		font-family: var(--font-heading);
		font-size: 1.375rem;
		font-weight: 800;
		color: var(--color-primary-dark);
		text-decoration: none;
		overflow-wrap: anywhere;
	}

	.value:hover {
		text-decoration: underline;
	}

	.note {
		margin-top: var(--space-xl);
		padding: var(--space-lg) 0;
		border-top: 1px solid var(--color-text);
		max-width: 70ch;
	}
</style>
