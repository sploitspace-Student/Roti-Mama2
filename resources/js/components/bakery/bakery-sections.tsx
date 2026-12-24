import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    ArrowUp,
    Clock,
    Flame,
    MapPin,
    Phone,
    Quote,
    Sparkles,
    Star,
    Wheat,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { GsapRevealTitle } from '@/components/bakery/gsap-reveal-title';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
    BAKING_STEPS,
    OVEN_SCHEDULE,
    TESTIMONIALS,
} from '@/data/bakery-catalog';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export function BakeryStorySection() {
    const imageWrapperRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const wrapper = imageWrapperRef.current;
        if (!wrapper) {
            return;
        }

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        if (prefersReducedMotion) {
            return;
        }

        const ctx = gsap.context(() => {
            const img = wrapper.querySelector('[data-parallax-img]');
            if (img) {
                gsap.fromTo(
                    img,
                    { yPercent: -6, scale: 1.08 },
                    {
                        yPercent: 6,
                        scale: 1.08,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: wrapper,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true,
                        },
                    },
                );
            }
        }, wrapper);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="cerita"
            className="relative overflow-hidden border-y border-amber-900/10 bg-[#F3E9DC]/70 py-24 dark:border-amber-200/10 dark:bg-[#1E1510]"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <div
                            ref={imageWrapperRef}
                            className="relative overflow-hidden rounded-3xl border border-amber-900/12 bg-amber-100 shadow-xl shadow-amber-950/10 dark:border-amber-200/12 dark:bg-stone-800"
                        >
                            <div className="aspect-[4/5] overflow-hidden">
                                <img
                                    data-parallax-img
                                    src="/images/bakery/kitchen-craft.jpg"
                                    alt="Proses menguleni adonan roti hangat di dapur Roti Mama"
                                    loading="lazy"
                                    className="size-full object-cover"
                                />
                            </div>
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent" />
                            <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/20 bg-stone-950/55 p-4 text-amber-50 backdrop-blur-md">
                                <p className="text-xs font-semibold tracking-[0.18em] text-amber-300 uppercase">
                                    Dapur Roti Mama · Sejak 2014
                                </p>
                                <p className="mt-1 text-sm leading-relaxed text-amber-50/90">
                                    &ldquo;Roti yang baik tidak pernah
                                    terburu-buru. Ia lahir dari tangan yang
                                    sabar dan oven yang hangat.&rdquo;
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-8 lg:col-span-7">
                        <GsapRevealTitle
                            eyebrow="Cerita Dapur Kami"
                            lines={[
                                'Diracik dengan Sabar,',
                                'Dipanggang Sepenuh Hati.',
                            ]}
                            subtitle="Berawal dari dapur keluarga dengan satu oven kecil, Roti Mama menjaga rasa klasik roti rumahan yang lembut, harum mentega, dan selalu hangat."
                        />

                        <div className="grid gap-4 sm:grid-cols-3">
                            {BAKING_STEPS.map((step, index) => (
                                <motion.div
                                    key={step.number}
                                    initial={{ opacity: 0, y: 26 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.1,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    whileHover={{
                                        y: -6,
                                        transition: {
                                            type: 'spring',
                                            stiffness: 320,
                                            damping: 22,
                                        },
                                    }}
                                    className="h-full"
                                >
                                    <Card className="h-full gap-3 rounded-2xl border-amber-900/12 bg-white/90 py-5 shadow-xs transition-shadow duration-300 hover:border-amber-700/30 hover:shadow-lg hover:shadow-amber-950/8 dark:border-amber-200/12 dark:bg-[#261B14]">
                                        <CardContent className="flex h-full flex-col gap-3 px-5">
                                            <span className="font-display text-3xl font-bold text-amber-800/35 dark:text-amber-400/40">
                                                {step.number}
                                            </span>
                                            <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-amber-50">
                                                {step.title}
                                            </h3>
                                            <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                                                {step.description}
                                            </p>
                                            <p className="mt-auto pt-2 text-xs font-medium text-amber-800 dark:text-amber-400">
                                                {step.detail}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function OvenScheduleSection() {
    return (
        <section id="jadwal" className="py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <GsapRevealTitle
                    align="center"
                    eyebrow="Jadwal Keluar Oven"
                    lines={[
                        'Datang di Waktu Terbaik,',
                        'Nikmati Selagi Hangat.',
                    ]}
                    subtitle="Kami memanggang roti secara bertahap tiga kali sehari agar Anda selalu mendapatkan tekstur terbaik langsung dari rak oven."
                    className="mb-14"
                />

                <div className="grid gap-6 md:grid-cols-3">
                    {OVEN_SCHEDULE.map((batch, index) => (
                        <motion.div
                            key={batch.id}
                            initial={{ opacity: 0, y: 28, scale: 0.97 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.55,
                                delay: index * 0.1,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            whileHover={{
                                y: -7,
                                transition: {
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 22,
                                },
                            }}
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
                                        <h3 className="font-display text-2xl font-semibold text-stone-900 dark:text-amber-50">
                                            {batch.title}
                                        </h3>
                                        <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-300">
                                            {batch.highlight}
                                        </p>
                                    </div>

                                    <Separator className="bg-amber-900/10 dark:bg-amber-200/10" />

                                    <ul className="flex flex-col gap-2.5 text-sm text-stone-700 dark:text-stone-200">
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
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function TestimonialsSection() {
    return (
        <section className="border-t border-amber-900/10 bg-[#F5ECE0]/60 py-24 dark:border-amber-200/10 dark:bg-[#1C140F]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <GsapRevealTitle
                    align="center"
                    eyebrow="Kata Pelanggan"
                    lines={['Aroma yang Selalu', 'Mengajak Kembali.']}
                    subtitle="Cerita hangat dari keluarga dan tetangga yang menjadikan Roti Mama bagian dari pagi mereka."
                    className="mb-14"
                />

                <div className="grid gap-6 md:grid-cols-3">
                    {TESTIMONIALS.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            whileHover={{
                                y: -6,
                                transition: {
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 22,
                                },
                            }}
                            className="h-full"
                        >
                            <Card className="h-full rounded-2xl border-amber-900/10 bg-white/95 py-6 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-amber-950/8 dark:border-amber-200/10 dark:bg-[#241A13]">
                                <CardContent className="flex h-full flex-col gap-5 px-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-0.5 text-amber-600 dark:text-amber-400">
                                            {Array.from({ length: 5 }).map(
                                                (_, starIndex) => (
                                                    <Star
                                                        key={starIndex}
                                                        className="size-4 fill-current"
                                                    />
                                                ),
                                            )}
                                        </div>
                                        <Quote className="size-5 text-amber-800/25 dark:text-amber-400/25" />
                                    </div>

                                    <p className="flex-1 text-sm leading-relaxed text-stone-700 dark:text-stone-200">
                                        &ldquo;{item.quote}&rdquo;
                                    </p>

                                    <Badge
                                        variant="outline"
                                        className="w-fit rounded-full border-amber-800/20 bg-amber-50/70 text-[11px] text-amber-900 dark:border-amber-400/20 dark:bg-amber-950/40 dark:text-amber-300"
                                    >
                                        Favorit: {item.favorite}
                                    </Badge>

                                    <div className="flex items-center gap-3 pt-1">
                                        <Avatar className="size-10 border border-amber-900/15">
                                            <AvatarFallback className="bg-amber-100 text-xs font-semibold text-amber-900 dark:bg-amber-900/50 dark:text-amber-200">
                                                {item.initials}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="text-sm font-semibold text-stone-900 dark:text-amber-50">
                                                {item.name}
                                            </p>
                                            <p className="text-xs text-stone-500 dark:text-stone-400">
                                                {item.role}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

type VisitAndFooterSectionProps = {
    onNavigate: (target: string | number) => void;
    onOpenCart: () => void;
};

export function VisitAndFooterSection({
    onNavigate,
    onOpenCart,
}: VisitAndFooterSectionProps) {
    return (
        <>
            <section id="lokasi" className="py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-[#2A1B12] px-6 py-14 text-amber-50 shadow-2xl shadow-amber-950/20 sm:px-12 lg:px-16">
                        <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-amber-500/20 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-orange-600/15 blur-3xl" />

                        <div className="relative grid items-center gap-10 lg:grid-cols-12">
                            <div className="flex flex-col gap-6 lg:col-span-7">
                                <GsapRevealTitle
                                    eyebrow="Kunjungi Toko Kami"
                                    lines={[
                                        'Mampir ke Roti Mama,',
                                        'Bawa Pulang Hangatnya.',
                                    ]}
                                    subtitle="Tersedia pemesanan harian, kotak hantaran keluarga, hingga paket rapat kantor yang dipanggang sesuai pesanan."
                                    headingClassName="text-amber-50"
                                    subtitleClassName="text-amber-100/80"
                                />

                                <div className="flex flex-wrap gap-3">
                                    <motion.div
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.96 }}
                                    >
                                        <Button
                                            type="button"
                                            size="lg"
                                            onClick={() => onNavigate('#menu')}
                                            className="rounded-full bg-amber-500 px-7 text-stone-950 hover:bg-amber-400"
                                        >
                                            <Sparkles className="size-4" />
                                            Pilih Roti Sekarang
                                        </Button>
                                    </motion.div>

                                    <motion.div
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.96 }}
                                    >
                                        <Button
                                            type="button"
                                            size="lg"
                                            variant="outline"
                                            onClick={onOpenCart}
                                            className="rounded-full border-amber-200/25 bg-white/5 px-7 text-amber-50 hover:bg-white/15 hover:text-white"
                                        >
                                            Lihat Keranjang
                                        </Button>
                                    </motion.div>
                                </div>
                            </div>

                            <div className="grid gap-4 lg:col-span-5">
                                <div className="rounded-2xl border border-amber-100/15 bg-white/6 p-5 backdrop-blur-sm">
                                    <div className="flex items-start gap-3">
                                        <MapPin className="mt-0.5 size-5 shrink-0 text-amber-400" />
                                        <div>
                                            <p className="font-semibold text-amber-50">
                                                Alamat Toko Utama
                                            </p>
                                            <p className="mt-1 text-sm text-amber-100/75">
                                                Jl. Melati Hangat No. 18,
                                                Kebayoran Baru, Jakarta Selatan
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="rounded-2xl border border-amber-100/15 bg-white/6 p-5 backdrop-blur-sm">
                                        <Clock className="size-5 text-amber-400" />
                                        <p className="mt-3 font-semibold text-amber-50">
                                            Jam Buka
                                        </p>
                                        <p className="mt-1 text-sm text-amber-100/75">
                                            Senin – Minggu
                                            <br />
                                            06:30 – 20:30 WIB
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-amber-100/15 bg-white/6 p-5 backdrop-blur-sm">
                                        <Phone className="size-5 text-amber-400" />
                                        <p className="mt-3 font-semibold text-amber-50">
                                            Pesan Cepat
                                        </p>
                                        <p className="mt-1 text-sm text-amber-100/75">
                                            0812-3456-7890
                                            <br />
                                            halo@rotimama.id
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="border-t border-amber-900/10 bg-[#EFE4D5]/70 py-12 dark:border-amber-200/10 dark:bg-[#150F0B]">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-full bg-amber-800 text-amber-50 dark:bg-amber-500 dark:text-stone-950">
                            <Wheat className="size-4" />
                        </span>
                        <div>
                            <p className="font-display text-lg font-bold text-stone-900 dark:text-amber-50">
                                Roti Mama
                            </p>
                            <p className="text-xs text-stone-600 dark:text-stone-400">
                                Roti hangat, dipanggang setiap hari.
                            </p>
                        </div>
                    </div>

                    <p className="text-xs text-stone-600 dark:text-stone-400">
                        © {new Date().getFullYear()} Roti Mama Bakery. Dibuat
                        dengan hangat.
                    </p>

                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => onNavigate(0)}
                        className="rounded-full border-amber-900/15 bg-white/80 text-stone-800 hover:bg-amber-50 dark:border-amber-200/15 dark:bg-stone-900 dark:text-amber-50"
                    >
                        <ArrowUp className="size-3.5" />
                        Ke Atas
                    </Button>
                </div>
            </footer>
        </>
    );
}
