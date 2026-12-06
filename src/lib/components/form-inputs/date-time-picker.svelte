<script lang="ts">
	import { untrack } from 'svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Clock, ChevronLeft, ChevronRight } from '@lucide/svelte';
	import { cn } from '#lib/utils.js';
	import {
		type DateFormatOption,
		formatDateTimeCustom,
		getCalendarDays,
		getMonthYearLabel,
		isSameDay
	} from '#lib/components/form-templates/date-formatting.js';

	const DAY_NAMES = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'] as const;
	const HOURS = Array.from({ length: 24 }, (_, i) => i);
	const MINUTES = Array.from({ length: 60 }, (_, i) => i);

	let {
		id = 'date-time-picker',
		date = $bindable<Date | null>(null),
		hours = $bindable<number>(0),
		minutes = $bindable<number>(0),
		format = 'DD/MM/YYYY',
		placeholder = 'Pilih tanggal dan waktu...',
		align = 'right',
		disabled = false,
		class: className = ''
	}: {
		id?: string;
		date?: Date | null;
		hours?: number;
		minutes?: number;
		format?: DateFormatOption;
		placeholder?: string;
		align?: 'left' | 'right';
		disabled?: boolean;
		class?: string;
	} = $props();

	const initDate = untrack(() => date);
	let isOpen = $state(false);
	let viewYear = $state(initDate?.getFullYear() ?? new Date().getFullYear());
	let viewMonth = $state(initDate?.getMonth() ?? new Date().getMonth());
	let containerRef = $state<HTMLDivElement | null>(null);

	$effect(() => {
		if (date && !Number.isNaN(date.getTime())) {
			viewYear = date.getFullYear();
			viewMonth = date.getMonth();
		}
	});

	const days = $derived(getCalendarDays(viewYear, viewMonth));
	const formattedValue = $derived(formatDateTimeCustom(date, hours, minutes, format));

	function shiftMonth(delta: number) {
		const next = new Date(viewYear, viewMonth + delta, 1);
		viewYear = next.getFullYear();
		viewMonth = next.getMonth();
	}

	function pickDay(day: Date) {
		date = new Date(day.getFullYear(), day.getMonth(), day.getDate());
		viewYear = day.getFullYear();
		viewMonth = day.getMonth();
	}

	function setNow() {
		const now = new Date();
		date = new Date(now.getFullYear(), now.getMonth(), now.getDate());
		hours = now.getHours();
		minutes = now.getMinutes();
		viewYear = now.getFullYear();
		viewMonth = now.getMonth();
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
			<Clock class="size-4 shrink-0 text-muted-foreground" />
			<span class="truncate {formattedValue ? 'text-foreground' : 'text-muted-foreground'}">
				{formattedValue || placeholder}
			</span>
		</span>
	</button>

	{#if isOpen && !disabled}
		<div
			class="absolute top-[calc(100%+4px)] {align === 'right'
				? 'left-0 md:right-0 md:left-auto'
				: 'left-0'} z-50 w-80 rounded-lg border bg-popover p-3 text-popover-foreground shadow-xl sm:w-[22rem]"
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
					{@const selected = isSameDay(item.date, date)}
					<button
						type="button"
						onclick={() => pickDay(item.date)}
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

			<div class="mt-3 flex items-center justify-between gap-2 border-t pt-2.5">
				<div class="flex items-center gap-1.5">
					<span class="text-xs font-medium text-muted-foreground">Waktu:</span>
					<select
						name={`${id}-hours`}
						aria-label="Pilih jam"
						bind:value={hours}
						class="h-7 rounded-md border border-input bg-background px-2 font-mono text-xs outline-none focus:border-ring"
					>
						{#each HOURS as jam (jam)}
							<option value={jam}>{String(jam).padStart(2, '0')}</option>
						{/each}
					</select>
					<span class="font-bold">:</span>
					<select
						name={`${id}-minutes`}
						aria-label="Pilih menit"
						bind:value={minutes}
						class="h-7 rounded-md border border-input bg-background px-2 font-mono text-xs outline-none focus:border-ring"
					>
						{#each MINUTES as menit (menit)}
							<option value={menit}>{String(menit).padStart(2, '0')}</option>
						{/each}
					</select>
				</div>

				<Button type="button" variant="secondary" size="xs" onclick={setNow}>
					Waktu Sekarang
				</Button>
			</div>

			<div class="mt-2.5 flex justify-end border-t pt-2">
				<Button type="button" size="xs" onclick={() => (isOpen = false)}>Selesai</Button>
			</div>
		</div>
	{/if}
</div>
