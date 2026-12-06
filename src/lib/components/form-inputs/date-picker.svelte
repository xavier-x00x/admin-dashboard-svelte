<script lang="ts">
	import { untrack } from 'svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Calendar, ChevronLeft, ChevronRight } from '@lucide/svelte';
	import { cn } from '#lib/utils.js';
	import {
		type DateFormatOption,
		formatDateCustom,
		getCalendarDays,
		getMonthYearLabel,
		isSameDay
	} from '#lib/components/form-templates/date-formatting.js';

	const DAY_NAMES = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'] as const;

	let {
		id = 'date-picker',
		value = $bindable<Date | null>(null),
		format = 'DD/MM/YYYY',
		placeholder = 'Pilih tanggal...',
		align = 'left',
		disabled = false,
		class: className = ''
	}: {
		id?: string;
		value?: Date | null;
		format?: DateFormatOption;
		placeholder?: string;
		align?: 'left' | 'right';
		disabled?: boolean;
		class?: string;
	} = $props();

	const initDate = untrack(() => value);
	let isOpen = $state(false);
	let viewYear = $state(initDate?.getFullYear() ?? new Date().getFullYear());
	let viewMonth = $state(initDate?.getMonth() ?? new Date().getMonth());
	let containerRef = $state<HTMLDivElement | null>(null);

	$effect(() => {
		if (value && !Number.isNaN(value.getTime())) {
			viewYear = value.getFullYear();
			viewMonth = value.getMonth();
		}
	});

	const days = $derived(getCalendarDays(viewYear, viewMonth));
	const formattedValue = $derived(formatDateCustom(value, format));

	function shiftMonth(delta: number) {
		const next = new Date(viewYear, viewMonth + delta, 1);
		viewYear = next.getFullYear();
		viewMonth = next.getMonth();
	}

	function pickDate(day: Date) {
		value = new Date(day.getFullYear(), day.getMonth(), day.getDate());
		viewYear = day.getFullYear();
		viewMonth = day.getMonth();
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
	<button
		{id}
		type="button"
		{disabled}
		onclick={() => (isOpen = !isOpen)}
		aria-expanded={isOpen}
		class={cn(
			'flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-input/20 px-3 text-left text-sm transition-colors outline-none hover:bg-input/30 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30',
			className
		)}
	>
		<span class="flex min-w-0 items-center gap-2">
			<Calendar class="size-4 shrink-0 text-muted-foreground" />
			<span class="truncate {formattedValue ? 'text-foreground' : 'text-muted-foreground'}">
				{formattedValue || placeholder}
			</span>
		</span>
	</button>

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
						onclick={() => pickDate(item.date)}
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
				<Button type="button" variant="ghost" size="xs" onclick={() => pickDate(new Date())}>
					Hari Ini
				</Button>
				<Button
					type="button"
					variant="outline"
					size="xs"
					onclick={() => {
						value = null;
						isOpen = false;
					}}
				>
					Kosongkan
				</Button>
			</div>
		</div>
	{/if}
</div>
