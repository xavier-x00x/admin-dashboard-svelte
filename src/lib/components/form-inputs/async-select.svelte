<script lang="ts" generics="T extends Record<string, any>">
	import { onDestroy, untrack } from 'svelte';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Search, ChevronsUpDown, Check, LoaderCircle, Building2, X } from '@lucide/svelte';
	import { cn } from '#lib/utils.js';

	let {
		id = 'async-select',
		endpoint,
		selected = $bindable<T | null>(null),
		onSelect,
		getKey = (item: T) => String(item.id ?? ''),
		getLabel,
		getCode,
		getBadge,
		getSubtitle,
		placeholder = 'Pilih & cari data (API lazy load)...',
		searchPlaceholder = 'Ketik kata kunci pencarian...',
		entityLabel = 'data',
		limit = 8,
		disabled = false,
		class: className = ''
	}: {
		id?: string;
		endpoint: string;
		selected?: T | null;
		onSelect?: (item: T | null) => void;
		getKey?: (item: T) => string;
		getLabel: (item: T) => string;
		getCode?: (item: T) => string;
		getBadge?: (item: T) => string;
		getSubtitle?: (item: T) => string;
		placeholder?: string;
		searchPlaceholder?: string;
		entityLabel?: string;
		limit?: number;
		disabled?: boolean;
		class?: string;
	} = $props();

	let isOpen = $state(false);
	let searchQuery = $state('');
	let items = $state<T[]>([]);
	let page = $state(1);
	let total = $state(0);
	let hasMore = $state(false);
	let isLoading = $state(false);
	let isLoadingMore = $state(false);
	let hasLoadedOnce = $state(false);
	let highlightedIndex = $state(0);
	let alignRight = $state(false);
	let containerRef = $state<HTMLDivElement | null>(null);
	let searchInputRef = $state<HTMLInputElement | null>(null);
	let listRef = $state<HTMLDivElement | null>(null);

	let debounceTimer: ReturnType<typeof setTimeout> | null = null;
	let activeRequestId = 0;
	let lastEndpoint = untrack(() => endpoint);

	$effect(() => {
		if (endpoint !== lastEndpoint) {
			lastEndpoint = endpoint;
			hasLoadedOnce = false;
			items = [];
			total = 0;
			hasMore = false;
			if (isOpen) {
				fetchItems(1, searchQuery, false);
			}
		}
	});

	function scrollToHighlighted() {
		const el = listRef?.querySelector<HTMLElement>(`[data-option-index="${highlightedIndex}"]`);
		el?.scrollIntoView({ block: 'nearest' });
	}

	async function fetchItems(targetPage: number, query: string, append: boolean) {
		const reqId = ++activeRequestId;
		if (append) {
			isLoadingMore = true;
		} else {
			isLoading = true;
		}

		try {
			const url = new URL(endpoint, window.location.origin);
			url.searchParams.set('page', String(targetPage));
			url.searchParams.set('limit', String(limit));
			url.searchParams.set('q', query);

			const res = await fetch(`${url.pathname}${url.search}`);
			if (!res.ok) throw new Error(`Gagal memuat data ${entityLabel}`);
			const data = (await res.json()) as {
				items: T[];
				page: number;
				total: number;
				hasMore: boolean;
			};

			if (reqId !== activeRequestId) return;

			items = append ? [...items, ...data.items] : data.items;
			page = data.page;
			total = data.total;
			hasMore = data.hasMore;
			hasLoadedOnce = true;

			if (!append) {
				const currentSelected = selected;
				const selectedIdx = currentSelected
					? items.findIndex((item) => getKey(item) === getKey(currentSelected))
					: -1;
				highlightedIndex = selectedIdx >= 0 ? selectedIdx : 0;
			}
		} catch {
			if (reqId !== activeRequestId) return;
			if (!append) {
				items = [];
				highlightedIndex = 0;
			}
		} finally {
			if (reqId === activeRequestId) {
				isLoading = false;
				isLoadingMore = false;
			}
		}
	}

	function toggleDropdown() {
		if (disabled) return;
		isOpen = !isOpen;
		if (isOpen) {
			if (containerRef && typeof window !== 'undefined') {
				const rect = containerRef.getBoundingClientRect();
				alignRight = rect.left + 480 > window.innerWidth && rect.right > window.innerWidth / 2;
			}
			if (!hasLoadedOnce) {
				fetchItems(1, searchQuery, false);
			} else {
				const currentSelected = selected;
				const selectedIdx = currentSelected
					? items.findIndex((item) => getKey(item) === getKey(currentSelected))
					: -1;
				highlightedIndex = selectedIdx >= 0 ? selectedIdx : 0;
			}
			setTimeout(() => {
				searchInputRef?.focus();
				scrollToHighlighted();
			}, 20);
		}
	}

	function handleSearchInput(event: Event) {
		const target = event.currentTarget as HTMLInputElement;
		searchQuery = target.value;

		if (debounceTimer) clearTimeout(debounceTimer);
		debounceTimer = setTimeout(() => {
			fetchItems(1, searchQuery, false);
		}, 300);
	}

	function handleListScroll(event: Event) {
		const el = event.currentTarget as HTMLDivElement;
		const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 24;
		if (nearBottom && hasMore && !isLoading && !isLoadingMore) {
			fetchItems(page + 1, searchQuery, true);
		}
	}

	function handleSelectItem(item: T) {
		selected = item;
		onSelect?.(item);
		isOpen = false;
	}

	function handleClear(event: MouseEvent) {
		event.stopPropagation();
		selected = null;
		onSelect?.(null);
	}

	function handleWindowClick(event: MouseEvent) {
		if (isOpen && containerRef && !containerRef.contains(event.target as Node)) {
			isOpen = false;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!isOpen) return;

		if (event.key === 'ArrowDown') {
			event.preventDefault();
			if (items.length === 0) return;
			highlightedIndex = Math.min(items.length - 1, highlightedIndex + 1);
			scrollToHighlighted();
			if (highlightedIndex >= items.length - 2 && hasMore && !isLoading && !isLoadingMore) {
				fetchItems(page + 1, searchQuery, true);
			}
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			if (items.length === 0) return;
			highlightedIndex = Math.max(0, highlightedIndex - 1);
			scrollToHighlighted();
		} else if (event.key === 'Enter') {
			event.preventDefault();
			event.stopPropagation();
			const targetItem = items[highlightedIndex];
			if (targetItem) {
				handleSelectItem(targetItem);
			}
		} else if (event.key === 'Escape') {
			event.preventDefault();
			isOpen = false;
		}
	}

	onDestroy(() => {
		if (debounceTimer) clearTimeout(debounceTimer);
	});
