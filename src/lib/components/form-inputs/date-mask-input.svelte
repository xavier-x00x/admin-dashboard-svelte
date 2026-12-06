<script lang="ts">
	import { untrack } from 'svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Calendar, ChevronLeft, ChevronRight } from '@lucide/svelte';
	import { cn } from '#lib/utils.js';
	import {
		type DateMaskFormat,
		applyDateMask,
		formatDateCustom,
		getCalendarDays,
		getMonthYearLabel,
		isSameDay,
		parseMaskedDate
	} from '#lib/components/form-templates/date-formatting.js';

	const DAY_NAMES = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'] as const;

	let {
		id = 'date-mask-input',
		name,
		value = $bindable<Date | null>(null),
		format = 'DD/MM/YYYY',
		error = $bindable<string>(''),
		placeholder,
		align = 'right',
		disabled = false,
		showErrorMessage = true,
		class: className = ''
	}: {
		id?: string;
		name?: string;
		value?: Date | null;
		format?: DateMaskFormat;
		error?: string;
		placeholder?: string;
		align?: 'left' | 'right';
		disabled?: boolean;
		showErrorMessage?: boolean;
		class?: string;
	} = $props();

	const initDate = untrack(() => value);
	const initFormat = untrack(() => format);

	let maskedText = $state(formatDateCustom(initDate, initFormat));
	let lastSyncedDate = $state<Date | null>(initDate);
	let lastSyncedFormat = $state<DateMaskFormat>(initFormat);

	let isOpen = $state(false);
	let viewYear = $state(initDate?.getFullYear() ?? new Date().getFullYear());
	let viewMonth = $state(initDate?.getMonth() ?? new Date().getMonth());
	let containerRef = $state<HTMLDivElement | null>(null);

	// Sinkronkan hanya saat `value` atau `format` berubah dari luar agar ketikan manual tidak tertimpa
	$effect(() => {
		const currentValue = value;
		const currentFormat = format;
		if (currentValue !== lastSyncedDate || currentFormat !== lastSyncedFormat) {
			const formatChanged = currentFormat !== lastSyncedFormat;
			lastSyncedDate = currentValue;
			lastSyncedFormat = currentFormat;

			if (currentValue && !Number.isNaN(currentValue.getTime())) {
				maskedText = formatDateCustom(currentValue, currentFormat);
				error = '';
				viewYear = currentValue.getFullYear();
				viewMonth = currentValue.getMonth();
			} else if (formatChanged) {
				const currentText = untrack(() => maskedText);
				if (currentText.length > 0) {
					const digitsOnly = currentText.replace(/\D/g, '');
					const nextMasked = applyDateMask(digitsOnly, currentFormat);
					maskedText = nextMasked;
					const result = parseMaskedDate(nextMasked, currentFormat);
					if (result.date) {
						lastSyncedDate = result.date;
						value = result.date;
						error = '';
						viewYear = result.date.getFullYear();
						viewMonth = result.date.getMonth();
					} else {
						error = nextMasked.length === 10 ? result.error : '';
					}
				} else {
					maskedText = '';
					error = '';
				}
			} else {
				maskedText = '';
				error = '';
			}
		}
	});

	const days = $derived(getCalendarDays(viewYear, viewMonth));
	const resolvedPlaceholder = $derived(
		placeholder ??
			(format === 'YYYY-MM-DD' ? 'YYYY-MM-DD (mis. 2026-11-15)' : 'DD/MM/YYYY (mis. 15/11/2026)')
	);

	function shiftMonth(delta: number) {
		const next = new Date(viewYear, viewMonth + delta, 1);
		viewYear = next.getFullYear();
		viewMonth = next.getMonth();
	}

	function handleInput(event: Event) {
		const target = event.currentTarget as HTMLInputElement;
		const formatted = applyDateMask(target.value, format);
		maskedText = formatted;
		target.value = formatted;

		if (!formatted || formatted.length < 10) {
			lastSyncedDate = null;
			value = null;
			error = '';
			return;
		}

		const result = parseMaskedDate(formatted, format);
		if (result.date) {
			lastSyncedDate = result.date;
			value = result.date;
			error = '';
			viewYear = result.date.getFullYear();
			viewMonth = result.date.getMonth();
		} else {
			lastSyncedDate = null;
			value = null;
			error = result.error;
		}
	}

	function handleBlur() {
		if (maskedText.length > 0 && maskedText.length < 10) {
			error = `Format belum lengkap (${format})`;
		}
	}

	function pickFromCalendar(day: Date) {
		const picked = new Date(day.getFullYear(), day.getMonth(), day.getDate());
		lastSyncedDate = picked;
		lastSyncedFormat = format;
		value = picked;
		maskedText = formatDateCustom(picked, format);
		error = '';
		viewYear = picked.getFullYear();
		viewMonth = picked.getMonth();
		isOpen = false;
	}

	function clearDate() {
		lastSyncedDate = null;
		lastSyncedFormat = format;
		value = null;
		maskedText = '';
		error = '';
		isOpen = false;
	}

	function handleWindowClick(event: MouseEvent) {
		if (isOpen && containerRef && !containerRef.contains(event.target as Node)) {
			isOpen = false;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && isOpen) {
			isOpen = false;
		}
	}
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleKeydown} />

