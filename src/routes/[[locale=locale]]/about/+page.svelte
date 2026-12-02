<script lang="ts">
	import { page } from '$app/state';
	import { getLocale, localizedHref, t } from '#lib/i18n.ts';
	import { info } from '#lib/content/info.ts';
	import PageHeader from '#lib/components/ui/PageHeader.svelte';
	import TextSections from '#lib/components/ui/TextSections.svelte';
	import CtaBanner from '#lib/components/ui/CtaBanner.svelte';

	let locale = $derived(getLocale(page.url.pathname));
	let c = $derived(info[locale].about);
</script>

<svelte:head>
	<title>{c.title.replace(/\.$/, '')} — Women4Women Games</title>
	<meta name="description" content={c.intro} />
</svelte:head>

<div class="page-shell">
	<PageHeader
		crumbs={[{ label: t('home', locale), href: localizedHref('/', locale) }, { label: t('about', locale) }]}
		eyebrow={c.eyebrow}
		title={c.title}
		intro={c.intro}
	/>

	<TextSections sections={c.sections} />

	<div class="cta">
		<CtaBanner title={c.cta.title} text={c.cta.text} button={c.cta.button} href={localizedHref('/join', locale)} />
	</div>
</div>

<style>
	.cta {
		margin-top: var(--space-lg);
	}
</style>
