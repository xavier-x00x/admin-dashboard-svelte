<script lang="ts" generics="T extends Record<string, any>">
	import { onDestroy, untrack } from 'svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Search, PackageSearch, X, LoaderCircle, Check } from '@lucide/svelte';

	let {
		id = 'async-modal-lookup',
		endpoint,
		selected = $bindable<T | null>(null),
		onSelect,
		categories = [],
		categoryParam = 'kategori',
		modalTitle = 'Pencarian Data (Lazy Load API)',
		modalDescription = 'Pilih item dari daftar di bawah ini.',
		placeholder = 'Klik untuk membuka modal pencarian...',
		searchPlaceholder = 'Ketik kata kunci pencarian...',
		buttonLabel = 'Cari Data',
		entityLabel = 'data',
		limit = 8,
		disabled = false,
		getKey = (item: T) => String(item.id ?? ''),
		getDisplayValue,
		getCode,
		getTitle,
		getDescription,
		getBadge,
		getMeta,
		getRightPrimary,
		getRightSecondary
	}: {
		id?: string;
		endpoint: string;
		selected?: T | null;
		onSelect?: (item: T | null) => void;
		categories?: readonly string[];
		categoryParam?: string;
		modalTitle?: string;
		modalDescription?: string;
		placeholder?: string;
		searchPlaceholder?: string;
		buttonLabel?: string;
		entityLabel?: string;
		limit?: number;
		disabled?: boolean;
		getKey?: (item: T) => string;
		getDisplayValue?: (item: T) => string;
		getCode?: (item: T) => string;
		getTitle: (item: T) => string;
		getDescription?: (item: T) => string;
		getBadge?: (item: T) => string;
		getMeta?: (item: T) => string;
		getRightPrimary?: (item: T) => string;
		getRightSecondary?: (item: T) => string;
	} = $props();

	const initCategories = untrack(() => categories);

	let isOpen = $state(false);
	let searchQuery = $state('');
	let selectedKategori = $state<string>(initCategories[0] ?? '');
	let items = $state<T[]>([]);
	let page = $state(1);
	let total = $state(0);
	let hasMore = $state(false);
	let isLoading = $state(false);
	let isLoadingMore = $state(false);
	let highlightedIndex = $state(0);
	let searchInputRef = $state<HTMLInputElement | null>(null);
	let listRef = $state<HTMLDivElement | null>(null);

	let debounceTimer: ReturnType<typeof setTimeout> | null = null;
	let activeRequestId = 0;

	const displayText = $derived.by(() => {
		if (!selected) return '';
		if (getDisplayValue) return getDisplayValue(selected);
		const code = getCode?.(selected);
		return code ? `${code} — ${getTitle(selected)}` : getTitle(selected);
	});

	function scrollToHighlighted() {
		const el = listRef?.querySelector<HTMLElement>(`[data-lookup-index="${highlightedIndex}"]`);
		el?.scrollIntoView({ block: 'nearest' });
	}

	async function fetchItems(
		targetPage: number,
		query: string,
		kategori: string,
		append: boolean
	) {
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
			if (categories.length > 0 && kategori) {
				url.searchParams.set(categoryParam, kategori);
			}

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

	function openModal() {
		if (disabled) return;
		isOpen = true;
		fetchItems(1, searchQuery, selectedKategori, false);
		setTimeout(() => {
			searchInputRef?.focus();
		}, 30);
	}

	function closeModal() {
		isOpen = false;
	}

	function handleSearchInput(event: Event) {
		const target = event.currentTarget as HTMLInputElement;
		searchQuery = target.value;

		if (debounceTimer) clearTimeout(debounceTimer);
		debounceTimer = setTimeout(() => {
			fetchItems(1, searchQuery, selectedKategori, false);
		}, 300);
	}

	function handleSelectKategori(kategori: string) {
		selectedKategori = kategori;
		fetchItems(1, searchQuery, selectedKategori, false);
	}

	function handleListScroll(event: Event) {
		const el = event.currentTarget as HTMLDivElement;
		const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 24;
		if (nearBottom && hasMore && !isLoading && !isLoadingMore) {
			fetchItems(page + 1, searchQuery, selectedKategori, true);
		}
	}

	function handlePickItem(item: T) {
		selected = item;
		onSelect?.(item);
		closeModal();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!isOpen) return;

		if (event.key === 'ArrowDown') {
			event.preventDefault();
			if (items.length === 0) return;
			highlightedIndex = Math.min(items.length - 1, highlightedIndex + 1);
			scrollToHighlighted();
			if (highlightedIndex >= items.length - 2 && hasMore && !isLoading && !isLoadingMore) {
				fetchItems(page + 1, searchQuery, selectedKategori, true);
			}
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			if (items.length === 0) return;
			highlightedIndex = Math.max(0, highlightedIndex - 1);
			scrollToHighlighted();
		} else if (event.key === 'Enter') {
			const targetEl = event.target as HTMLElement | null;
			if (targetEl?.closest('[data-modal-control]')) return;
			event.preventDefault();
			event.stopPropagation();
			const targetItem = items[highlightedIndex];
			if (targetItem) {
				handlePickItem(targetItem);
			}
		} else if (event.key === 'Escape') {
			event.preventDefault();
			closeModal();
		}
	}

	onDestroy(() => {
		if (debounceTimer) clearTimeout(debounceTimer);
	});
