import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    CalendarClock,
    Clock,
    Flame,
    ShoppingBag,
    Sparkles,
    User as UserIcon,
    UtensilsCrossed,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { useBakeryCart } from '@/components/bakery/bakery-cart-context';
import { GsapRevealTitle } from '@/components/bakery/gsap-reveal-title';
import { ProductCard } from '@/components/bakery/product-card';
import { ProductDetailDialog } from '@/components/bakery/product-detail-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    normalizeBakeryProducts,
    OVEN_SCHEDULE,
    type BackendProduct,
    type BakeryProduct,
} from '@/data/bakery-catalog';
import { login } from '@/routes';
import { edit as profileEdit } from '@/routes/profile';
import type { User } from '@/types';

type HomeProps = {
    products?: BackendProduct[];
    product?: BackendProduct[];
};

export default function Home({ products, product }: HomeProps) {
    const { props } = usePage<{ auth?: { user?: User | null } }>();
    const currentUser = props.auth?.user;
    const { addToCart, cartCount, setCartOpen } = useBakeryCart();
    const [selectedProduct, setSelectedProduct] =
        useState<BakeryProduct | null>(null);

    const featuredProducts = useMemo(
        () => normalizeBakeryProducts(products ?? product).slice(0, 3),
        [products, product],
    );

    const quickLinks = [
        {
            title: 'Etalase Menu',
            subtitle: 'Lihat semua varian roti & pastry',
            href: '/menu',
            icon: UtensilsCrossed,
            accent: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
        },
        {
            title: 'Jadwal Oven',
            subtitle: 'Cek jam keluar oven 3 batch harian',
            href: '/jadwal',
            icon: CalendarClock,
            accent: 'bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-300',
        },
        {
            title: 'Open Order',
            subtitle: 'Form pemesanan roti & paket kotak',
            href: '/open-order',
            icon: ShoppingBag,
            accent: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
        },
        {
            title: currentUser ? 'Profil Akun' : 'Masuk Akun',
            subtitle: currentUser
                ? 'Atur data diri & keamanan akun'
                : 'Login untuk pesan lebih cepat',
            href: currentUser ? profileEdit.url() : login.url(),
            icon: UserIcon,
            accent: 'bg-stone-200 text-stone-800 dark:bg-stone-700/60 dark:text-stone-200',
        },
    ];

    return (
        <>
            <Head title="Beranda — Roti Mama" />

            {/* Personalized Hero Banner */}
            <section className="relative overflow-hidden py-12 sm:py-16">
                <div className="pointer-events-none absolute -top-12 right-0 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-600/10" />

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl border border-amber-900/12 bg-gradient-to-br from-[#2A1B12] via-[#352116] to-[#24160F] p-8 text-amber-50 shadow-xl shadow-amber-950/15 sm:p-12">
                        <div className="pointer-events-none absolute -right-20 -bottom-24 size-80 rounded-full bg-amber-500/20 blur-3xl" />

                        <div className="relative grid items-center gap-8 lg:grid-cols-12">
                            <div className="flex flex-col gap-5 lg:col-span-8">
                                <Badge className="w-fit rounded-full border-0 bg-amber-500/20 px-3.5 py-1 text-xs font-semibold text-amber-300">
                                    <Sparkles className="size-3.5" />
                                    {currentUser
                                        ? 'Member Roti Mama'
                                        : 'Beranda Roti Mama'}
                                </Badge>

                                <h1 className="font-display text-3xl leading-tight font-bold text-amber-50 sm:text-4xl lg:text-5xl">
                                    {currentUser
                                        ? `Selamat datang kembali, ${currentUser.name}!`
                                        : 'Selamat Datang di Beranda Roti Mama'}
                                </h1>

                                <p className="max-w-2xl text-base leading-relaxed text-amber-100/80">
                                    Oven kami menyala sejak subuh hari ini.
                                    Pilih roti favorit Anda dari etalase menu,
                                    cek batch panggangan terdekat, atau langsung
                                    amankan slot di halaman Open Order.
                                </p>

                                <div className="flex flex-wrap gap-3 pt-1">
                                    <Button
                                        asChild
                                        size="lg"
                                        className="rounded-full bg-amber-500 px-7 font-semibold text-stone-950 hover:bg-amber-400"
                                    >
                                        <Link href="/open-order">
                                            Pesan via Open Order
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>

                                    <Button
                                        asChild
                                        size="lg"
                                        variant="outline"
                                        className="rounded-full border-amber-200/25 bg-white/5 px-6 text-amber-50 hover:bg-white/15 hover:text-white"
                                    >
                                        <Link href="/menu">
                                            Jelajahi Menu Roti
                                        </Link>
                                    </Button>
                                </div>
                            </div>

                            <div className="lg:col-span-4">
                                <div className="rounded-2xl border border-amber-100/15 bg-white/8 p-5 backdrop-blur-md">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                                            Keranjang Anda
                                        </span>
                                        <ShoppingBag className="size-4 text-amber-300" />
                                    </div>
                                    <p className="mt-3 font-display text-3xl font-bold text-amber-50">
                                        {cartCount}{' '}
                                        <span className="text-base font-normal text-amber-100/75">
                                            roti dipilih
                                        </span>
                                    </p>
                                    <p className="mt-1 text-xs text-amber-100/75">
                                        {cartCount > 0
                                            ? 'Pesanan Anda tersimpan otomatis dan siap dilanjutkan ke Open Order.'
                                            : 'Tambahkan roti dari halaman Menu atau rekomendasi di bawah.'}
                                    </p>
                                    <div className="mt-4 flex gap-2">
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="secondary"
                                            onClick={() => setCartOpen(true)}
                                            className="flex-1 rounded-full bg-amber-100/15 text-amber-50 hover:bg-amber-100/25"
                                        >
                                            Buka Keranjang
                                        </Button>
                                        {cartCount > 0 && (
                                            <Button
                                                asChild
                                                size="sm"
                                                className="flex-1 rounded-full bg-amber-500 text-stone-950 hover:bg-amber-400"
                                            >
                                                <Link href="/open-order">
                                                    Checkout
                                                </Link>
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Shortcut Cards */}
                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {quickLinks.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.4,
                                        delay: idx * 0.06,
                                    }}
                                    whileHover={{ y: -4 }}
                                >
                                    <Link href={item.href} className="block">
                                        <Card className="h-full rounded-2xl border-amber-900/12 bg-white/90 py-5 shadow-xs transition-all hover:border-amber-700/35 hover:shadow-md dark:border-amber-200/12 dark:bg-[#241A13]">
                                            <CardContent className="flex items-start gap-4 px-5">
                                                <span
                                                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${item.accent}`}
                                                >
                                                    <Icon className="size-5" />
                                                </span>
                                                <div className="min-w-0">
                                                    <p className="font-display text-lg font-semibold text-stone-900 dark:text-amber-50">
                                                        {item.title}
                                                    </p>
                                                    <p className="mt-0.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                                                        {item.subtitle}
                                                    </p>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Featured Breads Preview */}
            <section className="py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <GsapRevealTitle
                            eyebrow="Rekomendasi Hari Ini"
                            lines={['Favorit dari Oven Pagi']}
                            subtitle="Beberapa roti paling dicari hari ini. Lihat katalog lengkap dan filter kategori di halaman Menu."
                        />

                        <Button
                            asChild
                            variant="outline"
                            className="w-fit rounded-full border-amber-900/20 bg-white/80 px-5 text-stone-900 hover:bg-amber-800 hover:text-amber-50 dark:border-amber-200/20 dark:bg-stone-900 dark:text-amber-50"
                        >
                            <Link href="/menu">
                                Lihat Semua Menu
                                <ArrowRight className="size-4" />
                            </Link>
                        </Button>
                    </div>

                    {featuredProducts.length > 0 ? (
                        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {featuredProducts.map((item, index) => (
                                <ProductCard
                                    key={item.id}
                                    product={item}
                                    index={index}
                                    onAddToCart={(selected) =>
                                        addToCart(selected, 1)
                                    }
                                    onSelectProduct={(selected) =>
                                        setSelectedProduct(selected)
                                    }
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-amber-900/20 bg-white/60 px-6 py-14 text-center dark:border-amber-200/15 dark:bg-[#241A13]/60">
                            <p className="font-display text-xl font-semibold text-stone-900 dark:text-amber-50">
                                Belum Ada Menu Tersedia
                            </p>
                            <p className="mt-1.5 max-w-md text-sm text-stone-600 dark:text-stone-400">
                                Dapur Roti Mama sedang menyiapkan varian roti
                                terbaru. Silakan cek kembali sebentar lagi.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Oven Schedule Snapshot */}
            <section className="border-t border-amber-900/10 bg-[#F3E9DC]/65 py-16 dark:border-amber-200/10 dark:bg-[#1E1510]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <GsapRevealTitle
                            eyebrow="Ringkasan Jadwal"
                            lines={['3 Batch Panggang Hari Ini']}
                            subtitle="Pastikan Anda datang atau memilih slot Open Order sesuai jam keluar oven favorit."
                        />

                        <Button
                            asChild
                            variant="outline"
                            className="w-fit rounded-full border-amber-900/20 bg-white/80 px-5 text-stone-900 hover:bg-amber-800 hover:text-amber-50 dark:border-amber-200/20 dark:bg-stone-900 dark:text-amber-50"
                        >
                            <Link href="/jadwal">
                                Lihat Detail Jadwal
                                <ArrowRight className="size-4" />
                            </Link>
                        </Button>
                    </div>

                    <div className="mt-10 grid gap-5 md:grid-cols-3">
                        {OVEN_SCHEDULE.map((batch) => (
                            <Card
                                key={batch.id}
                                className="rounded-2xl border-amber-900/12 bg-white/90 py-5 shadow-xs dark:border-amber-200/12 dark:bg-[#241A13]"
                            >
                                <CardContent className="flex flex-col gap-3 px-5">
                                    <div className="flex items-center justify-between">
                                        <Badge className="rounded-full bg-amber-100 text-amber-900 hover:bg-amber-100 dark:bg-amber-500/15 dark:text-amber-300">
                                            <Flame className="size-3.5" />
                                            {batch.label}
                                        </Badge>
                                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-stone-900 dark:text-amber-50">
                                            <Clock className="size-4 text-amber-700 dark:text-amber-400" />
                                            {batch.time}
                                        </span>
                                    </div>
                                    <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-amber-50">
                                        {batch.title}
                                    </h3>
                                    <p className="text-sm text-stone-600 dark:text-stone-300">
                                        {batch.items.join(' · ')}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <ProductDetailDialog
                product={selectedProduct}
                open={selectedProduct !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setSelectedProduct(null);
                    }
                }}
                onAddToCart={addToCart}
            />
        </>
    );
}
