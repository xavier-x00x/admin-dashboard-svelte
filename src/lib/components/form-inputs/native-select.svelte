<script module lang="ts">
	export type SelectOption = string | { value: string; label: string; disabled?: boolean };
</script>

<script lang="ts">
	import { cn } from '#lib/utils.js';

	let {
		id,
		name,
		value = $bindable(''),
		options = [],
		placeholder,
		disabled = false,
		ariaLabel,
		class: className = '',
		onchange
	}: {
		id?: string;
		name?: string;
		value?: string;
		options: readonly SelectOption[];
		placeholder?: string;
		disabled?: boolean;
		ariaLabel?: string;
		class?: string;
		onchange?: (value: string, event: Event) => void;
	} = $props();

	const normalizedOptions = $derived(
		options.map((opt) =>
			typeof opt === 'string' ? { value: opt, label: opt, disabled: false } : opt
		)
	);
</script>

<select
	{id}
	name={name ?? id}
	aria-label={ariaLabel}
	{disabled}
	bind:value
	onchange={(e) => onchange?.(e.currentTarget.value, e)}
	class={cn(
		'h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground transition-colors outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50',
		className
	)}
>
	{#if placeholder}
		<option value="" disabled>{placeholder}</option>
	{/if}
	{#each normalizedOptions as opt (opt.value)}
		<option value={opt.value} disabled={opt.disabled}>{opt.label}</option>
	{/each}
</select>
