import { Head, Link, useForm, usePage } from '@inertiajs/react';
import {
    Calendar,
    CheckCircle2,
    Clock,
    Flame,
    MapPin,
    Minus,
    Plus,
    ShoppingBag,
    Sparkles,
    Store,
    Truck,
} from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { toast } from 'sonner';
import { useBakeryCart } from '@/components/bakery/bakery-cart-context';
import { GsapRevealTitle } from '@/components/bakery/gsap-reveal-title';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
    formatRupiah,
    normalizeBakeryProducts,
    OVEN_SCHEDULE,
    type BackendProduct,
} from '@/data/bakery-catalog';
import { cn } from '@/lib/utils';
import type { User } from '@/types';

const DELIVERY_FEE = 12000;

type OpenOrderItemPayload = {
    product_id: number;
    name: string;
    price: number;
    quantity: number;
};

type OpenOrderFormData = {
    customer_name: string;
    phone: string;
    email: string;
    pickup_date: string;
    oven_batch: string;
    delivery_method: 'pickup' | 'delivery';
    address: string;
    notes: string;
    items: OpenOrderItemPayload[];
};

type OpenOrderPageProps = {
    products?: BackendProduct[];
    product?: BackendProduct[];
    status?: string;
};

function getDefaultDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function getInitialBatchFromUrl(url: string): string {
    const queryIndex = url.indexOf('?');
    if (queryIndex === -1) {
        return OVEN_SCHEDULE[0].id;
    }

    const params = new URLSearchParams(url.slice(queryIndex + 1));
    const batch = params.get('batch');
    if (batch && OVEN_SCHEDULE.some((item) => item.id === batch)) {
        return batch;
    }

    return OVEN_SCHEDULE[0].id;
}

