<script lang="ts">
	/** Illustrated portrait placeholder; pass `src` for a real photo. */
	let { name, tone = 0, src }: { name: string; tone?: number; src?: string } = $props();

	const skins = ['#e7c3a0', '#f1d2b4', '#c99572', '#f0c9a8', '#a8724f', '#d9ab86'];
	const hairs = ['#3a2a1e', '#d8b36a', '#5a3a22', '#b5532a', '#1f1712', '#5b5148'];
	const tops = ['#55603a', '#8a5a2c', '#6c4a2e', '#4e5e07', '#b8752c', '#3f4a3a'];

	let i = $derived(tone % skins.length);
</script>

<div class="avatar" title={name}>
	{#if src}
		<img {src} alt={name} loading="lazy" />
	{:else}
		<svg viewBox="0 0 80 64" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
			<rect width="80" height="64" fill="#e6d3b0" />
			<path d="M14 64 Q16 46 40 44 Q64 46 66 64Z" fill={tops[i]} />
			<rect x="35" y="34" width="10" height="12" fill={skins[i]} />
			<ellipse cx="40" cy="28" rx="11" ry="13" fill={skins[i]} />
			{#if i === 2}
				<path d="M22 22 h36 v4 h-36Z M28 22 q12 -16 24 0Z" fill="#7a5a34" />
			{:else if i === 5}
				<path d="M26 30 Q24 10 40 9 Q56 10 54 30 L56 50 Q48 44 46 30 Q40 18 34 30 Q32 44 24 50Z" fill={hairs[i]} />
			{:else}
				<path
					d="M28 30 Q26 12 40 12 Q55 12 53 28 Q47 18 34 20 Q30 24 28 30Z"
					fill={hairs[i]}
				/>
				{#if i % 2}
					<path d="M28 26 Q24 40 30 46 L32 28Z M52 26 Q56 40 50 46 L48 28Z" fill={hairs[i]} />
				{:else}
					<circle cx="50" cy="16" r="6" fill={hairs[i]} />
				{/if}
			{/if}
		</svg>
	{/if}
	<span class="visually-hidden">{name}</span>
</div>

<style>
	.avatar {
		overflow: hidden;
		aspect-ratio: 5 / 4;
		border-radius: 2px;
		background-color: var(--color-surface);
	}

	svg,
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
</style>
