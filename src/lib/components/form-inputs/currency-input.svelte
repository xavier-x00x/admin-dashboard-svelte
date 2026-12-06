<script lang="ts">
	import { Input } from '#lib/components/ui/input/index.js';
	import { Coins } from '@lucide/svelte';
	import { cn } from '#lib/utils.js';
	import { formatThousandSeparator } from '#lib/components/form-templates/date-formatting.js';

	let {
		id = 'currency-input',
		name,
		value = $bindable<number>(0),
		currency = 'IDR',
		prefix,
		locale,
		placeholder = '0',
		disabled = false,
		readonly = false,
		showIcon = true,
		class: className = '',
		onValueChange
	}: {
		id?: string;
		name?: string;
		value?: number;
		currency?: 'IDR' | 'USD' | string;
		prefix?: string;
		locale?: string;
		placeholder?: string;
		disabled?: boolean;
		readonly?: boolean;
		showIcon?: boolean;
		class?: string;
		onValueChange?: (raw: number) => void;
	} = $props();

	const resolvedLocale = $derived(locale ?? (currency === 'IDR' ? 'id-ID' : 'en-US'));
	const resolvedPrefix = $derived(
		prefix ?? (currency === 'IDR' ? 'Rp' : currency === 'USD' ? '$' : currency)
	);
	const formatted = $derived(formatThousandSeparator(value, resolvedLocale));

	function handleInput(event: Event) {
		const target = event.currentTarget as HTMLInputElement;
		const digits = target.value.replace(/\D/g, '');
		const nextValue = digits ? Number(digits) : 0;
		value = nextValue;
		target.value = formatThousandSeparator(nextValue, resolvedLocale);
		onValueChange?.(nextValue);
	}
</script>

<div class="relative">
	{#if showIcon || resolvedPrefix}
		<span
			class="pointer-events-none absolute top-1/2 left-3 flex -translate-y-1/2 items-center gap-1.5 text-xs font-semibold text-muted-foreground"
		>
			{#if showIcon}
				<Coins class="size-3.5" />
			{/if}
			{resolvedPrefix}
		</span>
	{/if}
	<Input
		{id}
		name={name ?? id}
		type="text"
		inputmode="numeric"
		value={formatted}
		oninput={handleInput}
		{placeholder}
		{disabled}
		{readonly}
		class={cn(
			'h-9 font-mono text-sm font-semibold',
			showIcon ? 'pl-14' : resolvedPrefix ? 'pl-10' : 'pl-3',
			className
		)}
	/>
</div>
