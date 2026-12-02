<script lang="ts">
	import type { Art } from '#lib/content/home.ts';

	/**
	 * Illustrated placeholder scenes in the site palette.
	 * Pass `src` to show a real image instead.
	 */
	let {
		art,
		src,
		alt = '',
		label
	}: { art: Art; src?: string; alt?: string; label?: string } = $props();

	const uid = $props.id();
</script>

<figure class="artwork">
	{#if src}
		<img {src} {alt} loading="lazy" />
	{:else}
		<svg
			viewBox="0 0 400 240"
			preserveAspectRatio="xMidYMid slice"
			role={alt ? 'img' : undefined}
			aria-label={alt || undefined}
			aria-hidden={alt ? undefined : 'true'}
		>
			<defs>
				<linearGradient id="{uid}-sky" x1="0" y1="0" x2="0" y2="1">
					{#if art === 'lake'}
						<stop offset="0" stop-color="#6f7570" />
						<stop offset="1" stop-color="#c9c4b8" />
					{:else if art === 'ruins'}
						<stop offset="0" stop-color="#cfd3cf" />
						<stop offset="1" stop-color="#efe3c8" />
					{:else if art === 'field'}
						<stop offset="0" stop-color="#8a8aa6" />
						<stop offset="0.55" stop-color="#e7a77a" />
						<stop offset="1" stop-color="#f3d19c" />
					{:else if art === 'snow'}
						<stop offset="0" stop-color="#8d9aa5" />
						<stop offset="1" stop-color="#dfe4e6" />
					{:else}
						<stop offset="0" stop-color="#3b2d1c" />
						<stop offset="1" stop-color="#6b4a26" />
					{/if}
				</linearGradient>
				<radialGradient id="{uid}-glow" cx="0.5" cy="0.5" r="0.5">
					<stop offset="0" stop-color="#ffd98a" stop-opacity="0.95" />
					<stop offset="1" stop-color="#ffd98a" stop-opacity="0" />
				</radialGradient>
			</defs>

			<rect width="400" height="240" fill="url(#{uid}-sky)" />

			{#if art === 'lake'}
				<path d="M0 120 L60 80 L120 105 L190 60 L260 100 L330 70 L400 95 V170 H0Z" fill="#5c6461" />
				<!-- castle -->
				<path d="M240 74 h6 v-14 h4 v6 h4 v-10 h5 v10 h4 v-6 h4 v14 h6 v20 h-33Z" fill="#4a514f" />
				<path d="M0 140 L80 110 L170 130 L260 112 L400 135 V170 H0Z" fill="#3e4a3b" />
				<rect y="160" width="400" height="80" fill="#8b928c" />
				<path d="M0 160 H400 V172 Q200 166 0 174Z" fill="#a8ada4" opacity="0.6" />
				<path d="M40 200 H160 M220 190 H360 M90 220 H300" stroke="#c9ccc2" stroke-width="1.5" opacity="0.5" />
				{#each [10, 34, 360, 384] as x, i}
					<rect x={x + 6} y="70" width="4" height="95" fill="#3a2a1a" />
					<circle cx={x + 8} cy={78 + (i % 2) * 8} r="22" fill={i % 2 ? '#b8752c' : '#d29a3a'} />
					<circle cx={x - 4} cy={98} r="14" fill="#9a5b22" />
				{/each}
			{:else if art === 'ruins'}
				<path d="M0 150 Q100 125 200 145 T400 140 V240 H0Z" fill="#8a8a52" />
				<!-- arch ruin -->
				<g fill="#9b968a">
					<path d="M130 160 V95 Q170 55 210 95 V160 H196 V100 Q170 75 144 100 V160Z" />
					<path d="M220 160 V110 Q245 88 270 110 V160 H260 V115 Q245 102 230 115 V160Z" />
					<rect x="110" y="120" width="12" height="40" />
					<rect x="280" y="130" width="10" height="30" />
				</g>
				<path d="M0 170 Q120 160 220 172 T400 168 V240 H0Z" fill="#6f6a3a" />
				{#each [[30, 95], [70, 110], [340, 90], [385, 105]] as [x, y], i}
					<rect x={x - 2} y={y} width="4" height="80" fill="#3a2a1a" />
					<circle cx={x} cy={y} r={26 - (i % 2) * 6} fill={i % 2 ? '#c07a2a' : '#d9a441'} />
				{/each}
			{:else if art === 'field'}
				<circle cx="290" cy="150" r="24" fill="#f6c27a" opacity="0.9" />
				<path d="M0 160 Q200 140 400 158 V240 H0Z" fill="#b0874a" />
				<path d="M0 185 Q200 170 400 190 V240 H0Z" fill="#c99a4f" />
				<g stroke="#8d6a34" stroke-width="1" opacity="0.6">
					<path d="M0 205 Q200 192 400 210" fill="none" />
					<path d="M0 222 Q200 210 400 228" fill="none" />
				</g>
				<!-- windmill -->
				<path d="M188 150 L194 96 H206 L212 150Z" fill="#4a3a2a" />
				<g stroke="#4a3a2a" stroke-width="4" stroke-linecap="round">
					<path d="M200 98 L170 70" /><path d="M200 98 L232 72" />
					<path d="M200 98 L172 128" /><path d="M200 98 L228 126" />
				</g>
				<path d="M30 160 h30 M330 156 h40" stroke="#5a4a32" stroke-width="6" stroke-linecap="round" />
			{:else if art === 'snow'}
				<path d="M0 120 L80 85 L150 110 L240 70 L320 100 L400 80 V170 H0Z" fill="#b9c3c8" />
				<rect y="150" width="400" height="90" fill="#eef1f1" />
				{#each [20, 60, 330, 370, 395] as x, i}
					<path d="M{x} {60 + (i % 2) * 15} l-18 50 h10 l-14 40 h44 l-14 -40 h10Z" fill="#3f5246" />
				{/each}
				<!-- cabins -->
				<g>
					<path d="M140 150 v-28 l30 -20 l30 20 v28Z" fill="#7a4e2c" />
					<path d="M132 124 l38 -26 l38 26" fill="none" stroke="#f4f6f6" stroke-width="7" />
					<rect x="160" y="128" width="12" height="10" fill="#ffd98a" />
					<path d="M230 155 v-22 l24 -16 l24 16 v22Z" fill="#6a4426" />
					<path d="M224 135 l30 -21 l30 21" fill="none" stroke="#f4f6f6" stroke-width="6" />
					<rect x="248" y="138" width="10" height="9" fill="#ffd98a" />
				</g>
			{:else}
				<!-- lantern -->
				<circle cx="200" cy="110" r="110" fill="url(#{uid}-glow)" />
				<rect y="180" width="400" height="60" fill="#4a3018" />
				<rect x="70" y="160" width="90" height="22" rx="2" fill="#7a4a24" />
				<rect x="76" y="148" width="80" height="14" rx="2" fill="#a0683a" />
				<rect x="250" y="164" width="96" height="18" rx="2" fill="#8a5a2c" />
				<g fill="none" stroke="#2a1d10" stroke-width="5">
					<path d="M182 70 Q200 52 218 70" />
				</g>
				<rect x="180" y="72" width="40" height="8" fill="#2a1d10" />
				<rect x="184" y="80" width="32" height="76" rx="4" fill="#ffcf73" stroke="#2a1d10" stroke-width="4" />
				<path d="M200 96 q8 14 0 28 q-8 -14 0 -28Z" fill="#fff3cf" />
				<rect x="176" y="156" width="48" height="10" fill="#2a1d10" />
			{/if}
		</svg>
	{/if}

	{#if label}
		<figcaption>{label}</figcaption>
	{/if}
</figure>

<style>
	.artwork {
		position: relative;
		margin: 0;
		overflow: hidden;
		width: 100%;
		height: 100%;
		background-color: var(--color-surface);
		border-radius: 2px;
	}

	svg,
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	figcaption {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		padding: var(--space-md);
		color: #fff;
		font-size: 0.8125rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-align: center;
		text-transform: uppercase;
		text-shadow: 0 1px 8px rgb(0 0 0 / 45%);
		pointer-events: none;
	}
</style>
