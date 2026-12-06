<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import {
		DatePicker,
		DateMaskInput,
		DateRangePicker,
		DateTimePicker,
		DATE_FORMAT_OPTIONS,
		countDaysInclusive,
		type DateFormatOption,
		type DateMaskFormat
	} from '#lib/components/form-inputs/index.js';

	let {
		singleDate = $bindable<Date | null>(new Date(2026, 10, 15)),
		singleFormat = $bindable<DateFormatOption>('DD/MM/YYYY'),
		maskedDate = $bindable<Date | null>(new Date(2026, 10, 15)),
		maskedFormat = $bindable<DateMaskFormat>('DD/MM/YYYY'),
		rangeStart = $bindable<Date | null>(new Date(2026, 10, 10)),
		rangeEnd = $bindable<Date | null>(new Date(2026, 10, 18)),
		rangeFormat = $bindable<DateFormatOption>('DD MMM YYYY'),
		dateTimeDate = $bindable<Date | null>(new Date(2026, 10, 15)),
		dateTimeHours = $bindable<number>(14),
		dateTimeMinutes = $bindable<number>(30),
		dateTimeFormat = $bindable<DateFormatOption>('DD/MM/YYYY')
	}: {
		singleDate?: Date | null;
		singleFormat?: DateFormatOption;
		maskedDate?: Date | null;
		maskedFormat?: DateMaskFormat;
		rangeStart?: Date | null;
		rangeEnd?: Date | null;
		rangeFormat?: DateFormatOption;
		dateTimeDate?: Date | null;
		dateTimeHours?: number;
		dateTimeMinutes?: number;
		dateTimeFormat?: DateFormatOption;
	} = $props();

	let maskedError = $state('');
	const rangeTotalDays = $derived(countDaysInclusive(rangeStart, rangeEnd));
</script>

<Card.Root class="overflow-visible">
	<Card.Header>
		<div class="flex flex-wrap items-center justify-between gap-2">
			<div>
				<Card.Title class="text-base">5, 6, 7. Input Tanggal, Rentang Tanggal & Tanggal-Waktu</Card.Title>
				<Card.Description>
					Mendukung pengatur format tampilan secara langsung, preset rentang cepat, serta pemilihan
					jam dan menit.
				</Card.Description>
			</div>
			<Badge variant="outline" class="text-[11px]">Format Kustomisasi Aktif</Badge>
		</div>
	</Card.Header>

	<Card.Content class="grid gap-6 md:grid-cols-2">
		<!-- 5A. INPUT TANGGAL TUNGGAL (DENGAN ATUR FORMAT) -->
		<div class="space-y-2.5">
			<div class="flex items-center justify-between gap-2">
				<Label for="input-tanggal-tunggal">5A. Input Tanggal (Klik Kalender)</Label>
				<select
					name="single-date-format"
					aria-label="Pilih format tanggal tunggal"
					bind:value={singleFormat}
					class="h-6 rounded border border-input bg-background px-1.5 text-[11px] text-foreground outline-none focus:border-ring"
				>
					{#each DATE_FORMAT_OPTIONS as opt (opt.value)}
						<option value={opt.value}>{opt.label}</option>
					{/each}
				</select>
			</div>

			<DatePicker
				id="input-tanggal-tunggal"
				bind:value={singleDate}
				format={singleFormat}
				align="left"
			/>

			<p class="text-[11px] text-muted-foreground">
				Format aktif: <code class="rounded bg-muted px-1 py-0.5">{singleFormat}</code>
			</p>
		</div>

		<!-- 5B. INPUT TANGGAL VERSI INPUT MASK + TOMBOL POPUP KALENDER -->
		<div class="space-y-2.5">
			<div class="flex items-center justify-between gap-2">
				<Label for="input-tanggal-mask">5B. Input Tanggal (Input Mask + Kalender)</Label>
				<select
					name="masked-date-format"
					aria-label="Pilih format input mask tanggal"
					bind:value={maskedFormat}
					class="h-6 rounded border border-input bg-background px-1.5 text-[11px] text-foreground outline-none focus:border-ring"
				>
					<option value="DD/MM/YYYY">DD/MM/YYYY</option>
					<option value="YYYY-MM-DD">YYYY-MM-DD</option>
				</select>
			</div>

			<DateMaskInput
				id="input-tanggal-mask"
				name="input-tanggal-mask"
				bind:value={maskedDate}
				format={maskedFormat}
				bind:error={maskedError}
				showErrorMessage={false}
				align="right"
			/>

			{#if maskedError}
				<p role="alert" class="text-[11px] font-medium text-destructive">{maskedError}</p>
			{:else}
				<p class="text-[11px] text-muted-foreground">
					Ketik angka langsung (<code class="rounded bg-muted px-1 py-0.5">{maskedFormat}</code>)
					atau klik tombol kalender di kanan.
				</p>
			{/if}
		</div>

		<!-- 6. INPUT TANGGAL DARI - SAMPAI (DENGAN ATUR FORMAT) -->
		<div class="space-y-2.5">
			<div class="flex items-center justify-between gap-2">
				<Label for="input-tanggal-range">6. Input Tanggal Dari – Sampai</Label>
				<select
					name="range-date-format"
					aria-label="Pilih format rentang tanggal"
					bind:value={rangeFormat}
					class="h-6 rounded border border-input bg-background px-1.5 text-[11px] text-foreground outline-none focus:border-ring"
				>
					{#each DATE_FORMAT_OPTIONS as opt (opt.value)}
						<option value={opt.value}>{opt.label}</option>
					{/each}
				</select>
			</div>

			<DateRangePicker
				id="input-tanggal-range"
				bind:start={rangeStart}
				bind:end={rangeEnd}
				format={rangeFormat}
				align="left"
			/>

			<p class="text-[11px] text-muted-foreground">
				{#if rangeStart && rangeEnd}
					Durasi terpilih: <strong class="text-foreground">{rangeTotalDays} hari</strong>
				{:else}
					Klik tanggal awal lalu tanggal akhir pada kalender.
				{/if}
			</p>
		</div>

		<!-- 7. INPUT TANGGAL & WAKTU -->
		<div class="space-y-2.5">
			<div class="flex items-center justify-between gap-2">
				<Label for="input-tanggal-waktu">7. Input Tanggal & Waktu</Label>
				<select
					name="datetime-format"
					aria-label="Pilih format tanggal waktu"
					bind:value={dateTimeFormat}
					class="h-6 rounded border border-input bg-background px-1.5 text-[11px] text-foreground outline-none focus:border-ring"
				>
					{#each DATE_FORMAT_OPTIONS as opt (opt.value)}
						<option value={opt.value}>{opt.label}</option>
					{/each}
				</select>
			</div>

			<DateTimePicker
				id="input-tanggal-waktu"
				bind:date={dateTimeDate}
				bind:hours={dateTimeHours}
				bind:minutes={dateTimeMinutes}
				format={dateTimeFormat}
				align="right"
			/>

			<p class="text-[11px] text-muted-foreground">
				Jam terpilih: <strong class="text-foreground">
					{String(dateTimeHours).padStart(2, '0')}:{String(dateTimeMinutes).padStart(2, '0')} WIB
				</strong>
			</p>
		</div>
	</Card.Content>
</Card.Root>
