<script lang="ts">
	import { goto } from '$app/navigation';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import AuthShowcase from '#lib/components/auth-showcase.svelte';
	import {
		User,
		Mail,
		Lock,
		Eye,
		EyeOff,
		LoaderCircle,
		AlertCircle,
		CheckCircle2
	} from '@lucide/svelte';

	let namaLengkap = $state('');
	let email = $state('');
	let password = $state('');
	let konfirmasiPassword = $state('');
	let showPassword = $state(false);
	let showConfirmPassword = $state(false);
	let setujuSyarat = $state(false);
	let isLoading = $state(false);
	let errorMessage = $state('');
	let successMessage = $state('');

	const kekuatanPassword = $derived.by(() => {
		if (!password) {
			return { skor: 0, label: '', warna: '' };
		}

		let skor = 0;
		if (password.length >= 8) skor += 1;
		if (/[A-Z]/.test(password)) skor += 1;
		if (/[0-9]/.test(password)) skor += 1;
		if (/[^A-Za-z0-9]/.test(password)) skor += 1;

		if (skor <= 1) {
			return { skor: 1, label: 'Lemah', warna: 'bg-rose-500 text-rose-500' };
		}
		if (skor === 2) {
			return { skor: 2, label: 'Cukup', warna: 'bg-amber-500 text-amber-500' };
		}
		if (skor === 3) {
			return { skor: 3, label: 'Kuat', warna: 'bg-sky-500 text-sky-500' };
		}
		return { skor: 4, label: 'Sangat Kuat', warna: 'bg-emerald-500 text-emerald-500' };
	});

	const passwordCocok = $derived(
		konfirmasiPassword.length > 0 && password === konfirmasiPassword
	);

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = '';
		successMessage = '';

		if (namaLengkap.trim().length < 2) {
			errorMessage = 'Nama lengkap minimal terdiri dari 2 karakter.';
			return;
		}

		const trimmedEmail = email.trim();
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(trimmedEmail)) {
			errorMessage = 'Masukkan alamat email bisnis yang valid.';
			return;
		}

		if (password.length < 8) {
			errorMessage = 'Kata sandi minimal harus 8 karakter.';
			return;
		}

		if (password !== konfirmasiPassword) {
			errorMessage = 'Konfirmasi kata sandi tidak cocok.';
			return;
		}

		if (!setujuSyarat) {
			errorMessage = 'Anda harus menyetujui Syarat & Ketentuan terlebih dahulu.';
			return;
		}

		isLoading = true;
		await new Promise((resolve) => setTimeout(resolve, 1000));
		isLoading = false;

		successMessage = `Akun untuk ${namaLengkap.trim()} berhasil dibuat! Mengarahkan ke halaman masuk...`;
		setTimeout(() => {
			goto('/auth/signin');
		}, 1200);
	}
</script>

<svelte:head>
	<title>Daftar (Sign Up) - Enterprise Admin</title>
</svelte:head>

