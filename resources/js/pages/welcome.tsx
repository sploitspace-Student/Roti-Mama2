import { Head, Link, usePage } from '@inertiajs/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    ArrowRight,
    CalendarClock,
    Clock,
    Flame,
    ShoppingBag,
    Sparkles,
    UtensilsCrossed,
    Wheat,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import {
    BakeryStorySection,
    TestimonialsSection,
} from '@/components/bakery/bakery-sections';
import { GsapRevealTitle } from '@/components/bakery/gsap-reveal-title';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { login, register } from '@/routes';
import type { User } from '@/types';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const MARQUEE_ITEMS = [
    'Dipanggang Hangat Setiap Pagi',
    '100% Mentega Pilihan',
    'Tanpa Bahan Pengawet',
    'Resep Keluarga Sejak 2014',
    'Fermentasi Alami Perlahan',
    'Roti Sobek & Pastry Segar',
];

const PAGE_HIGHLIGHTS = [
    {
        title: 'Menu Roti Harian',
        description:
            'Jelajahi etalase lengkap roti manis, roti gurih, roti tawar lembut, hingga croissant mentega.',
        href: '/menu',
        cta: 'Buka Halaman Menu',
        icon: UtensilsCrossed,
    },
    {
        title: 'Jadwal Keluar Oven',
        description:
            'Pantau jam matang batch pagi, siang, dan sore agar Anda selalu kebagian roti paling hangat.',
        href: '/jadwal',
        cta: 'Lihat Jadwal Oven',
        icon: CalendarClock,
    },
    {
        title: 'Open Order Harian',
        description:
            'Pesan roti lebih awal untuk sarapan keluarga, rapat kantor, atau hantaran spesial tanpa antre.',
        href: '/open-order',
        cta: 'Pesan Sekarang',
        icon: ShoppingBag,
    },
];