</script>

<svelte:window onkeydowncapture={handleKeydown} />

<div class="flex items-center gap-2">
	<div class="relative flex-1">
		<PackageSearch
			class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
		/>
		<Input
			{id}
			name={id}
			type="text"
			readonly
			{disabled}
			value={displayText}
			{placeholder}
			onclick={openModal}
			class="h-9 cursor-pointer pl-8 text-sm"
		/>
	</div>

	<Button type="button" variant="secondary" size="lg" {disabled} class="h-9 text-xs" onclick={openModal}>
		<Search class="size-3.5" />
		{buttonLabel}
	</Button>

	{#if selected && !disabled}
		<Button
			type="button"
			variant="outline"
			size="icon-lg"
			class="h-9 w-9"
			onclick={() => {
				selected = null;
				onSelect?.(null);
			}}
			title="Hapus pilihan {entityLabel}"
			aria-label="Hapus pilihan {entityLabel}"
		>
			<X class="size-4" />
		</Button>
	{/if}
</div>

{#if isOpen && !disabled}
	<div class="fixed inset-0 z-50 flex items-center justify-center p-4">
		<button
			type="button"
			aria-label="Tutup modal pencarian {entityLabel}"
			onclick={closeModal}
			class="fixed inset-0 bg-black/50 backdrop-blur-xs"
		></button>

		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby={`${id}-modal-title`}
			class="relative z-10 flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border bg-background text-foreground shadow-2xl"
		>
			<div class="flex items-center justify-between border-b px-5 py-4">
				<div>
					<h2 id={`${id}-modal-title`} class="text-base font-semibold">{modalTitle}</h2>
					<p class="text-xs text-muted-foreground">{modalDescription}</p>
				</div>
				<Button
					type="button"
					variant="ghost"
					size="icon"
					data-modal-control="close"
					onclick={closeModal}
					aria-label="Tutup modal"
				>
					<X class="size-4" />
				</Button>
			</div>

			<div class="space-y-3 border-b bg-muted/20 px-5 py-3.5">
				<div class="relative">
					<Search
						class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
					/>
					<Input
						bind:ref={searchInputRef}
						name={`${id}-search`}
						type="text"
						value={searchQuery}
						oninput={handleSearchInput}
						placeholder={searchPlaceholder}
						class="h-9 pl-9 text-sm"
					/>
				</div>

				<div class="flex flex-wrap items-center justify-between gap-2">
					{#if categories.length > 0}
						<div class="flex flex-wrap items-center gap-1.5">
							{#each categories as kat (kat)}
								<button
									type="button"
									data-modal-control="category"
									onclick={() => handleSelectKategori(kat)}
									class="rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors {selectedKategori ===
									kat
										? 'border-primary bg-primary text-primary-foreground'
										: 'bg-background text-muted-foreground hover:bg-muted hover:text-foreground'}"
								>
									{kat}
								</button>
							{/each}
						</div>
					{/if}
					<span class="text-[11px] text-muted-foreground">
						Menampilkan <strong>{items.length}</strong> dari <strong>{total}</strong> {entityLabel}
					</span>
				</div>
			</div>

			<div bind:this={listRef} onscroll={handleListScroll} class="flex-1 overflow-y-auto p-3">
				{#if isLoading}
					<div class="flex flex-col items-center justify-center gap-2 py-14 text-xs text-muted-foreground">
						<LoaderCircle class="size-5 animate-spin text-primary" />
						<span>Mengambil data {entityLabel} dari API...</span>
					</div>
				{:else if items.length === 0}
					<div class="py-14 text-center text-xs text-muted-foreground">
						Tidak ditemukan {entityLabel} untuk kata kunci "{searchQuery}"{selectedKategori
							? ` pada kategori ${selectedKategori}`
							: ''}.
					</div>
				{:else}
					{@const selectedKey = selected ? getKey(selected) : null}
					<div class="space-y-1.5">
						{#each items as item, idx (getKey(item))}
							{@const itemKey = getKey(item)}
							{@const isSelected = selectedKey !== null && selectedKey === itemKey}
							<button
								type="button"
								data-lookup-index={idx}
								onmousemove={() => (highlightedIndex = idx)}
								onclick={() => handlePickItem(item)}
								class="flex w-full flex-col justify-between gap-2 rounded-lg border p-3 text-left transition-colors sm:flex-row sm:items-center {highlightedIndex ===
								idx
									? 'border-primary bg-accent/70 ring-1 ring-primary/40'
									: isSelected
										? 'border-primary/60 bg-accent/40'
										: 'bg-card hover:border-primary/40 hover:bg-accent/50'}"
							>
								<div class="min-w-0 space-y-1">
									<div class="flex flex-wrap items-center gap-2">
										{#if getCode}
											<span class="font-mono text-[11px] font-semibold text-primary">
												{getCode(item)}
											</span>
										{/if}
										<span class="truncate text-sm font-semibold text-foreground">
											{getTitle(item)}
										</span>
										{#if isSelected}
											<Check class="size-4 text-primary" />
										{/if}
									</div>
									{#if getDescription}
										<p class="truncate text-xs text-muted-foreground">{getDescription(item)}</p>
									{/if}
									{#if getBadge || getMeta}
										<div
											class="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] text-muted-foreground"
										>
											{#if getBadge}
												<Badge variant="secondary" class="text-[10px]">{getBadge(item)}</Badge>
											{/if}
											{#if getMeta}
												<span>{getMeta(item)}</span>
											{/if}
										</div>
									{/if}
								</div>

								<div class="flex shrink-0 flex-col items-start gap-1 sm:items-end">
									{#if getRightPrimary || getRightSecondary}
										<div class="text-left sm:text-right">
											{#if getRightPrimary}
												<p class="text-sm font-bold text-foreground">{getRightPrimary(item)}</p>
											{/if}
											{#if getRightSecondary}
												<p class="text-[11px] text-muted-foreground">{getRightSecondary(item)}</p>
											{/if}
										</div>
									{/if}
									{#if highlightedIndex === idx}
										<span
											class="rounded border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
										>
											Enter ↵
										</span>
									{/if}
								</div>
							</button>
						{/each}
					</div>

					{#if isLoadingMore}
						<div class="flex items-center justify-center gap-2 py-4 text-xs text-muted-foreground">
							<LoaderCircle class="size-4 animate-spin text-primary" />
							<span>Memuat data berikutnya...</span>
						</div>
					{:else if hasMore}
						<div class="pt-3 text-center">
							<Button
								type="button"
								variant="outline"
								size="sm"
								onclick={() => fetchItems(page + 1, searchQuery, selectedKategori, true)}
							>
								Muat lebih banyak ({total - items.length} tersisa)
							</Button>
						</div>
					{:else}
						<div class="py-3 text-center text-[11px] text-muted-foreground">
							Seluruh {total} {entityLabel} telah dimuat.
						</div>
					{/if}
				{/if}
			</div>
		</div>
	</div>
{/if}
