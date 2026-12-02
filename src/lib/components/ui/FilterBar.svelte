<script lang="ts" module>
	export interface FilterGroup {
		/** URL search param, e.g. `role`. */
		param: string;
		label: string;
		options: { value: string; label: string; count: number }[];
	}
</script>

<script lang="ts">
	import { page } from '$app/state';

	let {
		groups,
		allLabel,
		resetLabel,
		resultLabel
	}: { groups: FilterGroup[]; allLabel: string; resetLabel: string; resultLabel: string } =
		$props();

	let params = $derived(page.url.searchParams);
	let hasFilters = $derived(groups.some((g) => params.has(g.param)));

	/** Link that sets (or clears, when `value` is null) one filter, keeping the others. */
	function hrefFor(param: string, value: string | null): string {
		const next = new URLSearchParams(params.toString());
		if (value === null) next.delete(param);
		else next.set(param, value);
		const query = next.toString();
		return query ? `?${query}` : page.url.pathname;
	}
</script>

<div class="filters">
	{#each groups as group}
		<div class="group" role="group" aria-label={group.label}>
			<span class="label eyebrow">{group.label}</span>
			<ul>
				<li>
					<a
						href={hrefFor(group.param, null)}
						class:active={!params.has(group.param)}
						aria-current={!params.has(group.param) ? 'true' : undefined}
						data-sveltekit-noscroll
						data-sveltekit-replacestate
					>
						{allLabel}
					</a>
				</li>
				{#each group.options as option}
					{@const active = params.get(group.param) === option.value}
					<li>
						<a
							href={hrefFor(group.param, active ? null : option.value)}
							class:active
							aria-current={active ? 'true' : undefined}
							data-sveltekit-noscroll
							data-sveltekit-replacestate
						>
							{option.label}
							<span class="count">{option.count}</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/each}

	<div class="summary">
		<span>{resultLabel}</span>
		{#if hasFilters}
			<a href={page.url.pathname} data-sveltekit-noscroll data-sveltekit-replacestate>
				{resetLabel}
			</a>
		{/if}
	</div>
</div>

<style>
	.filters {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		padding: var(--space-md) 0;
		border-top: 1px solid var(--color-text);
		border-bottom: 1px solid var(--color-surface);
	}

	.group {
		display: grid;
		grid-template-columns: 150px minmax(0, 1fr);
		align-items: baseline;
		gap: var(--space-md);
	}

	.label {
		padding-top: 6px;
	}

	ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	ul a {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		min-height: 34px;
		padding: 4px 14px;
		border: 1px solid var(--color-surface);
		border-radius: 999px;
		font-size: 0.875rem;
		font-weight: 500;
		text-decoration: none;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast);
	}

	ul a:hover {
		border-color: var(--color-text);
	}

	ul a.active {
		background-color: var(--color-primary-dark);
		border-color: var(--color-primary-dark);
		color: var(--color-background);
	}

	.count {
		font-size: 0.75rem;
		opacity: 0.6;
	}

	.summary {
		display: flex;
		gap: var(--space-md);
		font-size: 0.875rem;
	}

	.summary a {
		color: var(--color-primary);
		font-weight: 600;
	}

	@media (max-width: 640px) {
		.group {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-sm);
		}

		.label {
			padding-top: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		ul a {
			transition: none;
		}
	}
</style>
