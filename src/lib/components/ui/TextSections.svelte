<script lang="ts">
	import type { Section } from '#lib/content/info.ts';

	let { sections, numbered = true }: { sections: Section[]; numbered?: boolean } = $props();
</script>

<ol class="sections" class:numbered>
	{#each sections as section, i}
		<li>
			<h2>
				{#if numbered}<span class="num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{/if}
				{section.title}
			</h2>
			<div class="body">
				<p>{section.text}</p>
				{#if section.points}
					<ul>
						{#each section.points as point}<li>{point}</li>{/each}
					</ul>
				{/if}
			</div>
		</li>
	{/each}
</ol>

<style>
	.sections {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.sections > li {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
		gap: var(--space-md) var(--space-2xl);
		padding: var(--space-xl) 0;
		border-top: 1px solid var(--color-surface);
	}

	h2 {
		display: flex;
		gap: var(--space-md);
		align-items: baseline;
		font-size: clamp(1.25rem, 2vw, 1.625rem);
		font-weight: 800;
		line-height: 1.15;
		letter-spacing: -0.02em;
		color: var(--color-primary-dark);
	}

	.num {
		flex: none;
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: #c8682f;
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		max-width: 62ch;
		font-size: 1.0625rem;
	}

	ul {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		margin: 0;
		padding-left: 1.2em;
	}

	ul li::marker {
		color: var(--color-primary);
	}

	@media (max-width: 720px) {
		.sections > li {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