<div class="flex min-h-[calc(100svh-7rem)] items-center justify-center py-6">
	<Card.Root class="grid w-full max-w-4xl gap-0 overflow-hidden py-0 shadow-sm lg:grid-cols-2">
		<div class="flex flex-col justify-between gap-4 py-6">
			<Card.Header class="space-y-1.5 text-center">
				<div
					class="mx-auto mb-1 flex size-10 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground"
				>
					EA
				</div>
				<Card.Title class="text-xl font-bold tracking-tight">Buat Akun Baru</Card.Title>
				<Card.Description>
					Daftarkan akun Enterprise Anda untuk mulai mengelola tim dan operasional.
				</Card.Description>
			</Card.Header>

			<Card.Content class="space-y-4">
				{#if errorMessage}
					<div
						role="alert"
						class="flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive"
					>
						<AlertCircle class="size-4 shrink-0" />
						<span>{errorMessage}</span>
					</div>
				{/if}

				{#if successMessage}
					<div
						role="status"
						class="flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-600 dark:text-emerald-400"
					>
						<CheckCircle2 class="size-4 shrink-0" />
						<span>{successMessage}</span>
					</div>
				{/if}

				<form onsubmit={handleSubmit} class="space-y-4" novalidate>
					<div class="space-y-1.5">
						<Label for="signup-name">Nama Lengkap</Label>
						<div class="relative">
							<User
								class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
							/>
							<Input
								id="signup-name"
								type="text"
								placeholder="Budi Santoso"
								bind:value={namaLengkap}
								disabled={isLoading}
								autocomplete="name"
								class="h-9 pl-8 text-sm"
							/>
						</div>
					</div>

					<div class="space-y-1.5">
						<Label for="signup-email">Email Bisnis</Label>
						<div class="relative">
							<Mail
								class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
							/>
							<Input
								id="signup-email"
								type="email"
								placeholder="budi@perusahaan.id"
								bind:value={email}
								disabled={isLoading}
								autocomplete="email"
								class="h-9 pl-8 text-sm"
							/>
						</div>
					</div>

					<div class="space-y-1.5">
						<Label for="signup-password">Kata Sandi</Label>
						<div class="relative">
							<Lock
								class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
							/>
							<Input
								id="signup-password"
								type={showPassword ? 'text' : 'password'}
								placeholder="Minimal 8 karakter"
								bind:value={password}
								disabled={isLoading}
								autocomplete="new-password"
								class="h-9 pr-9 pl-8 text-sm"
							/>
							<button
								type="button"
								onclick={() => (showPassword = !showPassword)}
								class="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
								aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
							>
								{#if showPassword}
									<EyeOff class="size-4" />
								{:else}
									<Eye class="size-4" />
								{/if}
							</button>
						</div>

						{#if password.length > 0}
							<div class="space-y-1 pt-1">
								<div class="grid grid-cols-4 gap-1.5">
									{#each [1, 2, 3, 4] as level (level)}
										<div
											class="h-1.5 rounded-full transition-colors {kekuatanPassword.skor >= level
												? kekuatanPassword.warna.split(' ')[0]
												: 'bg-muted'}"
										></div>
									{/each}
								</div>
								<div class="flex items-center justify-between text-[11px]">
									<span class="text-muted-foreground">
										Gunakan min. 8 karakter, huruf kapital, angka & simbol.
									</span>
									<span class="font-medium {kekuatanPassword.warna.split(' ')[1]}">
										{kekuatanPassword.label}
									</span>
								</div>
							</div>
						{/if}
					</div>

					<div class="space-y-1.5">
						<Label for="signup-confirm-password">Konfirmasi Kata Sandi</Label>
						<div class="relative">
							<Lock
								class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
							/>
							<Input
								id="signup-confirm-password"
								type={showConfirmPassword ? 'text' : 'password'}
								placeholder="Ulangi kata sandi"
								bind:value={konfirmasiPassword}
								disabled={isLoading}
								autocomplete="new-password"
								class="h-9 pr-9 pl-8 text-sm"
							/>
							<button
								type="button"
								onclick={() => (showConfirmPassword = !showConfirmPassword)}
								class="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
								aria-label={showConfirmPassword
									? 'Sembunyikan konfirmasi kata sandi'
									: 'Lihat konfirmasi kata sandi'}
							>
								{#if showConfirmPassword}
									<EyeOff class="size-4" />
								{:else}
									<Eye class="size-4" />
								{/if}
							</button>
						</div>
						{#if konfirmasiPassword.length > 0}
							<p
								class="text-[11px] font-medium {passwordCocok
									? 'text-emerald-600 dark:text-emerald-400'
									: 'text-destructive'}"
							>
								{passwordCocok ? 'Kata sandi cocok.' : 'Kata sandi belum cocok.'}
							</p>
						{/if}
					</div>

					<div class="flex items-start gap-2 pt-0.5">
						<input
							id="agree-terms"
							type="checkbox"
							bind:checked={setujuSyarat}
							disabled={isLoading}
							class="mt-0.5 size-3.5 rounded border-input accent-primary"
						/>
						<Label
							for="agree-terms"
							class="cursor-pointer leading-snug font-normal text-muted-foreground"
						>
							Saya menyetujui&nbsp;
							<a href="#syarat" class="font-medium text-primary underline-offset-4 hover:underline">
								Syarat & Ketentuan
							</a>
							&nbsp;serta&nbsp;
							<a href="#privasi" class="font-medium text-primary underline-offset-4 hover:underline">
								Kebijakan Privasi
							</a>
							.
						</Label>
					</div>

					<Button type="submit" size="lg" class="h-9 w-full text-sm" disabled={isLoading}>
						{#if isLoading}
							<LoaderCircle class="size-4 animate-spin" />
							Mendaftarkan Akun...
						{:else}
							Buat Akun Enterprise
						{/if}
					</Button>
				</form>

				<div class="relative flex items-center py-1">
					<Separator class="flex-1" />
					<span class="px-2.5 text-[11px] font-medium text-muted-foreground uppercase">
						Atau daftar dengan
					</span>
					<Separator class="flex-1" />
				</div>

				<div class="grid grid-cols-2 gap-2.5">
					<Button
						type="button"
						variant="outline"
						size="lg"
						class="h-9 text-xs"
						disabled={isLoading}
					>
						<svg class="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
							<path
								d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"
							/>
						</svg>
						GitHub
					</Button>
					<Button
						type="button"
						variant="outline"
						size="lg"
						class="h-9 text-xs"
						disabled={isLoading}
					>
						<svg class="size-4" viewBox="0 0 24 24" aria-hidden="true">
							<path
								fill="#EA4335"
								d="M12 5.04c1.94 0 3.51.68 4.75 1.81l3.48-3.48C18.14 1.44 15.32 0 12 0 7.31 0 3.25 2.69 1.25 6.63l4.06 3.15C6.28 6.98 8.91 5.04 12 5.04Z"
							/>
							<path
								fill="#4285F4"
								d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.7 2.87c2.16-2 3.72-4.94 3.72-8.69Z"
							/>
							<path
								fill="#FBBC05"
								d="M5.31 14.22A7.12 7.12 0 0 1 4.91 12c0-.77.14-1.52.39-2.22L1.25 6.63A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.25 5.37l4.06-3.15Z"
							/>
							<path
								fill="#34A853"
								d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.7-2.87c-1.08.72-2.45 1.16-4.23 1.16-3.09 0-5.72-1.94-6.69-4.74l-4.06 3.15C3.25 21.31 7.31 24 12 24Z"
							/>
						</svg>
						Google
					</Button>
				</div>
			</Card.Content>

			<Card.Footer class="justify-center border-t pt-4 text-xs text-muted-foreground">
				Sudah punya akun?&nbsp;
				<a href="/auth/signin" class="font-medium text-primary underline-offset-4 hover:underline">
					Masuk di sini
				</a>
			</Card.Footer>
		</div>

		<AuthShowcase variant="signup" />
	</Card.Root>
</div>
