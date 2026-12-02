<script lang="ts">
	import { tick } from 'svelte';
	import MoveUpRight from '@lucide/svelte/icons/move-up-right';
	import CircleCheck from '@lucide/svelte/icons/circle-check';
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { getLocale, localizedHref } from '#lib/i18n.ts';
	import { openTo, roles, type OpenTo, type Role } from '#lib/content/members.ts';
	import { joinPage } from '#lib/content/joinPage.ts';
	import { pages } from '#lib/content/pages.ts';
	import { levels, limits, type Application, type Errors, type Field, type Level } from '#lib/join.ts';
	import PageHeader from '#lib/components/ui/PageHeader.svelte';

	let { form } = $props();

	let locale = $derived(getLocale(page.url.pathname));
	let c = $derived(joinPage[locale]);
	let href = (path: string) => localizedHref(path, locale);

	let submitting = $state(false);
	let formEl = $state<HTMLFormElement>();
	let successEl = $state<HTMLElement>();

	let success = $derived(Boolean(form && 'success' in form && form.success));
	let errors: Errors = $derived((form && 'errors' in form ? form.errors : undefined) ?? {});
	let values: Partial<Application> = $derived((form && 'values' in form ? form.values : undefined) ?? {});
	let serverError = $derived(Boolean(form && 'serverError' in form && form.serverError));
	let hasErrors = $derived(Object.keys(errors).length > 0);

	const roleKeys = Object.keys(roles) as Role[];
	const levelKeys = Object.keys(levels) as Level[];
	const openKeys = Object.keys(openTo) as OpenTo[];

	function describedBy(field: Field, hint = true): string | undefined {
		const ids = [hint && `${field}-hint`, errors[field] && `${field}-error`].filter(Boolean);
		return ids.length ? ids.join(' ') : undefined;
	}

	async function focusResult() {
		await tick();
		if (success) {
			successEl?.focus();
			successEl?.scrollIntoView({ block: 'center' });
			return;
		}
		const invalid = formEl?.querySelector<HTMLElement>('[aria-invalid="true"]');
		invalid?.focus();
	}
</script>

<svelte:head>
	<title>{c.crumb} — Women4Women Games</title>
	<meta name="description" content={c.intro} />
</svelte:head>