<div bind:this={containerRef} class="relative w-full">
	<div class="flex items-center gap-1.5">
		<Input
			{id}
			name={name ?? id}
			type="text"
			inputmode="numeric"
			maxlength={10}
			{disabled}
			value={maskedText}
			oninput={handleInput}
			onblur={handleBlur}
			aria-invalid={Boolean(error)}
			placeholder={resolvedPlaceholder}
			class={cn(
				'h-9 flex-1 font-mono text-sm',
				error
					? 'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/30'
					: '',
				className
			)}
		/>
		<Button
			type="button"
			variant="outline"
			size="icon-lg"
			{disabled}
			class="h-9 w-9 shrink-0"
			aria-label="Buka popup kalender"
			aria-expanded={isOpen}
			onclick={() => (isOpen = !isOpen)}
		>
			<Calendar class="size-4" />
		</Button>
	</div>

	{#if showErrorMessage && error}
		<p role="alert" class="mt-1.5 text-[11px] font-medium text-destructive">{error}</p>
	{/if}

	{#if isOpen && !disabled}
		<div
			class="absolute top-[calc(100%+4px)] {align === 'right'
				? 'left-0 md:right-0 md:left-auto'
				: 'left-0'} z-50 w-72 rounded-lg border bg-popover p-3 text-popover-foreground shadow-xl"
		>
			<div class="mb-2 flex items-center justify-between">
				<Button
					type="button"
					variant="ghost"
					size="icon-sm"
					onclick={() => shiftMonth(-1)}
					aria-label="Bulan sebelumnya"
				>
					<ChevronLeft class="size-4" />
				</Button>
				<span class="text-xs font-semibold">
					{getMonthYearLabel(viewYear, viewMonth)}
				</span>
				<Button
					type="button"
					variant="ghost"
					size="icon-sm"
					onclick={() => shiftMonth(1)}
					aria-label="Bulan berikutnya"
				>
					<ChevronRight class="size-4" />
				</Button>
			</div>

			<div class="mb-1 grid grid-cols-7 text-center text-[11px] font-medium text-muted-foreground">
				{#each DAY_NAMES as hari (hari)}
					<div class="py-1">{hari}</div>
				{/each}
			</div>

			<div class="grid grid-cols-7 gap-0.5">
				{#each days as item (item.date.getTime())}
					{@const selected = isSameDay(item.date, value)}
					<button
						type="button"
						onclick={() => pickFromCalendar(item.date)}
						class="flex h-8 w-full items-center justify-center rounded-md text-xs transition-colors {selected
							? 'bg-primary font-semibold text-primary-foreground'
							: item.currentMonth
								? 'text-foreground hover:bg-accent'
								: 'text-muted-foreground/45 hover:bg-muted/50'}"
					>
						{item.date.getDate()}
					</button>
				{/each}
			</div>

			<div class="mt-2.5 flex items-center justify-between border-t pt-2">
				<Button type="button" variant="ghost" size="xs" onclick={() => pickFromCalendar(new Date())}>
					Hari Ini
				</Button>
				<Button type="button" variant="outline" size="xs" onclick={clearDate}>Kosongkan</Button>
			</div>
		</div>
	{/if}
</div>
