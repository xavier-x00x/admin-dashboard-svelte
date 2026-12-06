<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import {
		Mail,
		KeyRound,
		ArrowLeft,
		LoaderCircle,
		AlertCircle,
		CheckCircle2,
		RotateCw
	} from '@lucide/svelte';

	let email = $state('');
	let isLoading = $state(false);
	let isSubmitted = $state(false);
	let errorMessage = $state('');

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = '';

		const trimmedEmail = email.trim();
		if (!trimmedEmail) {
			errorMessage = 'Alamat email terdaftar wajib diisi.';
			return;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(trimmedEmail)) {
			errorMessage = 'Format alamat email tidak valid.';
			return;
		}

		isLoading = true;
		await new Promise((resolve) => setTimeout(resolve, 900));
		isLoading = false;
		isSubmitted = true;
	}

	async function handleResend() {
		isLoading = true;
		await new Promise((resolve) => setTimeout(resolve, 700));
		isLoading = false;
	}

	function resetForm() {
		isSubmitted = false;
		errorMessage = '';
	}
</script>

<svelte:head>
	<title>Lupa Password - Enterprise Admin</title>
</svelte:head>

<div class="flex min-h-[calc(100svh-7rem)] items-center justify-center py-6">
	<div class="w-full max-w-md space-y-4">
		<Card.Root class="shadow-sm">
			<Card.Header class="space-y-1.5 text-center">
				<div
					class="mx-auto mb-1 flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary"
				>
					<KeyRound class="size-5" />
				</div>
				<Card.Title class="text-xl font-bold tracking-tight">Lupa Kata Sandi?</Card.Title>
				<Card.Description>
					{#if isSubmitted}
						Periksa kotak masuk email Anda untuk instruksi pemulihan akun.
					{:else}
						Masukkan email terdaftar dan kami akan mengirimkan tautan untuk mengatur ulang kata
						sandi Anda.
					{/if}
				</Card.Description>
			</Card.Header>

			<Card.Content class="space-y-4">
				{#if !isSubmitted}
					{#if errorMessage}
						<div
							role="alert"
							class="flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive"
						>
							<AlertCircle class="size-4 shrink-0" />
							<span>{errorMessage}</span>
						</div>
					{/if}

					<form onsubmit={handleSubmit} class="space-y-4" novalidate>
						<div class="space-y-1.5">
							<Label for="forgot-email">Email Terdaftar</Label>
							<div class="relative">
								<Mail
									class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
								/>
								<Input
									id="forgot-email"
									type="email"
									placeholder="nama@perusahaan.com"
									bind:value={email}
									disabled={isLoading}
									autocomplete="email"
									class="h-9 pl-8 text-sm"
								/>
							</div>
						</div>

						<Button type="submit" size="lg" class="h-9 w-full text-sm" disabled={isLoading}>
							{#if isLoading}
								<LoaderCircle class="size-4 animate-spin" />
								Mengirim Tautan...
							{:else}
								Kirim Tautan Pemulihan
							{/if}
						</Button>
					</form>
				{:else}
					<div class="space-y-4">
						<div
							role="status"
							class="flex flex-col items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-center"
						>
							<CheckCircle2 class="size-8 text-emerald-600 dark:text-emerald-400" />
							<div class="space-y-1">
								<p class="text-sm font-semibold text-foreground">Tautan Pemulihan Terkirim</p>
								<p class="text-xs text-muted-foreground">
									Instruksi pengaturan ulang kata sandi telah dikirim ke
									<span class="font-medium text-foreground">{email.trim()}</span>.
								</p>
							</div>
						</div>

						<div class="grid gap-2 sm:grid-cols-2">
							<Button
								type="button"
								variant="outline"
								size="lg"
								class="h-9 text-xs"
								onclick={handleResend}
								disabled={isLoading}
							>
								{#if isLoading}
									<LoaderCircle class="size-3.5 animate-spin" />
									Mengirim...
								{:else}
									<RotateCw class="size-3.5" />
									Kirim Ulang Email
								{/if}
							</Button>
							<Button href="/auth/signin" size="lg" class="h-9 text-xs">
								Kembali ke Halaman Masuk
							</Button>
						</div>

						<div class="text-center">
							<button
								type="button"
								onclick={resetForm}
								class="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
							>
								Salah mengetik email? Ubah alamat email
							</button>
						</div>
					</div>
				{/if}
			</Card.Content>

			<Card.Footer
				class="flex flex-wrap items-center justify-between gap-2 border-t py-4 text-xs text-muted-foreground"
			>
				<a
					href="/auth/signin"
					class="inline-flex items-center gap-1.5 font-medium text-foreground underline-offset-4 hover:underline"
				>
					<ArrowLeft class="size-3.5" />
					Kembali ke Sign In
				</a>
				<div>
					Belum punya akun?&nbsp;
					<a href="/auth/signup" class="font-medium text-primary underline-offset-4 hover:underline">
						Daftar
					</a>
				</div>
			</Card.Footer>
		</Card.Root>
	</div>
</div>
