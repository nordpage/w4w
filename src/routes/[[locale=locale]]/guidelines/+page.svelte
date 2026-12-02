<script lang="ts">
	import { page } from '$app/state';
	import { getLocale, localizedHref, t } from '#lib/i18n.ts';
	import { info } from '#lib/content/info.ts';
	import PageHeader from '#lib/components/ui/PageHeader.svelte';
	import TextSections from '#lib/components/ui/TextSections.svelte';

	let locale = $derived(getLocale(page.url.pathname));
	let c = $derived(info[locale].guidelines);
</script>

<svelte:head>
	<title>{c.title.replace(/\.$/, '')} — Women4Women Games</title>
	<meta name="description" content={c.intro} />
</svelte:head>

<div class="page-shell">
	<PageHeader
		crumbs={[{ label: t('home', locale), href: localizedHref('/', locale) }, { label: t('guidelines', locale) }]}
		eyebrow={c.eyebrow}
		title={c.title}
		intro={c.intro}
	>
		{#snippet aside()}<p class="updated">{c.updated}</p>{/snippet}
	</PageHeader>

	<TextSections sections={c.sections} />

	<p class="outro">
		{c.outro}
		<a class="arrow-link" href={localizedHref('/contact', locale)}>{t('contact', locale)} →</a>
	</p>
</div>

<style>
	.updated {
		font-size: 0.875rem;
		color: var(--color-muted);
	}

	.outro {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm) var(--space-md);
		align-items: baseline;
		padding: var(--space-xl) 0;
		border-top: 1px solid var(--color-text);
	}
</style>
