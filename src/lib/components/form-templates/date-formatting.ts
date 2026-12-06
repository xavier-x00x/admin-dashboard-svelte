export type DateFormatOption =
	| 'DD/MM/YYYY'
	| 'YYYY-MM-DD'
	| 'DD MMM YYYY'
	| 'dddd, DD MMMM YYYY';

export const DATE_FORMAT_OPTIONS: { value: DateFormatOption; label: string; example: string }[] = [
	{ value: 'DD/MM/YYYY', label: 'DD/MM/YYYY', example: '15/11/2026' },
	{ value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (ISO)', example: '2026-11-15' },
	{ value: 'DD MMM YYYY', label: 'DD MMM YYYY', example: '15 Nov 2026' },
	{ value: 'dddd, DD MMMM YYYY', label: 'Hari, DD MMMM YYYY', example: 'Minggu, 15 November 2026' }
];

export interface PelangganItem {
	id: string;
	kode: string;
	nama: string;
	tier: 'Enterprise' | 'Corporate' | 'UMKM';
	npwp: string;
	pic: string;
	telepon: string;
	kota: string;
	alamat: string;
	termin: string;
}

export interface ProdukItem {
	id: string;
	sku: string;
	nama: string;
	kategori: 'Perangkat Keras' | 'Lisensi Software' | 'Jaringan & Server' | 'Layanan Cloud';
	satuan: string;
	harga: number;
	stok: number;
	gudang: string;
	spesifikasi: string;
}

const HARI_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN_PENDEK_ID = [
	'Jan',
	'Feb',
	'Mar',
	'Apr',
	'Mei',
	'Jun',
	'Jul',
	'Agu',
	'Sep',
	'Okt',
	'Nov',
	'Des'
];
const BULAN_PANJANG_ID = [
	'Januari',
	'Februari',
	'Maret',
	'April',
	'Mei',
	'Juni',
	'Juli',
	'Agustus',
	'September',
	'Oktober',
	'November',
	'Desember'
];

function pad2(value: number): string {
	return String(value).padStart(2, '0');
}

export function formatDateCustom(date: Date | null, format: DateFormatOption): string {
	if (!date || Number.isNaN(date.getTime())) return '';

	const day = date.getDate();
	const monthIndex = date.getMonth();
	const year = date.getFullYear();
	const dayName = HARI_ID[date.getDay()];

	switch (format) {
		case 'YYYY-MM-DD':
			return `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
		case 'DD MMM YYYY':
			return `${pad2(day)} ${BULAN_PENDEK_ID[monthIndex]} ${year}`;
		case 'dddd, DD MMMM YYYY':
			return `${dayName}, ${pad2(day)} ${BULAN_PANJANG_ID[monthIndex]} ${year}`;
		case 'DD/MM/YYYY':
		default:
			return `${pad2(day)}/${pad2(monthIndex + 1)}/${year}`;
	}
}

export function formatDateTimeCustom(
	date: Date | null,
	hours: number,
	minutes: number,
	format: DateFormatOption
): string {
	if (!date || Number.isNaN(date.getTime())) return '';
	const datePart = formatDateCustom(date, format);
	return `${datePart} • ${pad2(hours)}:${pad2(minutes)}`;
}

export function getMonthYearLabel(year: number, month: number): string {
	return `${BULAN_PANJANG_ID[month]} ${year}`;
}

export function isSameDay(a: Date | null, b: Date | null): boolean {
	if (!a || !b) return false;
	return (
		a.getFullYear() === b.getFullYear() &&
		a.getMonth() === b.getMonth() &&
		a.getDate() === b.getDate()
	);
}

export function isDateInRange(day: Date, start: Date | null, end: Date | null): boolean {
	if (!start || !end) return false;
	const t = new Date(day.getFullYear(), day.getMonth(), day.getDate()).getTime();
	const s = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
	const e = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();
	return t >= Math.min(s, e) && t <= Math.max(s, e);
}

export function countDaysInclusive(start: Date | null, end: Date | null): number {
	if (!start || !end) return 0;
	const s = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
	const e = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();
	return Math.round(Math.abs(e - s) / (1000 * 60 * 60 * 24)) + 1;
}

/** Menghasilkan grid kalender 42 hari (6 baris x 7 kolom, dimulai Senin). */
export function getCalendarDays(
	year: number,
	month: number
): { date: Date; currentMonth: boolean }[] {
	const firstDayOfMonth = new Date(year, month, 1);
	// Konversi Minggu=0..Sabtu=6 menjadi Senin=0..Minggu=6
	const startOffset = (firstDayOfMonth.getDay() + 6) % 7;
	const daysInMonth = new Date(year, month + 1, 0).getDate();
	const daysInPrevMonth = new Date(year, month, 0).getDate();

	const result: { date: Date; currentMonth: boolean }[] = [];

	for (let i = startOffset - 1; i >= 0; i--) {
		result.push({
			date: new Date(year, month - 1, daysInPrevMonth - i),
			currentMonth: false
		});
	}

	for (let day = 1; day <= daysInMonth; day++) {
		result.push({
			date: new Date(year, month, day),
			currentMonth: true
		});
	}

	const remaining = 42 - result.length;
	for (let day = 1; day <= remaining; day++) {
		result.push({
			date: new Date(year, month + 1, day),
			currentMonth: false
		});
	}

	return result;
}

export function formatThousandSeparator(num: number | string, locale = 'id-ID'): string {
	const clean = typeof num === 'number' ? num : Number(String(num).replace(/\D/g, ''));
	if (!Number.isFinite(clean) || clean <= 0) return '';
	return new Intl.NumberFormat(locale).format(clean);
}

const SATUAN = [
	'',
	'satu',
	'dua',
	'tiga',
	'empat',
	'lima',
	'enam',
	'tujuh',
	'delapan',
	'sembilan',
	'sepuluh',
	'sebelas'
];

function terbilangRekursif(n: number): string {
	if (n < 12) return SATUAN[n];
	if (n < 20) return `${terbilangRekursif(n - 10)} belas`;
	if (n < 100) {
		const puluhan = Math.floor(n / 10);
		const sisa = n % 10;
		return `${terbilangRekursif(puluhan)} puluh${sisa ? ` ${terbilangRekursif(sisa)}` : ''}`;
	}
	if (n < 200) {
		const sisa = n - 100;
		return `seratus${sisa ? ` ${terbilangRekursif(sisa)}` : ''}`;
	}
	if (n < 1000) {
		const ratusan = Math.floor(n / 100);
		const sisa = n % 100;
		return `${terbilangRekursif(ratusan)} ratus${sisa ? ` ${terbilangRekursif(sisa)}` : ''}`;
	}
	if (n < 2000) {
		const sisa = n - 1000;
		return `seribu${sisa ? ` ${terbilangRekursif(sisa)}` : ''}`;
	}
	if (n < 1_000_000) {
		const ribuan = Math.floor(n / 1000);
		const sisa = n % 1000;
		return `${terbilangRekursif(ribuan)} ribu${sisa ? ` ${terbilangRekursif(sisa)}` : ''}`;
	}
	if (n < 1_000_000_000) {
		const jutaan = Math.floor(n / 1_000_000);
		const sisa = n % 1_000_000;
		return `${terbilangRekursif(jutaan)} juta${sisa ? ` ${terbilangRekursif(sisa)}` : ''}`;
	}
	if (n < 1_000_000_000_000) {
		const miliaran = Math.floor(n / 1_000_000_000);
		const sisa = n % 1_000_000_000;
		return `${terbilangRekursif(miliaran)} miliar${sisa ? ` ${terbilangRekursif(sisa)}` : ''}`;
	}
	const triliunan = Math.floor(n / 1_000_000_000_000);
	const sisa = n % 1_000_000_000_000;
	return `${terbilangRekursif(triliunan)} triliun${sisa ? ` ${terbilangRekursif(sisa)}` : ''}`;
}

export function angkaKeTerbilang(nilai: number, suffix = 'rupiah'): string {
	const bulat = Math.floor(Math.abs(nilai));
	if (!Number.isFinite(bulat) || bulat === 0) return `Nol ${suffix}`;
	const teks = terbilangRekursif(bulat).replace(/\s+/g, ' ').trim();
	const kapital = teks.charAt(0).toUpperCase() + teks.slice(1);
	return `${kapital} ${suffix}`;
}

export type DateMaskFormat = 'DD/MM/YYYY' | 'YYYY-MM-DD';

export function applyDateMask(rawInput: string, maskFormat: DateMaskFormat): string {
	const digits = rawInput.replace(/\D/g, '').slice(0, 8);
	if (maskFormat === 'YYYY-MM-DD') {
		if (digits.length <= 4) return digits;
		if (digits.length <= 6) return `${digits.slice(0, 4)}-${digits.slice(4)}`;
		return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`;
	}

	if (digits.length <= 2) return digits;
	if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
	return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
}

export function parseMaskedDate(
	maskedValue: string,
	maskFormat: DateMaskFormat
): { date: Date | null; error: string } {
	if (!maskedValue) {
		return { date: null, error: '' };
	}

	if (maskedValue.length < 10) {
		return { date: null, error: `Ketik lengkap sesuai format ${maskFormat}` };
	}

	let day: number;
	let month: number;
	let year: number;

	if (maskFormat === 'YYYY-MM-DD') {
		const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(maskedValue);
		if (!match) {
			return { date: null, error: 'Tanggal tidak valid pada kalender.' };
		}
		year = Number(match[1]);
		month = Number(match[2]);
		day = Number(match[3]);
	} else {
		const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(maskedValue);
		if (!match) {
			return { date: null, error: 'Tanggal tidak valid pada kalender.' };
		}
		day = Number(match[1]);
		month = Number(match[2]);
		year = Number(match[3]);
	}

	if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1) {
		return { date: null, error: 'Tanggal tidak valid pada kalender.' };
	}

	const maxDay = new Date(year, month, 0).getDate();
	if (day > maxDay) {
		return { date: null, error: 'Tanggal tidak valid pada kalender.' };
	}

	return { date: new Date(year, month - 1, day), error: '' };
}
