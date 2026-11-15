<script>
	import * as Card from '#lib/components/ui/card';
	import * as Table from '#lib/components/ui/table';
	import { Badge } from '#lib/components/ui/badge';
	import { Button } from '#lib/components/ui/button';
	const ringkasanMetrik = [
		{ judul: 'Total Pendapatan', nilai: 'Rp 128.450.000', tren: '+18.2%', naik: true },
		{ judul: 'Pelanggan Baru', nilai: '+1.240', tren: '+9.1%', naik: true },
		{ judul: 'Pesanan Selesai', nilai: '4.821', tren: '-2.4%', naik: false },
		{ judul: 'Tingkat Retensi', nilai: '94.6%', tren: '+4.3%', naik: true }
	];
	const transaksiTerakhir = [
		{
			id: 'TRX-9801',
			nama: 'Budi Santoso',
			email: 'budi@gmail.com',
			total: 'Rp 1.450.000',
			status: 'sukses'
		},
		{
			id: 'TRX-9802',
			nama: 'Siti Rahma',
			email: 'siti@gmail.com',
			total: 'Rp 850.000',
			status: 'sukses'
		},
		{
			id: 'TRX-9803',
			nama: 'Ahmad Dani',
			email: 'dani@yahoo.com',
			total: 'Rp 2.100.000',
			status: 'tertunda'
		},
		{
			id: 'TRX-9804',
			nama: 'Dewi Lestari',
			email: 'dewi@gmail.com',
			total: 'Rp 420.000',
			status: 'dibatalkan'
		},
		{
			id: 'TRX-9805',
			nama: 'Rian Hidayat',
			email: 'rian@outlook.com',
			total: 'Rp 3.600.000',
			status: 'sukses'
		},
		{
			id: 'TRX-9806',
			nama: 'Maya Indah',
			email: 'maya@gmail.com',
			total: 'Rp 1.150.000',
			status: 'sukses'
		},
		{
			id: 'TRX-9807',
			nama: 'Fajar Nugraha',
			email: 'fajar@corp.id',
			total: 'Rp 5.200.000',
			status: 'sukses'
		},
		{
			id: 'TRX-9808',
			nama: 'Putri Ayu',
			email: 'putri.ayu@gmail.com',
			total: 'Rp 780.000',
			status: 'tertunda'
		},
		{
			id: 'TRX-9809',
			nama: 'Hendro Wijaya',
			email: 'hendro@tech.co.id',
			total: 'Rp 9.400.000',
			status: 'sukses'
		},
		{
			id: 'TRX-9810',
			nama: 'Eka Saputra',
			email: 'eka.s@gmail.com',
			total: 'Rp 310.000',
			status: 'dibatalkan'
		},
		{
			id: 'TRX-9811',
			nama: 'Nurul Huda',
			email: 'nurul@gmail.com',
			total: 'Rp 1.890.000',
			status: 'sukses'
		},
		{
			id: 'TRX-9812',
			nama: 'Bambang Pamungkas',
			email: 'bambang@enterprise.com',
			total: 'Rp 4.750.000',
			status: 'sukses'
		}
	];
</script>

<div class="space-y-6">
	<!-- HEADER HALAMAN -->
	<div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
		<div>
			<h1 class="text-2xl font-bold tracking-tight">Ringkasan Kinerja Bisnis</h1>
			<p class="text-sm text-muted-foreground">
				Pantau data metrik real-time dan arus transaksi terbaru.
			</p>
		</div>
		<div class="flex gap-2">
			<Button variant="outline">Ekspor Excel</Button>
			<Button>Unduh Laporan</Button>
		</div>
	</div>
	<!-- GRID 4 KARTU METRIK -->
	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		{#each ringkasanMetrik as item (item.judul)}
			<Card.Root>
				<Card.Header class="pb-2">
					<Card.Description
						class="text-mutedforeground text-xs font-semibold tracking-wider uppercase"
					>
						{item.judul}
					</Card.Description>
					<Card.Title class="text-2xl font-bold">{item.nilai}</Card.Title>
				</Card.Header>
				<Card.Content>
					<p class="text-xs font-semibold {item.naik ? 'text-emerald-600' : 'text-rose-600'}">
						{item.tren} dibanding bulan lalu
					</p>
				</Card.Content>
			</Card.Root>
		{/each}
	</div>
	<!-- TABEL TRANSAKSI TERAKHIR -->
	<Card.Root>
		<Card.Header>
			<Card.Title>Aktivitas Transaksi Terbaru</Card.Title>
			<Card.Description>Catatan riwayat transaksi yang tercatat di sistem.</Card.Description>
		</Card.Header>
		<Card.Content>
			<Table.Root>
				<Table.Header>
					<Table.Row>
						<Table.Head>ID Transaksi</Table.Head>
						<Table.Head>Nama Pelanggan</Table.Head>
						<Table.Head>Status Verifikasi</Table.Head>
						<Table.Head class="text-right">Total Nominal</Table.Head>
					</Table.Row>
				</Table.Header>
				<Table.Body>
					{#each transaksiTerakhir as trx (trx.id)}
						<Table.Row>
							<Table.Cell class="font-mono text-xs font-semibold">{trx.id}</Table.Cell>
							<Table.Cell>
								<div class="text-sm font-medium">{trx.nama}</div>
								<div class="text-xs text-muted-foreground">{trx.email}</div>
							</Table.Cell>
							<Table.Cell>
								{#if trx.status === 'sukses'}
									<Badge variant="default" class="hover:bg-emerald600 bg-emerald-600">Sukses</Badge>
								{:else if trx.status === 'tertunda'}
									<Badge variant="secondary">Tertunda</Badge>
								{:else}
									<Badge variant="destructive">Gagal</Badge>
								{/if}
							</Table.Cell>
							<Table.Cell class="text-right font-medium">{trx.total}</Table.Cell>
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>
		</Card.Content>
	</Card.Root>
</div>
