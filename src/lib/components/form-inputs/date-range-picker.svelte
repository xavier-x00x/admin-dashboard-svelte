<script lang="ts">
	import { untrack } from 'svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { CalendarRange, ChevronLeft, ChevronRight } from '@lucide/svelte';
	import { cn } from '#lib/utils.js';
	import {
		type DateFormatOption,
		formatDateCustom,
		getCalendarDays,
		getMonthYearLabel,
		isDateInRange,
		isSameDay
	} from '#lib/components/form-templates/date-formatting.js';

	const DAY_NAMES = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'] as const;

	let {
		id = 'date-range-picker',
		start = $bindable<Date | null>(null),
		end = $bindable<Date | null>(null),
		format = 'DD MMM YYYY',
		placeholder = 'Pilih rentang tanggal...',
		align = 'left',
		disabled = false,
		class: className = ''
	}: {
		id?: string;
		start?: Date | null;
		end?: Date | null;
		format?: DateFormatOption;
		placeholder?: string;
		align?: 'left' | 'right';
		disabled?: boolean;
		class?: string;
	} = $props();

	const initStart = untrack(() => start);
	let isOpen = $state(false);
	let viewYear = $state(initStart?.getFullYear() ?? new Date().getFullYear());
	let viewMonth = $state(initStart?.getMonth() ?? new Date().getMonth());
	let containerRef = $state<HTMLDivElement | null>(null);

	$effect(() => {
		if (start && !Number.isNaN(start.getTime())) {
			viewYear = start.getFullYear();
			viewMonth = start.getMonth();
		}
	});

	const days = $derived(getCalendarDays(viewYear, viewMonth));
	const formattedRange = $derived.by(() => {
		if (!start) return '';
		const startStr = formatDateCustom(start, format);
		if (!end) return `${startStr} — Pilih tanggal akhir`;
		return `${startStr}  s/d  ${formatDateCustom(end, format)}`;
	});

	function shiftMonth(delta: number) {
		const next = new Date(viewYear, viewMonth + delta, 1);
		viewYear = next.getFullYear();
		viewMonth = next.getMonth();
	}

	function pickDate(day: Date) {
		const picked = new Date(day.getFullYear(), day.getMonth(), day.getDate());
		if (!start || (start && end)) {
			start = picked;
			end = null;
		} else if (picked.getTime() < start.getTime()) {
			end = start;
			start = picked;
		} else {
			end = picked;
		}
	}

	function applyPreset(preset: 'today' | 'last7' | 'last30' | 'thisMonth') {
		const now = new Date();
		const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

		if (preset === 'today') {
			start = today;
			end = today;
		} else if (preset === 'last7') {
			start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6);
			end = today;
		} else if (preset === 'last30') {
			start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 29);
			end = today;
		} else {
			start = new Date(today.getFullYear(), today.getMonth(), 1);
			end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
		}

		viewYear = start.getFullYear();
		viewMonth = start.getMonth();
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
			<CalendarRange class="size-4 shrink-0 text-muted-foreground" />
			<span class="truncate {formattedRange ? 'text-foreground' : 'text-muted-foreground'}">
				{formattedRange || placeholder}
			</span>
		</span>
	</button>

	{#if isOpen && !disabled}
		<div
			class="absolute top-[calc(100%+4px)] {align === 'right'
				? 'left-0 md:right-0 md:left-auto'
				: 'left-0'} z-50 w-80 rounded-lg border bg-popover p-3 text-popover-foreground shadow-xl"
		>
			<div class="mb-2.5 flex flex-wrap gap-1 border-b pb-2">
				<Button type="button" variant="secondary" size="xs" onclick={() => applyPreset('today')}>
					Hari Ini
				</Button>
				<Button type="button" variant="secondary" size="xs" onclick={() => applyPreset('last7')}>
					7 Hari Terakhir
				</Button>
				<Button type="button" variant="secondary" size="xs" onclick={() => applyPreset('last30')}>
					30 Hari Terakhir
				</Button>
				<Button type="button" variant="secondary" size="xs" onclick={() => applyPreset('thisMonth')}>
					Bulan Ini
				</Button>
			</div>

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
					{@const isStart = isSameDay(item.date, start)}
					{@const isEnd = isSameDay(item.date, end)}
					{@const inRange = isDateInRange(item.date, start, end)}
					<button
						type="button"
						onclick={() => pickDate(item.date)}
						class="flex h-8 w-full items-center justify-center rounded-md text-xs transition-colors {isStart ||
						isEnd
							? 'bg-primary font-semibold text-primary-foreground'
							: inRange
								? 'bg-primary/15 font-medium text-primary'
								: item.currentMonth
									? 'text-foreground hover:bg-accent'
									: 'text-muted-foreground/45 hover:bg-muted/50'}"
					>
						{item.date.getDate()}
					</button>
				{/each}
			</div>

			<div class="mt-2.5 flex items-center justify-between border-t pt-2">
				<Button
					type="button"
					variant="ghost"
					size="xs"
					onclick={() => {
						start = null;
						end = null;
					}}
				>
					Reset Rentang
				</Button>
				<Button type="button" size="xs" onclick={() => (isOpen = false)}>Terapkan</Button>
			</div>
		</div>
	{/if}
</div>