export default function OpenOrderPage({
    products,
    product,
    status,
}: OpenOrderPageProps) {
    const { props, url } = usePage<{ auth?: { user?: User | null } }>();
    const currentUser = props.auth?.user;
    const { items: cartItems, setItemQuantity, clearCart } = useBakeryCart();

    const catalog = useMemo(
        () => normalizeBakeryProducts(products ?? product),
        [products, product],
    );

    const quantityByProductId = useMemo(() => {
        const map = new Map<number, number>();
        for (const entry of cartItems) {
            map.set(entry.product.id, entry.quantity);
        }
        return map;
    }, [cartItems]);

    const form = useForm<OpenOrderFormData>({
        customer_name: currentUser?.name ?? '',
        phone: '',
        email: currentUser?.email ?? '',
        pickup_date: getDefaultDate(),
        oven_batch: getInitialBatchFromUrl(url),
        delivery_method: 'pickup',
        address: '',
        notes: '',
        items: [],
    });

    const selectedItemsPayload = useMemo<OpenOrderItemPayload[]>(
        () =>
            cartItems.map((entry) => ({
                product_id: entry.product.id,
                name: entry.product.name,
                price: entry.product.price,
                quantity: entry.quantity,
            })),
        [cartItems],
    );

    useEffect(() => {
        form.setData('items', selectedItemsPayload);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedItemsPayload]);

    const totalItems = useMemo(
        () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
        [cartItems],
    );

    const subtotal = useMemo(
        () =>
            cartItems.reduce(
                (sum, entry) => sum + entry.product.price * entry.quantity,
                0,
            ),
        [cartItems],
    );

    const shippingCost =
        form.data.delivery_method === 'delivery' && totalItems > 0
            ? DELIVERY_FEE
            : 0;
    const grandTotal = subtotal + shippingCost;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (cartItems.length === 0) {
            toast.error('Pilih minimal 1 roti terlebih dahulu.');
            return;
        }

        // Endpoint POST /open-order siap dihubungkan ke Route & Controller Laravel Anda.
        form.post('/open-order', {
            preserveScroll: true,
            onSuccess: () => {
                clearCart(true);
                toast.success('Pesanan Open Order berhasil dikirim!', {
                    description:
                        'Tim Dapur Roti Mama akan segera memproses pesanan Anda.',
                });
            },
        });
    };

    const activeBatch =
        OVEN_SCHEDULE.find((batch) => batch.id === form.data.oven_batch) ??
        OVEN_SCHEDULE[0];

    return (
        <>
            <Head title="Open Order — Roti Mama" />

            <section className="relative overflow-hidden py-12 sm:py-16">
                <div className="pointer-events-none absolute top-0 left-1/3 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-600/10" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <GsapRevealTitle
                            immediate
                            as="h1"
                            eyebrow="Open Order Harian"
                            lines={['Pesan Roti Hangat', 'Sesuai Jadwal Anda.']}
                            subtitle="Pilih varian roti, tentukan tanggal serta batch keluar oven, dan lengkapi data pemesan. Roti yang Anda tambahkan dari halaman Menu otomatis masuk ke sini."
                        />

                        <Badge className="w-fit rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-300">
                            <Sparkles className="size-3.5" />
                            Open Order Dibuka · Kuota Harian Tersedia
                        </Badge>
                    </div>

                    {status && (
                        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-600/20 bg-emerald-50 px-5 py-4 text-sm text-emerald-900 dark:border-emerald-400/20 dark:bg-emerald-950/40 dark:text-emerald-200">
                            <CheckCircle2 className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <span>{status}</span>
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="mt-10 grid items-start gap-8 lg:grid-cols-12"
                    >
                        {/* Left Column: Product Picker + Form Fields */}
                        <div className="flex flex-col gap-6 lg:col-span-7">
                            {/* Step 1: Select Breads */}
                            <Card className="rounded-3xl border-amber-900/12 bg-white/95 shadow-xs dark:border-amber-200/12 dark:bg-[#241A13]">
                                <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <CardTitle className="font-display text-2xl text-stone-900 dark:text-amber-50">
                                            1. Pilih Roti Pesanan
                                        </CardTitle>
                                        <Button
                                            asChild
                                            variant="ghost"
                                            size="sm"
                                            className="rounded-full text-xs text-amber-800 hover:bg-amber-100/70 dark:text-amber-300"
                                        >
                                            <Link href="/menu">
                                                Lihat Detail di Menu
                                            </Link>
                                        </Button>
                                    </div>
                                    <p className="text-sm text-stone-600 dark:text-stone-400">
                                        Atur jumlah masing-masing roti yang
                                        ingin Anda pesan.
                                    </p>
                                </CardHeader>
                                <CardContent className="flex flex-col gap-3 pt-2">
                                    {catalog.map((item) => {
                                        const qty =
                                            quantityByProductId.get(item.id) ??
                                            0;

                                        return (
                                            <div
                                                key={item.id}
                                                className={cn(
                                                    'flex items-center gap-4 rounded-2xl border p-3 transition-colors',
                                                    qty > 0
                                                        ? 'border-amber-700/40 bg-amber-50/70 dark:border-amber-400/40 dark:bg-amber-500/10'
                                                        : 'border-amber-900/10 bg-[#FAF5EE]/60 dark:border-amber-200/10 dark:bg-stone-900/40',
                                                )}
                                            >
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="size-16 shrink-0 rounded-xl object-cover"
                                                />
                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate font-semibold text-stone-900 dark:text-amber-50">
                                                        {item.name}
                                                    </p>
                                                    <p className="text-xs text-stone-500 dark:text-stone-400">
                                                        {item.category} ·{' '}
                                                        {item.weight}
                                                    </p>
                                                    <p className="mt-0.5 text-sm font-bold text-amber-800 dark:text-amber-400">
                                                        {formatRupiah(
                                                            item.price,
                                                        )}
                                                    </p>
                                                </div>

                                                <div className="flex items-center gap-1 rounded-full border border-amber-900/15 bg-white p-1 dark:border-amber-200/15 dark:bg-stone-950">
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        disabled={qty === 0}
                                                        aria-label={`Kurangi ${item.name}`}
                                                        onClick={() =>
                                                            setItemQuantity(
                                                                item,
                                                                qty - 1,
                                                            )
                                                        }
                                                        className="size-7 rounded-full"
                                                    >
                                                        <Minus className="size-3.5" />
                                                    </Button>
                                                    <span className="min-w-7 text-center text-sm font-semibold">
                                                        {qty}
                                                    </span>
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        aria-label={`Tambah ${item.name}`}
                                                        onClick={() =>
                                                            setItemQuantity(
                                                                item,
                                                                qty + 1,
                                                            )
                                                        }
                                                        className="size-7 rounded-full"
                                                    >
                                                        <Plus className="size-3.5" />
                                                    </Button>
                                                </div>
                                            </div>
                                        );
                                    })}

                                    {form.errors.items && (
                                        <p className="text-sm text-red-600 dark:text-red-400">
                                            {form.errors.items}
                                        </p>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Step 2: Schedule & Method */}
                            <Card className="rounded-3xl border-amber-900/12 bg-white/95 shadow-xs dark:border-amber-200/12 dark:bg-[#241A13]">
                                <CardHeader className="pb-2">
                                    <CardTitle className="font-display text-2xl text-stone-900 dark:text-amber-50">
                                        2. Jadwal Oven &amp; Pengambilan
                                    </CardTitle>
                                    <p className="text-sm text-stone-600 dark:text-stone-400">
                                        Tentukan kapan pesanan Anda ingin
                                        dipanggang dan bagaimana cara
                                        penerimaannya.
                                    </p>
                                </CardHeader>
                                <CardContent className="flex flex-col gap-5 pt-2">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="flex flex-col gap-2">
                                            <Label htmlFor="pickup_date">
                                                Tanggal Pengambilan / Kirim
                                            </Label>
                                            <div className="relative">
                                                <Calendar className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400" />
                                                <Input
                                                    id="pickup_date"
                                                    type="date"
                                                    min={getDefaultDate()}
                                                    value={
                                                        form.data.pickup_date
                                                    }
                                                    onChange={(e) =>
                                                        form.setData(
                                                            'pickup_date',
                                                            e.target.value,
                                                        )
                                                    }
                                                    required
                                                    className="h-11 rounded-xl border-amber-900/15 bg-[#FAF5EE]/60 pl-10 dark:border-amber-200/15 dark:bg-stone-900/60"
                                                />
                                            </div>
                                            {form.errors.pickup_date && (
                                                <p className="text-xs text-red-600">
                                                    {form.errors.pickup_date}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <Label>Metode Penerimaan</Label>
                                            <div className="grid grid-cols-2 gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        form.setData(
                                                            'delivery_method',
                                                            'pickup',
                                                        )
                                                    }
                                                    className={cn(
                                                        'flex h-11 items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-colors',
                                                        form.data
                                                            .delivery_method ===
                                                            'pickup'
                                                            ? 'border-amber-800 bg-amber-800 text-amber-50 dark:border-amber-500 dark:bg-amber-500 dark:text-stone-950'
                                                            : 'border-amber-900/15 bg-[#FAF5EE]/60 text-stone-700 hover:bg-amber-100/60 dark:border-amber-200/15 dark:bg-stone-900/60 dark:text-stone-200',
                                                    )}
                                                >
                                                    <Store className="size-4" />
                                                    Ambil Toko
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        form.setData(
                                                            'delivery_method',
                                                            'delivery',
                                                        )
                                                    }
                                                    className={cn(
                                                        'flex h-11 items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-colors',
                                                        form.data
                                                            .delivery_method ===
                                                            'delivery'
                                                            ? 'border-amber-800 bg-amber-800 text-amber-50 dark:border-amber-500 dark:bg-amber-500 dark:text-stone-950'
                                                            : 'border-amber-900/15 bg-[#FAF5EE]/60 text-stone-700 hover:bg-amber-100/60 dark:border-amber-200/15 dark:bg-stone-900/60 dark:text-stone-200',
                                                    )}
                                                >
                                                    <Truck className="size-4" />
                                                    Kurir Lokal
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Batch Selector */}
                                    <div className="flex flex-col gap-2">
                                        <Label>Pilih Batch Keluar Oven</Label>
                                        <div className="grid gap-3 sm:grid-cols-3">
                                            {OVEN_SCHEDULE.map((batch) => {
                                                const active =
                                                    form.data.oven_batch ===
                                                    batch.id;

                                                return (
                                                    <button
                                                        key={batch.id}
                                                        type="button"
                                                        onClick={() =>
                                                            form.setData(
                                                                'oven_batch',
                                                                batch.id,
                                                            )
                                                        }
                                                        className={cn(
                                                            'flex flex-col items-start gap-1 rounded-2xl border p-3.5 text-left transition-all',
                                                            active
                                                                ? 'border-amber-800 bg-amber-100/80 ring-2 ring-amber-800/20 dark:border-amber-400 dark:bg-amber-500/15 dark:ring-amber-400/20'
                                                                : 'border-amber-900/12 bg-[#FAF5EE]/60 hover:border-amber-700/30 dark:border-amber-200/12 dark:bg-stone-900/50',
                                                        )}
                                                    >
                                                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 dark:text-amber-400">
                                                            <Flame className="size-3.5" />
                                                            {batch.label}
                                                        </span>
                                                        <span className="text-sm font-bold text-stone-900 dark:text-amber-50">
                                                            {batch.time}
                                                        </span>
                                                        <span className="text-xs text-stone-600 dark:text-stone-400">
                                                            {batch.title}
                                                        </span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                        {form.errors.oven_batch && (
                                            <p className="text-xs text-red-600">
                                                {form.errors.oven_batch}
                                            </p>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Step 3: Customer Information */}
                            <Card className="rounded-3xl border-amber-900/12 bg-white/95 shadow-xs dark:border-amber-200/12 dark:bg-[#241A13]">
                                <CardHeader className="pb-2">
                                    <CardTitle className="font-display text-2xl text-stone-900 dark:text-amber-50">
                                        3. Data Pemesan
                                    </CardTitle>
                                    <p className="text-sm text-stone-600 dark:text-stone-400">
                                        Kami akan menghubungi Anda lewat
                                        WhatsApp saat pesanan siap diambil atau
                                        dikirim.
                                    </p>
                                </CardHeader>
                                <CardContent className="flex flex-col gap-4 pt-2">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="flex flex-col gap-2">
                                            <Label htmlFor="customer_name">
                                                Nama Lengkap
                                            </Label>
                                            <Input
                                                id="customer_name"
                                                value={form.data.customer_name}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'customer_name',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Contoh: Nadia Kusuma"
                                                required
                                                className="h-11 rounded-xl border-amber-900/15 bg-[#FAF5EE]/60 dark:border-amber-200/15 dark:bg-stone-900/60"
                                            />
                                            {form.errors.customer_name && (
                                                <p className="text-xs text-red-600">
                                                    {form.errors.customer_name}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <Label htmlFor="phone">
                                                Nomor WhatsApp
                                            </Label>
                                            <Input
                                                id="phone"
                                                type="tel"
                                                value={form.data.phone}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'phone',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="0812-xxxx-xxxx"
                                                required
                                                className="h-11 rounded-xl border-amber-900/15 bg-[#FAF5EE]/60 dark:border-amber-200/15 dark:bg-stone-900/60"
                                            />
                                            {form.errors.phone && (
                                                <p className="text-xs text-red-600">
                                                    {form.errors.phone}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <Label htmlFor="email">
                                            Email (Opsional)
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={form.data.email}
                                            onChange={(e) =>
                                                form.setData(
                                                    'email',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="nama@email.com"
                                            className="h-11 rounded-xl border-amber-900/15 bg-[#FAF5EE]/60 dark:border-amber-200/15 dark:bg-stone-900/60"
                                        />
                                        {form.errors.email && (
                                            <p className="text-xs text-red-600">
                                                {form.errors.email}
                                            </p>
                                        )}
                                    </div>

                                    {form.data.delivery_method ===
                                        'delivery' && (
                                        <div className="flex flex-col gap-2">
                                            <Label htmlFor="address">
                                                Alamat Pengiriman Lengkap
                                            </Label>
                                            <textarea
                                                id="address"
                                                rows={3}
                                                value={form.data.address}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'address',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nama jalan, nomor rumah/gedung, patokan lokasi..."
                                                required
                                                className="w-full rounded-xl border border-amber-900/15 bg-[#FAF5EE]/60 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 focus:outline-none dark:border-amber-200/15 dark:bg-stone-900/60 dark:text-amber-50"
                                            />
                                            {form.errors.address && (
                                                <p className="text-xs text-red-600">
                                                    {form.errors.address}
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    <div className="flex flex-col gap-2">
                                        <Label htmlFor="notes">
                                            Catatan Tambahan (Opsional)
                                        </Label>
                                        <textarea
                                            id="notes"
                                            rows={3}
                                            value={form.data.notes}
                                            onChange={(e) =>
                                                form.setData(
                                                    'notes',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Contoh: Roti tawar minta dipotong tebal, pisahkan kotak untuk hantaran..."
                                            className="w-full rounded-xl border border-amber-900/15 bg-[#FAF5EE]/60 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 focus:outline-none dark:border-amber-200/15 dark:bg-stone-900/60 dark:text-amber-50"
                                        />
                                        {form.errors.notes && (
                                            <p className="text-xs text-red-600">
                                                {form.errors.notes}
                                            </p>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right Column: Sticky Order Summary */}
                        <div className="lg:sticky lg:top-28 lg:col-span-5">
                            <Card className="rounded-3xl border-amber-900/15 bg-white/95 shadow-lg shadow-amber-950/8 dark:border-amber-200/15 dark:bg-[#241A13]">
                                <CardHeader className="pb-3">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="font-display text-2xl text-stone-900 dark:text-amber-50">
                                            Ringkasan Pesanan
                                        </CardTitle>
                                        <Badge className="rounded-full bg-amber-800 text-amber-50 dark:bg-amber-500 dark:text-stone-950">
                                            {totalItems} roti
                                        </Badge>
                                    </div>
                                </CardHeader>

                                <CardContent className="flex flex-col gap-4">
                                    <div className="rounded-2xl bg-[#FAF5EE] p-4 text-xs text-stone-700 dark:bg-stone-900/70 dark:text-stone-300">
                                        <div className="flex items-center gap-2 font-semibold text-amber-900 dark:text-amber-300">
                                            <Clock className="size-3.5" />
                                            {activeBatch.label} (
                                            {activeBatch.time})
                                        </div>
                                        <p className="mt-1 flex items-center gap-2">
                                            <Calendar className="size-3.5 text-stone-400" />
                                            Tanggal:{' '}
                                            {form.data.pickup_date || '-'}
                                        </p>
                                        <p className="mt-1 flex items-center gap-2">
                                            <MapPin className="size-3.5 text-stone-400" />
                                            {form.data.delivery_method ===
                                            'pickup'
                                                ? 'Ambil di Toko Roti Mama'
                                                : 'Diantar Kurir Lokal'}
                                        </p>
                                    </div>

                                    {cartItems.length === 0 ? (
                                        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-amber-900/20 px-4 py-8 text-center dark:border-amber-200/20">
                                            <ShoppingBag className="size-7 text-amber-800/60 dark:text-amber-400/60" />
                                            <p className="text-sm font-medium text-stone-800 dark:text-amber-50">
                                                Belum ada roti dipilih
                                            </p>
                                            <p className="text-xs text-stone-500 dark:text-stone-400">
                                                Tekan tombol + pada daftar roti
                                                di sebelah kiri untuk mulai
                                                memesan.
                                            </p>
                                        </div>
                                    ) : (
                                        <ul className="flex flex-col gap-2.5 text-sm">
                                            {cartItems.map(
                                                ({ product: item, quantity }) => (
                                                    <li
                                                        key={item.id}
                                                        className="flex items-center justify-between gap-3"
                                                    >
                                                        <span className="truncate text-stone-700 dark:text-stone-200">
                                                            {quantity}x{' '}
                                                            {item.name}
                                                        </span>
                                                        <span className="shrink-0 font-semibold text-stone-900 dark:text-amber-50">
                                                            {formatRupiah(
                                                                item.price *
                                                                    quantity,
                                                            )}
                                                        </span>
                                                    </li>
                                                ),
                                            )}
                                        </ul>
                                    )}

                                    <Separator className="bg-amber-900/10 dark:bg-amber-200/10" />

                                    <div className="flex flex-col gap-2 text-sm">
                                        <div className="flex justify-between text-stone-600 dark:text-stone-400">
                                            <span>Subtotal Roti</span>
                                            <span>
                                                {formatRupiah(subtotal)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-stone-600 dark:text-stone-400">
                                            <span>Estimasi Ongkir</span>
                                            <span>
                                                {shippingCost === 0
                                                    ? 'Gratis'
                                                    : formatRupiah(
                                                          shippingCost,
                                                      )}
                                            </span>
                                        </div>
                                        <div className="mt-1 flex justify-between text-base font-bold text-stone-900 dark:text-amber-50">
                                            <span>Total Estimasi</span>
                                            <span className="text-lg text-amber-900 dark:text-amber-300">
                                                {formatRupiah(grandTotal)}
                                            </span>
                                        </div>
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        disabled={
                                            form.processing ||
                                            cartItems.length === 0
                                        }
                                        className="mt-2 h-12 w-full rounded-full bg-amber-800 text-base font-semibold text-amber-50 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                                    >
                                        {form.processing
                                            ? 'Mengirim Pesanan...'
                                            : 'Kirim Pesanan Open Order'}
                                    </Button>

                                    <p className="text-center text-xs text-stone-500 dark:text-stone-400">
                                        Pembayaran dilakukan setelah konfirmasi
                                        ketersediaan batch oleh Dapur Roti Mama.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </form>
                </div>
            </section>
        </>
    );
}