<div class="page-shell">
	<PageHeader
		crumbs={[{ label: pages[locale].breadcrumbHome, href: href('/') }, { label: c.crumb }]}
		eyebrow={c.eyebrow}
		title={c.title}
		intro={c.intro}
	/>

	<div class="layout">
		<div class="form-column">
			{#if success}
				<section class="success" bind:this={successEl} tabindex="-1" aria-live="polite">
					<CircleCheck size={40} strokeWidth={1.75} aria-hidden="true" />
					<h2>{c.success.title}</h2>
					<p>{c.success.text}</p>
					<div class="success-links">
						<a class="btn btn-primary" href={href('/members')}>
							{c.success.members}
							<MoveUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
						</a>
						<a class="arrow-link" href={href('/projects')}>
							{c.success.projects}
							<MoveUpRight size={14} strokeWidth={2.5} aria-hidden="true" />
						</a>
					</div>
				</section>
			{:else}
				<form
					method="POST"
					novalidate
					bind:this={formEl}
					use:enhance={() => {
						submitting = true;
						return async ({ update }) => {
							await update({ reset: false });
							submitting = false;
							await focusResult();
						};
					}}
				>
					{#if hasErrors || serverError}
						<p class="form-alert" role="alert">
							{serverError ? c.serverError : c.formError}
						</p>
					{/if}

					<!-- Honeypot: hidden from people, tempting for bots. -->
					<div class="honeypot" aria-hidden="true">
						<label>Website <input type="text" name="website" tabindex="-1" autocomplete="off" /></label>
					</div>

					<fieldset>
						<legend><span class="num">01</span>{c.sections.about}</legend>

						<div class="row">
							{@render text('name', c.fields.name.label, c.fields.name.hint, { autocomplete: 'given-name', required: true })}
							{@render text('email', c.fields.email.label, c.fields.email.hint, { type: 'email', autocomplete: 'email', required: true })}
						</div>
						{@render text('contact', c.fields.contact.label, c.fields.contact.hint, { placeholder: '@username' })}
					</fieldset>

					<fieldset>
						<legend><span class="num">02</span>{c.sections.work}</legend>

						<div class="row">
							<div class="field">
								<label for="role">{c.fields.role.label}<span class="req" aria-hidden="true">*</span></label>
								<select
									id="role"
									name="role"
									required
									aria-invalid={errors.role ? 'true' : undefined}
									aria-describedby={describedBy('role', false)}
								>
									<option value="" disabled selected={!values.role}>{c.fields.role.placeholder}</option>
									{#each roleKeys as key}
										<option value={key} selected={values.role === key}>{roles[key][locale]}</option>
									{/each}
								</select>
								{@render error('role')}
							</div>

							<div class="field">
								<label for="level">{c.fields.level.label}</label>
								<select id="level" name="level">
									<option value="" selected={!values.level}>{c.fields.level.placeholder}</option>
									{#each levelKeys as key}
										<option value={key} selected={values.level === key}>{levels[key][locale]}</option>
									{/each}
								</select>
							</div>
						</div>

						{@render text('portfolio', c.fields.portfolio.label, c.fields.portfolio.hint, { type: 'url', placeholder: 'https://' })}
					</fieldset>

					<fieldset>
						<legend><span class="num">03</span>{c.sections.help}</legend>

						{@render area('canHelp', c.fields.canHelp.label, c.fields.canHelp.hint, true)}
						{@render area('needHelp', c.fields.needHelp.label, c.fields.needHelp.hint, false)}

						<fieldset class="checks">
							<legend class="sub-legend">{c.fields.openTo.label} <span class="opt">({c.optional})</span></legend>
							<div class="check-grid">
								{#each openKeys as key}
									<label class="check-pill">
										<input
											type="checkbox"
											name="openTo"
											value={key}
											checked={values.openTo?.includes(key)}
										/>
										<span>{openTo[key][locale]}</span>
									</label>
								{/each}
							</div>
						</fieldset>
					</fieldset>

					<fieldset>
						<legend><span class="num">04</span>{c.sections.final}</legend>

						<div class="field">
							<label class="agree">
								<input
									type="checkbox"
									name="guidelines"
									required
									checked={values.guidelines}
									aria-invalid={errors.guidelines ? 'true' : undefined}
									aria-describedby={describedBy('guidelines', false)}
								/>
								<span>
									{c.fields.guidelines.before}<a href={href('/guidelines')} target="_blank">{c.fields.guidelines.link}</a>{c.fields.guidelines.after}
								</span>
							</label>
							{@render error('guidelines')}
						</div>

						<div class="field">
							<label class="agree">
								<input
									type="checkbox"
									name="consent"
									required
									checked={values.consent}
									aria-invalid={errors.consent ? 'true' : undefined}
									aria-describedby={describedBy('consent', false)}
								/>
								<span>{c.fields.consent.label}</span>
							</label>
							{@render error('consent')}
						</div>
					</fieldset>

					<button class="btn btn-primary submit" type="submit" disabled={submitting}>
						{submitting ? c.sending : c.submit}
						{#if !submitting}<MoveUpRight size={16} strokeWidth={2.5} aria-hidden="true" />{/if}
					</button>
				</form>
			{/if}
		</div>

		<aside class="steps">
			<h2 class="eyebrow">{c.steps.title}</h2>
			<ol>
				{#each c.steps.items as step, i}
					<li>
						<span class="step-num">{String(i + 1).padStart(2, '0')}</span>
						<div>
							<h3>{step.title}</h3>
							<p>{step.text}</p>
						</div>
					</li>
				{/each}
			</ol>
		</aside>
	</div>
</div>

{#snippet error(field: Field)}
	{#if errors[field]}
		<p class="error" id="{field}-error">{c.errors[errors[field]]}</p>
	{/if}
{/snippet}

{#snippet text(
	field: 'name' | 'email' | 'contact' | 'portfolio',
	label: string,
	hint: string,
	opts: { type?: string; autocomplete?: AutoFill; placeholder?: string; required?: boolean }
)}
	<div class="field">
		<label for={field}>
			{label}{#if opts.required}<span class="req" aria-hidden="true">*</span>{/if}
		</label>
		<input
			id={field}
			name={field}
			type={opts.type ?? 'text'}
			autocomplete={opts.autocomplete}
			placeholder={opts.placeholder}
			required={opts.required}
			maxlength={limits.short}
			value={values[field] ?? ''}
			aria-invalid={errors[field] ? 'true' : undefined}
			aria-describedby={describedBy(field)}
		/>
		<p class="hint" id="{field}-hint">{hint}</p>
		{@render error(field)}
	</div>
{/snippet}

{#snippet area(field: 'canHelp' | 'needHelp', label: string, hint: string, required: boolean)}
	<div class="field">
		<label for={field}>
			{label}{#if required}<span class="req" aria-hidden="true">*</span>{/if}
		</label>
		<textarea
			id={field}
			name={field}
			rows="4"
			{required}
			maxlength={limits.long}
			aria-invalid={errors[field] ? 'true' : undefined}
			aria-describedby={describedBy(field)}>{values[field] ?? ''}</textarea
		>
		<p class="hint" id="{field}-hint">{hint}</p>
		{@render error(field)}
	</div>
{/snippet}

<style>
	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 300px;
		gap: var(--space-2xl);
		padding: var(--space-lg) 0 var(--space-2xl);
		border-top: 1px solid var(--color-text);
	}

	/* Form */

	form {
		display: flex;
		flex-direction: column;
		gap: var(--space-xl);
		max-width: 720px;
	}

	fieldset {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		min-width: 0;
		margin: 0;
		padding: 0;
		border: 0;
	}

	legend {
		display: flex;
		align-items: baseline;
		gap: var(--space-sm);
		width: 100%;
		margin-bottom: var(--space-md);
		padding: 0 0 var(--space-xs);
		border-bottom: 1px solid var(--color-surface);
		font-family: var(--font-heading);
		font-size: 1.375rem;
		font-weight: 800;
		color: var(--color-primary-dark);
	}

	.num {
		font-size: 0.875rem;
		font-weight: 600;
		opacity: 0.5;
	}

	.row {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-md);
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	label {
		font-weight: 600;
	}

	.req {
		margin-left: 2px;
		color: #b0521e;
	}

	input:not([type='checkbox']),
	select,
	textarea {
		width: 100%;
		min-height: 46px;
		padding: 10px 12px;
		background-color: rgb(255 255 255 / 65%);
		color: var(--color-text);
		border: 1px solid #b9b0a8;
		border-radius: var(--border-radius);
		transition:
			border-color var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	textarea {
		min-height: 110px;
		resize: vertical;
	}

	input:not([type='checkbox']):hover,
	select:hover,
	textarea:hover {
		border-color: var(--color-text);
	}

	input:not([type='checkbox']):focus-visible,
	select:focus-visible,
	textarea:focus-visible {
		outline: none;
		border-color: var(--color-primary);
		box-shadow: 0 0 0 3px rgb(78 94 7 / 22%);
	}

	[aria-invalid='true'] {
		border-color: #b0521e !important;
	}

	.hint {
		font-size: 0.8125rem;
		opacity: 0.7;
	}

	.error {
		font-size: 0.8125rem;
		font-weight: 600;
		color: #a3441a;
	}

	.form-alert {
		padding: var(--space-sm) var(--space-md);
		background-color: rgb(200 104 47 / 14%);
		border-left: 3px solid #b0521e;
		font-weight: 600;
		color: #7a3110;
	}

	/* Checkboxes */

	.sub-legend {
		margin-bottom: var(--space-sm);
		padding: 0;
		border: 0;
		font-family: var(--font-body);
		font-size: 1rem;
		font-weight: 600;
		color: var(--color-text);
	}

	.opt {
		font-weight: 400;
		opacity: 0.6;
	}

	.check-grid {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm);
	}

	.check-pill {
		position: relative;
		font-weight: 500;
		cursor: pointer;
	}

	.check-pill input {
		position: absolute;
		opacity: 0;
	}

	.check-pill span {
		display: inline-flex;
		align-items: center;
		min-height: 38px;
		padding: 6px 16px;
		border: 1px solid #b9b0a8;
		border-radius: 999px;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast);
	}

	.check-pill:hover span {
		border-color: var(--color-text);
	}

	.check-pill input:checked + span {
		background-color: var(--color-primary-dark);
		border-color: var(--color-primary-dark);
		color: var(--color-background);
	}

	.check-pill input:checked + span::before {
		content: '✓';
		margin-right: 6px;
	}

	.check-pill input:focus-visible + span {
		outline: 2px solid var(--color-primary);
		outline-offset: 3px;
	}

	.agree {
		display: flex;
		align-items: flex-start;
		gap: var(--space-sm);
		font-weight: 400;
		cursor: pointer;
	}

	.agree input {
		flex-shrink: 0;
		width: 20px;
		height: 20px;
		margin: 2px 0 0;
		accent-color: var(--color-primary);
	}

	.agree input[aria-invalid='true'] {
		outline: 2px solid #b0521e;
		outline-offset: 2px;
	}

	.agree a {
		color: var(--color-primary);
		font-weight: 600;
	}

	.submit {
		min-height: 52px;
		padding-inline: var(--space-xl);
		font-size: 1.0625rem;
	}

	.submit:disabled {
		opacity: 0.7;
		cursor: progress;
	}

	.honeypot {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	/* Success */

	.success {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-md);
		max-width: 720px;
		padding: var(--space-2xl) var(--space-xl);
		background-color: rgb(255 255 255 / 55%);
		border: 1px solid var(--color-surface);
		border-radius: var(--border-radius);
		color: var(--color-primary);
	}

	.success:focus {
		outline: none;
	}

	.success h2 {
		font-size: clamp(1.75rem, 3vw, 2.5rem);
		font-weight: 800;
		color: var(--color-primary-dark);
	}

	.success p {
		max-width: 52ch;
		color: var(--color-text);
	}

	.success-links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-lg);
		color: var(--color-text);
	}

	/* Steps aside */

	.steps {
		position: sticky;
		top: var(--space-lg);
		align-self: start;
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		padding: var(--space-lg);
		background-color: var(--color-primary-dark);
		color: var(--color-background);
		border-radius: 2px;
	}

	.steps ol {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.steps li {
		display: flex;
		gap: var(--space-md);
	}

	.step-num {
		font-family: var(--font-heading);
		font-size: 1.25rem;
		font-weight: 500;
		color: var(--color-accent);
	}

	.steps h3 {
		font-size: 1.0625rem;
		font-weight: 800;
	}

	.steps p {
		font-size: 0.875rem;
		line-height: 1.5;
		opacity: 0.85;
	}

	@media (max-width: 960px) {
		.layout {
			grid-template-columns: minmax(0, 1fr);
		}

		.steps {
			position: static;
			order: -1;
		}
	}

	@media (max-width: 560px) {
		.row {
			grid-template-columns: minmax(0, 1fr);
		}

		.submit {
			align-self: stretch;
			justify-content: center;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		input,
		select,
		textarea,
		.check-pill span {
			transition: none;
		}
	}
</style>