export default function Welcome() {
    const heroSectionRef = useRef<HTMLElement | null>(null);
    const { props } = usePage<{ auth?: { user?: User | null } }>();
    const currentUser = props.auth?.user;

    useEffect(() => {
        const hero = heroSectionRef.current;
        if (!hero) {
            return;
        }

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        if (prefersReducedMotion) {
            return;
        }

        const ctx = gsap.context(() => {
            const heroMedia = hero.querySelector('[data-hero-media]');
            const heroActions = hero.querySelector('[data-hero-actions]');
            const heroStats = hero.querySelectorAll('[data-hero-stat]');

            gsap.from(heroActions, {
                y: 22,
                opacity: 0,
                duration: 0.7,
                delay: 0.45,
                ease: 'power3.out',
            });

            gsap.from(heroStats, {
                y: 20,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                delay: 0.6,
                ease: 'power2.out',
            });

            if (heroMedia) {
                gsap.from(heroMedia, {
                    scale: 0.95,
                    opacity: 0,
                    duration: 0.9,
                    delay: 0.2,
                    ease: 'power3.out',
                });

                const heroImg = heroMedia.querySelector('[data-hero-img]');
                if (heroImg) {
                    gsap.to(heroImg, {
                        yPercent: 8,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: hero,
                            start: 'top top',
                            end: 'bottom top',
                            scrub: true,
                        },
                    });
                }
            }
        }, hero);

        return () => ctx.revert();
    }, []);

    return (
        <>
            <Head title="Selamat Datang di Roti Mama" />

            {/* Hero Section */}
            <section
                ref={heroSectionRef}
                className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24"
            >
                <div className="pointer-events-none absolute top-0 left-1/2 -z-0 h-[34rem] w-[58rem] -translate-x-1/2 rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-600/10" />

                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid items-center gap-12 lg:grid-cols-12">
                        <div className="flex flex-col gap-7 lg:col-span-6">
                            <GsapRevealTitle
                                immediate
                                as="h1"
                                eyebrow="Dipanggang Segar Setiap Pagi"
                                lines={[
                                    'Kehangatan Roti Asli,',
                                    'Dari Dapur Mama.',
                                ]}
                                subtitle="Aroma mentega hangat, serat roti selembut kapas, dan resep keluarga tanpa pengawet—dipanggang tiga kali sehari untuk menemani momen terbaik Anda."
                                headingClassName="text-4xl sm:text-5xl lg:text-[3.65rem] leading-[1.06]"
                            />

                            <div
                                data-hero-actions
                                className="flex flex-wrap items-center gap-3"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.96 }}
                                >
                                    <Button
                                        asChild
                                        size="lg"
                                        className="h-12 rounded-full bg-amber-800 px-7 text-base font-semibold text-amber-50 shadow-lg shadow-amber-900/20 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                                    >
                                        <Link
                                            href={
                                                currentUser ? '/home' : '/menu'
                                            }
                                        >
                                            {currentUser
                                                ? 'Buka Beranda'
                                                : 'Lihat Menu Hari Ini'}
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>
                                </motion.div>

                                <motion.div
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.96 }}
                                >
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="outline"
                                        className="h-12 rounded-full border-amber-900/20 bg-white/75 px-6 text-base text-stone-800 hover:bg-amber-100/70 dark:border-amber-200/20 dark:bg-stone-900/70 dark:text-amber-50 dark:hover:bg-stone-800"
                                    >
                                        <Link href="/open-order">
                                            <Sparkles className="size-4 text-amber-800 dark:text-amber-400" />
                                            Open Order
                                        </Link>
                                    </Button>
                                </motion.div>

                                {!currentUser && (
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="ghost"
                                        className="h-12 rounded-full px-5 text-base text-amber-900 hover:bg-amber-900/8 dark:text-amber-300"
                                    >
                                        <Link href={login.url()}>
                                            Masuk Akun
                                        </Link>
                                    </Button>
                                )}
                            </div>

                            <div className="grid grid-cols-3 gap-4 border-t border-amber-900/12 pt-6 dark:border-amber-200/12">
                                <div data-hero-stat>
                                    <p className="font-display text-2xl font-bold text-amber-900 sm:text-3xl dark:text-amber-300">
                                        3x
                                    </p>
                                    <p className="mt-0.5 text-xs text-stone-600 sm:text-sm dark:text-stone-400">
                                        Panggang setiap hari
                                    </p>
                                </div>
                                <div data-hero-stat>
                                    <p className="font-display text-2xl font-bold text-amber-900 sm:text-3xl dark:text-amber-300">
                                        100%
                                    </p>
                                    <p className="mt-0.5 text-xs text-stone-600 sm:text-sm dark:text-stone-400">
                                        Mentega &amp; susu asli
                                    </p>
                                </div>
                                <div data-hero-stat>
                                    <p className="font-display text-2xl font-bold text-amber-900 sm:text-3xl dark:text-amber-300">
                                        0%
                                    </p>
                                    <p className="mt-0.5 text-xs text-stone-600 sm:text-sm dark:text-stone-400">
                                        Pengawet buatan
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-6">
                            <div
                                data-hero-media
                                className="relative mx-auto max-w-xl lg:max-w-none"
                            >
                                <div className="overflow-hidden rounded-[2rem] border border-amber-900/15 bg-amber-100 shadow-2xl shadow-amber-950/15 dark:border-amber-200/15 dark:bg-stone-800">
                                    <div className="aspect-[4/3] overflow-hidden">
                                        <img
                                            data-hero-img
                                            src="/images/bakery/hero-bakery.jpg"
                                            alt="Aneka roti hangat yang baru dipanggang di meja kayu Roti Mama"
                                            className="size-full scale-105 object-cover"
                                        />
                                    </div>
                                </div>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: 0.75,
                                        duration: 0.6,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    whileHover={{ y: -4 }}
                                    className="absolute right-4 -bottom-5 left-4 sm:right-auto sm:left-6"
                                >
                                    <div className="flex items-center gap-3.5 rounded-2xl border border-amber-900/12 bg-white/95 px-4 py-3.5 shadow-xl shadow-amber-950/12 backdrop-blur-md dark:border-amber-200/12 dark:bg-[#241A13]/95">
                                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                                            <Flame className="size-5" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-semibold tracking-wide text-amber-800 uppercase dark:text-amber-400">
                                                Baru Keluar Oven
                                            </p>
                                            <p className="text-sm font-semibold text-stone-900 dark:text-amber-50">
                                                Roti Cokelat, Keju &amp; Roti
                                                Tawar siap dipesan
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Warm Artisan Ribbon */}
            <div className="overflow-hidden border-y border-amber-900/12 bg-[#2A1B12] py-3.5 text-amber-100 dark:border-amber-200/12 dark:bg-[#120C08]">
                <div className="animate-bakery-marquee flex items-center gap-8">
                    {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
                        <span
                            key={`${label}-${idx}`}
                            className="flex shrink-0 items-center gap-8 text-xs font-medium tracking-[0.2em] uppercase sm:text-sm"
                        >
                            <span>{label}</span>
                            <Wheat className="size-3.5 text-amber-400" />
                        </span>
                    ))}
                </div>
            </div>

            {/* Multi-Page Navigation Showcase */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <GsapRevealTitle
                        align="center"
                        eyebrow="Jelajahi Roti Mama"
                        lines={[
                            'Semua Kebutuhan Roti Anda,',
                            'Tersusun Rapi per Halaman.',
                        ]}
                        subtitle="Pilih halaman yang ingin Anda kunjungi—mulai dari etalase menu, jadwal keluar oven, hingga formulir open order harian."
                        className="mb-14"
                    />

                    <div className="grid gap-6 md:grid-cols-3">
                        {PAGE_HIGHLIGHTS.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.href}
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.1,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    whileHover={{ y: -6 }}
                                    className="h-full"
                                >
                                    <Card className="h-full rounded-2xl border-amber-900/12 bg-white/95 py-6 shadow-sm transition-shadow duration-300 hover:border-amber-700/35 hover:shadow-xl hover:shadow-amber-950/10 dark:border-amber-200/12 dark:bg-[#241A13]">
                                        <CardContent className="flex h-full flex-col gap-5 px-6">
                                            <span className="flex size-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                                                <Icon className="size-6" />
                                            </span>
                                            <div>
                                                <h3 className="font-display text-2xl font-semibold text-stone-900 dark:text-amber-50">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                                                    {item.description}
                                                </p>
                                            </div>
                                            <div className="mt-auto pt-2">
                                                <Button
                                                    asChild
                                                    variant="outline"
                                                    className="w-full justify-between rounded-full border-amber-900/15 bg-[#FAF5EE]/80 text-stone-900 hover:bg-amber-800 hover:text-amber-50 dark:border-amber-200/15 dark:bg-stone-900/70 dark:text-amber-50 dark:hover:bg-amber-500 dark:hover:text-stone-950"
                                                >
                                                    <Link href={item.href}>
                                                        {item.cta}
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
                </div>
            </section>

            <BakeryStorySection />
            <TestimonialsSection />

            {/* Final CTA Banner */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-[#2A1B12] px-6 py-14 text-amber-50 shadow-2xl shadow-amber-950/20 sm:px-12 lg:px-16">
                        <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-amber-500/20 blur-3xl" />
                        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                            <div className="max-w-2xl">
                                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-amber-400 uppercase">
                                    <Clock className="size-3.5" />
                                    Open Order Setiap Hari
                                </p>
                                <h2 className="mt-3 font-display text-3xl font-semibold text-amber-50 sm:text-4xl">
                                    Siap Menikmati Roti Hangat dari Dapur Mama?
                                </h2>
                                <p className="mt-3 text-base text-amber-100/80">
                                    Daftar akun member untuk pengalaman pesan
                                    yang lebih cepat, atau langsung pilih roti
                                    favorit Anda di halaman Open Order.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Button
                                    asChild
                                    size="lg"
                                    className="rounded-full bg-amber-500 px-7 font-semibold text-stone-950 hover:bg-amber-400"
                                >
                                    <Link href="/open-order">
                                        Mulai Open Order
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </Button>

                                {!currentUser && (
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="outline"
                                        className="rounded-full border-amber-200/25 bg-white/5 px-7 text-amber-50 hover:bg-white/15 hover:text-white"
                                    >
                                        <Link href={register.url()}>
                                            Daftar Member
                                        </Link>
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
