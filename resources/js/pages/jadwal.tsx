import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CalendarCheck,
    Clock,
    Flame,
    MapPin,
    Phone,
    Sparkles,
    Timer,
} from 'lucide-react';
import { motion } from 'motion/react';
import { GsapRevealTitle } from '@/components/bakery/gsap-reveal-title';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { OVEN_SCHEDULE } from '@/data/bakery-catalog';

const DAILY_TIMELINE = [
    {
        time: '03:30 WIB',
        title: 'Persiapan Adonan & Proofing Pagi',
        description:
            'Adonan hasil fermentasi dingin semalaman mulai dibentuk dan diistirahatkan sebelum masuk oven batu.',
    },
    {
        time: '06:30 WIB',
        title: 'Batch Pagi Keluar Oven & Toko Buka',
        description:
            'Roti Tawar Hokkaido, Roti Cokelat Lumer, dan Roti Keju Susu siap dinikmati hangat untuk sarapan.',
    },
    {
        time: '10:00 WIB',
        title: 'Batch Siang · Pastry & Roti Gurih',
        description:
            'Croissant Mentega Emas dan Roti Abon Sapi Wijen keluar oven dengan aroma mentega paling renyah.',
    },
    {
        time: '15:00 WIB',
        title: 'Batch Sore · Roti Sobek & Isi Ulang',
        description:
            'Roti Sobek Susu Mama dan restock varian terlaris khusus untuk bekal pulang kerja dan keluarga.',
    },
    {
        time: '18:00 WIB',
        title: 'Tutup Kuota Open Order Esok Hari',
        description:
            'Batas konfirmasi pesanan pre-order jumlah besar agar tim dapur bisa menyiapkan bahan paling segar.',
    },
];

const BATCH_META: Record<
    string,
    { quota: string; bestFor: string; cutoff: string }
> = {
    morning: {
        quota: '40 paket / hari',
        bestFor: 'Sarapan rumah & bekal sekolah',
        cutoff: 'Pesan maks. H-1 pukul 19:00',
    },
    midday: {
        quota: '30 paket / hari',
        bestFor: 'Snack rapat kantor & teman kopi',
        cutoff: 'Pesan maks. pukul 08:30 WIB',
    },
    afternoon: {
        quota: '35 paket / hari',
        bestFor: 'Oleh-oleh sore & hantaran keluarga',
        cutoff: 'Pesan maks. pukul 13:00 WIB',
    },
};