</script>

<svelte:window onclick={handleWindowClick} onkeydowncapture={handleKeydown} />

<div bind:this={containerRef} class="relative w-full">
	<div class="flex items-center gap-1.5">
		<button
			{id}
			type="button"
			{disabled}
			onclick={toggleDropdown}
			aria-expanded={isOpen}
			aria-haspopup="listbox"
			class={cn(
				'flex h-9 min-w-0 flex-1 items-center justify-between gap-2 rounded-md border border-input bg-input/20 px-3 text-left text-sm transition-colors outline-none hover:bg-input/30 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30',
				className
			)}
		>
			<span class="flex min-w-0 items-center gap-2">
				<Building2 class="size-4 shrink-0 text-muted-foreground" />
				{#if selected}
					<span class="truncate font-medium text-foreground">{getLabel(selected)}</span>
					{#if getCode}
						<span class="hidden shrink-0 font-mono text-xs text-muted-foreground sm:inline">
							({getCode(selected)})
						</span>
					{/if}
				{:else}
					<span class="truncate text-muted-foreground">{placeholder}</span>
				{/if}
			</span>
			<ChevronsUpDown class="size-4 shrink-0 text-muted-foreground" />
		</button>

		{#if selected && !disabled}
			<button
				type="button"
				onclick={handleClear}
				title="Reset pilihan {entityLabel}"
				aria-label="Reset pilihan {entityLabel}"
				class="flex h-9 shrink-0 items-center justify-center rounded-md border border-input px-2.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
			>
				<X class="size-4" />
			</button>
		{/if}
	</div>

	{#if isOpen && !disabled}
		<div
			class="absolute top-[calc(100%+6px)] {alignRight
				? 'right-0'
				: 'left-0'} z-50 min-w-[max(100%,22rem)] w-max max-w-[min(38rem,calc(100vw-2rem))] overflow-hidden rounded-lg border bg-popover text-popover-foreground shadow-lg"
		>
			<div class="border-b p-2">
				<div class="relative">
					<Search
						class="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
					/>
					<Input
						bind:ref={searchInputRef}
						name={`${id}-search`}
						type="text"
						value={searchQuery}
						oninput={handleSearchInput}
						placeholder={searchPlaceholder}
						class="h-8 pl-8 text-xs"
					/>
				</div>
				<div
					class="mt-1.5 flex items-center justify-between gap-4 px-1 text-[11px] whitespace-nowrap text-muted-foreground"
				>
					<span>Menampilkan {items.length} dari {total} {entityLabel}</span>
					<span>Scroll ke bawah untuk muat lagi</span>
				</div>
			</div>

			<div
				bind:this={listRef}
				role="listbox"
				aria-label="Daftar {entityLabel}"
				onscroll={handleListScroll}
				class="max-h-60 overflow-y-auto p-1"
			>
				{#if isLoading}
					<div class="flex items-center justify-center gap-2 py-8 text-xs text-muted-foreground">
						<LoaderCircle class="size-4 animate-spin" />
						<span>Memuat data {entityLabel} dari API...</span>
					</div>
				{:else if items.length === 0}
					<div class="py-8 text-center text-xs text-muted-foreground">
						Tidak ada {entityLabel} yang cocok dengan "{searchQuery}".
					</div>
				{:else}
					{@const selectedKey = selected ? getKey(selected) : null}
					{#each items as item, idx (getKey(item))}
						{@const itemKey = getKey(item)}
						{@const isSelected = selectedKey !== null && selectedKey === itemKey}
						<button
							type="button"
							role="option"
							data-option-index={idx}
							aria-selected={isSelected}
							onmousemove={() => (highlightedIndex = idx)}
							onclick={() => handleSelectItem(item)}
							class="flex w-full items-start justify-between gap-4 rounded-md px-2.5 py-2 text-left transition-colors {highlightedIndex ===
							idx
								? 'bg-accent text-accent-foreground ring-1 ring-primary/40'
								: isSelected
									? 'bg-accent/50'
									: 'hover:bg-accent/60'}"
						>
							<div class="min-w-0 flex-1 space-y-0.5">
								<div class="flex items-center gap-2">
									<span class="truncate text-xs font-semibold">{getLabel(item)}</span>
									{#if getBadge}
										<Badge variant="outline" class="shrink-0 px-1.5 py-0 text-[10px]">
											{getBadge(item)}
										</Badge>
									{/if}
								</div>
								{#if getSubtitle}
									<div class="truncate text-[11px] text-muted-foreground">
										{getSubtitle(item)}
									</div>
								{/if}
							</div>
							<div class="flex shrink-0 items-center gap-1.5 pt-0.5">
								<span
									class="rounded border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground transition-opacity {highlightedIndex ===
									idx
										? 'opacity-100'
										: 'pointer-events-none opacity-0'}"
								>
									Enter ↵
								</span>
								{#if isSelected}
									<Check class="size-4 text-primary" />
								{/if}
							</div>
						</button>
					{/each}

					{#if isLoadingMore}
						<div class="flex items-center justify-center gap-2 py-2.5 text-xs text-muted-foreground">
							<LoaderCircle class="size-3.5 animate-spin" />
							<span>Memuat halaman berikutnya...</span>
						</div>
					{:else if hasMore}
						<div class="p-1 text-center">
							<button
								type="button"
								onclick={() => fetchItems(page + 1, searchQuery, true)}
								class="w-full rounded py-1.5 text-[11px] font-medium text-primary hover:bg-muted"
							>
								Muat lebih banyak ({total - items.length} tersisa)
							</button>
						</div>
					{:else}
						<div class="py-2 text-center text-[11px] text-muted-foreground">
							Semua data ({total}) telah ditampilkan.
						</div>
					{/if}
				{/if}
			</div>
		</div>
	{/if}
</div>
