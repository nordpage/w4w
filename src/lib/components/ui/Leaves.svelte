<script lang="ts">
	/** Decorative botanical branch; colour comes from `currentColor`. */
	let { class: className = '' }: { class?: string } = $props();

	const leaves = [
		[150, 40, -40],
		[128, 62, 30],
		[118, 88, -55],
		[96, 104, 20],
		[86, 132, -60],
		[64, 146, 15],
		[54, 172, -65],
		[32, 186, 10]
	];
</script>

<svg class={className} viewBox="0 0 200 220" fill="currentColor" aria-hidden="true">
	<path
		d="M178 14 Q120 90 20 210"
		fill="none"
		stroke="currentColor"
		stroke-width="3"
		stroke-linecap="round"
	/>
	{#each leaves as [x, y, r]}
		<path
			d="M0 0 C10 -12 34 -14 44 0 C34 14 10 12 0 0Z"
			transform="translate({x} {y}) rotate({r})"
		/>
	{/each}
	<path d="M0 0 C10 -12 34 -14 44 0 C34 14 10 12 0 0Z" transform="translate(172 22) rotate(-70)" />
</svg>