export default function JadwalPage() {
    return (
        <>
            <Head title="Jadwal Keluar Oven — Roti Mama" />

            <section className="relative overflow-hidden py-12 sm:py-16">
                <div className="pointer-events-none absolute top-0 right-1/4 h-72 w-[36rem] rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-600/10" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <GsapRevealTitle
                        immediate
                        as="h1"
                        align="center"
                        eyebrow="Jadwal Keluar Oven"
                        lines={[
                            'Datang di Waktu Terbaik,',
                            'Nikmati Selagi Hangat.',
                        ]}
                        subtitle="Roti Mama memanggang dalam tiga batch harian agar tekstur roti tetap empuk, hangat, dan segar. Pilih batch favorit Anda lalu amankan lewat Open Order."
                        className="mb-14"
                    />

                    {/* 3 Oven Batch Cards */}
                    <div className="grid gap-6 md:grid-cols-3">
                        {OVEN_SCHEDULE.map((batch, index) => {
                            const meta = BATCH_META[batch.id];

                            return (
                                <motion.div
                                    key={batch.id}
                                    initial={{ opacity: 0, y: 24 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.45,
                                        delay: index * 0.08,
                                    }}
                                    whileHover={{ y: -6 }}
                                    className="h-full"
                                >
                                    <Card className="relative h-full overflow-hidden rounded-2xl border-amber-900/12 bg-white/95 py-6 shadow-sm transition-shadow duration-300 hover:border-amber-700/35 hover:shadow-xl hover:shadow-amber-950/10 dark:border-amber-200/12 dark:bg-[#241A13]">
                                        <div className="pointer-events-none absolute top-0 right-0 size-28 translate-x-8 -translate-y-8 rounded-full bg-amber-500/10 blur-2xl" />

                                        <CardContent className="flex h-full flex-col gap-5 px-6">
                                            <div className="flex items-center justify-between gap-2">
                                                <Badge className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100 dark:bg-amber-500/15 dark:text-amber-300">
                                                    <Flame className="size-3.5 text-amber-700 dark:text-amber-400" />
                                                    {batch.label}
                                                </Badge>
                                                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-stone-900 dark:text-amber-50">
                                                    <Clock className="size-4 text-amber-700 dark:text-amber-400" />
                                                    {batch.time}
                                                </span>
                                            </div>

                                            <div>
                                                <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-amber-50">
                                                    {batch.title}
                                                </h2>
                                                <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-300">
                                                    {batch.highlight}
                                                </p>
                                            </div>

                                            <Separator className="bg-amber-900/10 dark:bg-amber-200/10" />

                                            <div className="flex flex-col gap-2">
                                                <p className="text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                                                    Menu Keluar Oven
                                                </p>
                                                <ul className="flex flex-col gap-2 text-sm text-stone-700 dark:text-stone-200">
                                                    {batch.items.map((item) => (
                                                        <li
                                                            key={item}
                                                            className="flex items-center gap-2.5"
                                                        >
                                                            <span className="size-1.5 rounded-full bg-amber-700 dark:bg-amber-400" />
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {meta && (
                                                <div className="rounded-xl bg-[#FAF5EE] p-3.5 text-xs text-stone-600 dark:bg-stone-900/70 dark:text-stone-300">
                                                    <p className="flex items-center gap-1.5 font-medium text-amber-900 dark:text-amber-300">
                                                        <Timer className="size-3.5" />
                                                        {meta.cutoff}
                                                    </p>
                                                    <p className="mt-1">
                                                        Kuota: {meta.quota} ·{' '}
                                                        {meta.bestFor}
                                                    </p>
                                                </div>
                                            )}

                                            <div className="mt-auto pt-2">
                                                <Button
                                                    asChild
                                                    className="w-full rounded-full bg-amber-800 text-amber-50 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                                                >
                                                    <Link
                                                        href={`/open-order?batch=${batch.id}`}
                                                    >
                                                        Pesan untuk{' '}
                                                        {batch.label}
                                                        <ArrowRight className="size-4" />
                                                    </Link>
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Kitchen Timeline + Store Hours */}
                    <div className="mt-16 grid gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <Card className="rounded-3xl border-amber-900/12 bg-white/90 py-7 shadow-sm dark:border-amber-200/12 dark:bg-[#241A13]">
                                <CardContent className="px-6 sm:px-8">
                                    <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-amber-800 uppercase dark:text-amber-400">
                                        <Sparkles className="size-3.5" />
                                        Alur Dapur Harian
                                    </div>
                                    <h2 className="mt-2 font-display text-2xl font-semibold text-stone-900 sm:text-3xl dark:text-amber-50">
                                        Dari Adonan Subuh Hingga Rak Hangat
                                    </h2>

                                    <ol className="mt-7 flex flex-col gap-6 border-l-2 border-amber-800/20 pl-6 dark:border-amber-400/25">
                                        {DAILY_TIMELINE.map((step) => (
                                            <li
                                                key={step.time}
                                                className="relative"
                                            >
                                                <span className="absolute -left-[31px] top-1 flex size-3.5 rounded-full border-2 border-amber-800 bg-[#FAF5EE] dark:border-amber-400 dark:bg-[#241A13]" />
                                                <p className="text-xs font-bold tracking-wider text-amber-800 uppercase dark:text-amber-400">
                                                    {step.time}
                                                </p>
                                                <p className="mt-0.5 font-display text-lg font-semibold text-stone-900 dark:text-amber-50">
                                                    {step.title}
                                                </p>
                                                <p className="mt-1 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                                                    {step.description}
                                                </p>
                                            </li>
                                        ))}
                                    </ol>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="flex flex-col gap-6 lg:col-span-5">
                            <div className="rounded-3xl bg-[#2A1B12] p-7 text-amber-50 shadow-xl shadow-amber-950/15 sm:p-8">
                                <Badge className="rounded-full border-0 bg-amber-500/20 text-amber-300">
                                    <CalendarCheck className="size-3.5" />
                                    Buka Setiap Hari
                                </Badge>
                                <h2 className="mt-4 font-display text-2xl font-semibold">
                                    Jam Operasional &amp; Pengambilan
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-amber-100/80">
                                    Anda dapat mengambil pesanan langsung di
                                    toko sesuai batch pilihan atau menggunakan
                                    pengantaran kurir lokal.
                                </p>

                                <div className="mt-6 flex flex-col gap-4">
                                    <div className="rounded-2xl border border-amber-100/15 bg-white/6 p-4">
                                        <p className="flex items-center gap-2 text-sm font-semibold text-amber-50">
                                            <Clock className="size-4 text-amber-400" />
                                            Jam Buka Toko
                                        </p>
                                        <p className="mt-1 text-sm text-amber-100/75">
                                            Senin – Minggu · 06:30 – 20:30 WIB
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-amber-100/15 bg-white/6 p-4">
                                        <p className="flex items-center gap-2 text-sm font-semibold text-amber-50">
                                            <MapPin className="size-4 text-amber-400" />
                                            Lokasi Dapur &amp; Toko
                                        </p>
                                        <p className="mt-1 text-sm text-amber-100/75">
                                            Jl. Melati Hangat No. 18, Kebayoran
                                            Baru, Jakarta Selatan
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-amber-100/15 bg-white/6 p-4">
                                        <p className="flex items-center gap-2 text-sm font-semibold text-amber-50">
                                            <Phone className="size-4 text-amber-400" />
                                            Konfirmasi Pesanan Besar
                                        </p>
                                        <p className="mt-1 text-sm text-amber-100/75">
                                            WhatsApp: 0812-3456-7890 ·
                                            halo@rotimama.id
                                        </p>
                                    </div>
                                </div>

                                <Button
                                    asChild
                                    size="lg"
                                    className="mt-6 w-full rounded-full bg-amber-500 font-semibold text-stone-950 hover:bg-amber-400"
                                >
                                    <Link href="/open-order">
                                        Buat Pesanan Sekarang
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
