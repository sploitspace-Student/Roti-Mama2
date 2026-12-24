import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpDown,
    Search,
    ShoppingBag,
    Sparkles,
    Wheat,
    X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { useBakeryCart } from '@/components/bakery/bakery-cart-context';
import { GsapRevealTitle } from '@/components/bakery/gsap-reveal-title';
import { ProductCard } from '@/components/bakery/product-card';
import { ProductDetailDialog } from '@/components/bakery/product-detail-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    BAKERY_CATEGORIES,
    formatRupiah,
    normalizeBakeryProducts,
    type BackendProduct,
    type BakeryCategory,
    type BakeryProduct,
} from '@/data/bakery-catalog';
import { cn } from '@/lib/utils';

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc';

type MenuPageProps = {
    products?: BackendProduct[];
    product?: BackendProduct[];
};

export default function MenuPage({ products, product }: MenuPageProps) {
    const { addToCart, cartCount, totalPrice } = useBakeryCart();
    const catalog = useMemo(
        () => normalizeBakeryProducts(products ?? product),
        [products, product],
    );

    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] =
        useState<BakeryCategory>('Semua');
    const [sortBy, setSortBy] = useState<SortOption>('default');
    const [selectedProduct, setSelectedProduct] =
        useState<BakeryProduct | null>(null);

    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();

        const filtered = catalog.filter((item) => {
            const matchesCategory =
                activeCategory === 'Semua' || item.category === activeCategory;
            const matchesQuery =
                query.length === 0 ||
                item.name.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query);

            return matchesCategory && matchesQuery;
        });

        if (sortBy === 'price-asc') {
            return [...filtered].sort((a, b) => a.price - b.price);
        }

        if (sortBy === 'price-desc') {
            return [...filtered].sort((a, b) => b.price - a.price);
        }

        if (sortBy === 'name-asc') {
            return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
        }

        return filtered;
    }, [activeCategory, catalog, search, sortBy]);

    return (
        <>
            <Head title="Menu Roti — Roti Mama" />

            <section className="relative overflow-hidden py-12 sm:py-16">
                <div className="pointer-events-none absolute top-0 left-1/2 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-600/10" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                        <GsapRevealTitle
                            immediate
                            as="h1"
                            eyebrow="Etalase Hari Ini"
                            lines={[
                                'Pilihan Roti Hangat',
                                'Favorit Keluarga.',
                            ]}
                            subtitle="Cari roti kesukaan Anda berdasarkan rasa atau kategori. Klik kartu untuk melihat detail bahan dan jam keluar oven."
                        />

                        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                            <div className="relative w-full sm:w-80">
                                <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-stone-400" />
                                <Input
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                    placeholder="Cari Roti Cokelat, Keju, Tawar..."
                                    aria-label="Cari roti"
                                    className="h-12 rounded-full border-amber-900/15 bg-white/90 pr-10 pl-11 text-stone-900 shadow-xs placeholder:text-stone-400 focus-visible:border-amber-700 focus-visible:ring-amber-700/20 dark:border-amber-200/15 dark:bg-[#241A13] dark:text-amber-50"
                                />
                                {search.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => setSearch('')}
                                        aria-label="Hapus pencarian"
                                        className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1 text-stone-400 hover:bg-amber-100 hover:text-stone-700 dark:hover:bg-stone-800"
                                    >
                                        <X className="size-4" />
                                    </button>
                                )}
                            </div>

                            <Select
                                value={sortBy}
                                onValueChange={(value) =>
                                    setSortBy(value as SortOption)
                                }
                            >
                                <SelectTrigger
                                    aria-label="Urutkan menu"
                                    className="h-12 w-full rounded-full border-amber-900/15 bg-white/90 px-4 text-stone-800 shadow-xs sm:w-52 dark:border-amber-200/15 dark:bg-[#241A13] dark:text-amber-50"
                                >
                                    <div className="flex items-center gap-2">
                                        <ArrowUpDown className="size-3.5 text-amber-800 dark:text-amber-400" />
                                        <SelectValue placeholder="Urutkan" />
                                    </div>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="default">
                                        Rekomendasi Mama
                                    </SelectItem>
                                    <SelectItem value="price-asc">
                                        Harga Terendah
                                    </SelectItem>
                                    <SelectItem value="price-desc">
                                        Harga Tertinggi
                                    </SelectItem>
                                    <SelectItem value="name-asc">
                                        Nama (A–Z)
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Category Filters */}
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                            {BAKERY_CATEGORIES.map((category) => {
                                const isActive = activeCategory === category;

                                return (
                                    <motion.div
                                        key={category}
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.96 }}
                                    >
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant={
                                                isActive ? 'default' : 'outline'
                                            }
                                            onClick={() =>
                                                setActiveCategory(category)
                                            }
                                            className={cn(
                                                'rounded-full px-4 transition-colors',
                                                isActive
                                                    ? 'bg-amber-800 text-amber-50 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400'
                                                    : 'border-amber-900/15 bg-white/75 text-stone-700 hover:bg-amber-100/70 dark:border-amber-200/15 dark:bg-[#241A13] dark:text-stone-200 dark:hover:bg-stone-800',
                                            )}
                                        >
                                            {category}
                                        </Button>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <Badge
                            variant="outline"
                            className="rounded-full border-amber-900/15 bg-white/60 px-3 py-1 text-xs text-stone-600 dark:border-amber-200/15 dark:bg-stone-900/60 dark:text-stone-300"
                        >
                            <Sparkles className="size-3 text-amber-700 dark:text-amber-400" />
                            Menampilkan {filteredProducts.length} varian
                        </Badge>
                    </div>

                    {/* Product Grid */}
                    {filteredProducts.length > 0 ? (
                        <motion.div
                            layout
                            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                        >
                            <AnimatePresence mode="popLayout">
                                {filteredProducts.map((item, index) => (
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
                            </AnimatePresence>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-12 flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-amber-900/20 bg-white/60 px-6 py-16 text-center dark:border-amber-200/15 dark:bg-[#241A13]/60"
                        >
                            <div className="flex size-14 items-center justify-center rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                                <Wheat className="size-6" />
                            </div>
                            <div>
                                <p className="font-display text-xl font-semibold text-stone-900 dark:text-amber-50">
                                    {catalog.length === 0
                                        ? 'Belum Ada Menu Tersedia'
                                        : 'Roti Tidak Ditemukan'}
                                </p>
                                <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                                    {catalog.length === 0
                                        ? 'Saat ini belum ada varian roti yang tersedia di katalog.'
                                        : search
                                          ? `Tidak ada roti yang cocok dengan pencarian "${search}".`
                                          : `Belum ada roti di kategori ${activeCategory}.`}
                                </p>
                            </div>
                            {catalog.length > 0 && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        setSearch('');
                                        setActiveCategory('Semua');
                                        setSortBy('default');
                                    }}
                                    className="rounded-full border-amber-900/20"
                                >
                                    Tampilkan Semua Roti
                                </Button>
                            )}
                        </motion.div>
                    )}

                    {/* Bottom Order Callout */}
                    <div className="mt-16 rounded-3xl border border-amber-900/12 bg-[#2A1B12] p-7 text-amber-50 shadow-xl shadow-amber-950/15 sm:p-10">
                        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                            <div>
                                <p className="text-xs font-semibold tracking-[0.18em] text-amber-400 uppercase">
                                    Siap Memesan?
                                </p>
                                <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                                    {cartCount > 0
                                        ? `${cartCount} Roti Sudah di Keranjang (${formatRupiah(totalPrice)})`
                                        : 'Ingin Pesan Banyak atau Amankan Slot Batch?'}
                                </h2>
                                <p className="mt-1.5 text-sm text-amber-100/80">
                                    Lanjutkan ke halaman Open Order untuk pilih
                                    tanggal ambil, jadwal keluar oven, dan
                                    catatan khusus pesanan Anda.
                                </p>
                            </div>

                            <Button
                                asChild
                                size="lg"
                                className="rounded-full bg-amber-500 px-7 font-semibold text-stone-950 hover:bg-amber-400"
                            >
                                <Link href="/open-order">
                                    <ShoppingBag className="size-4" />
                                    Ke Halaman Open Order
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Button>
                        </div>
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
