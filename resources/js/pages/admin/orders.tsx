import { Head, router } from '@inertiajs/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    Calendar,
    CheckCircle2,
    ChefHat,
    Clock,
    Flame,
    Inbox,
    MapPin,
    MessageSquare,
    Phone,
    Search,
    Send,
    Store,
    Truck,
    X,
    XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { GsapRevealTitle } from '@/components/bakery/gsap-reveal-title';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { formatRupiah } from '@/data/bakery-catalog';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export type AdminOrderStatus =
    | 'pending'
    | 'confirmed'
    | 'delivering'
    | 'completed'
    | 'cancelled';

export type AdminOrderItem = {
    id?: number;
    product_id?: number;
    name: string;
    price: number;
    quantity: number;
};

export type AdminOrder = {
    id: number;
    order_code?: string;
    customer_name: string;
    phone: string;
    email?: string | null;
    pickup_date: string;
    oven_batch: string;
    delivery_method: 'pickup' | 'delivery';
    address?: string | null;
    notes?: string | null;
    status: AdminOrderStatus;
    total_price: number;
    created_at?: string;
    items: AdminOrderItem[];
};

type AdminOrdersPageProps = {
    orders?: AdminOrder[];
    status?: string;
};

const PREVIEW_ORDERS: AdminOrder[] = [
    {
        id: 1,
        order_code: 'RM-2026-001',
        customer_name: 'Nadia Kusuma',
        phone: '081234567890',
        email: 'nadia@example.com',
        pickup_date: '2026-12-19',
        oven_batch: 'morning',
        delivery_method: 'delivery',
        address: 'Jl. Gandaria Tengah III No. 12, Kebayoran Baru',
        notes: 'Roti tawar minta dipotong tebal ya, Ma.',
        status: 'pending',
        total_price: 52000,
        created_at: 'Baru saja · 07:12 WIB',
        items: [
            { name: 'Roti Cokelat', price: 8000, quantity: 2 },
            { name: 'Roti Keju', price: 9000, quantity: 1 },
            { name: 'Roti Tawar', price: 15000, quantity: 1 },
        ],
    },
    {
        id: 2,
        order_code: 'RM-2026-002',
        customer_name: 'Bima Pratama',
        phone: '081398765432',
        email: 'bima@example.com',
        pickup_date: '2026-12-19',
        oven_batch: 'midday',
        delivery_method: 'delivery',
        address: 'Menara Senopati Lt. 7, Jl. Senopati No. 45',
        notes: 'Untuk rapat kantor jam 11.00, tolong dikemas rapi.',
        status: 'confirmed',
        total_price: 72000,
        created_at: '25 menit lalu · 06:48 WIB',
        items: [
            { name: 'Croissant Mentega Emas', price: 18000, quantity: 2 },
            { name: 'Roti Abon Sapi Wijen', price: 12000, quantity: 2 },
        ],
    },
    {
        id: 3,
        order_code: 'RM-2026-003',
        customer_name: 'Ibu Ratna Sari',
        phone: '081122334455',
        email: 'ratna@example.com',
        pickup_date: '2026-12-19',
        oven_batch: 'afternoon',
        delivery_method: 'pickup',
        address: null,
        notes: 'Diambil jam 15.15 langsung di toko.',
        status: 'delivering',
        total_price: 48000,
        created_at: '1 jam lalu · 06:10 WIB',
        items: [{ name: 'Roti Sobek Susu Mama', price: 24000, quantity: 2 }],
    },
    {
        id: 4,
        order_code: 'RM-2026-004',
        customer_name: 'Dimas Arya',
        phone: '085611223344',
        email: null,
        pickup_date: '2026-12-18',
        oven_batch: 'morning',
        delivery_method: 'pickup',
        address: null,
        notes: null,
        status: 'completed',
        total_price: 25000,
        created_at: 'Kemarin · 08:20 WIB',
        items: [
            { name: 'Roti Cokelat', price: 8000, quantity: 2 },
            { name: 'Roti Keju', price: 9000, quantity: 1 },
        ],
    },
];

const STATUS_CONFIG: Record<
    AdminOrderStatus,
    {
        label: string;
        badgeClass: string;
        icon: typeof Inbox;
    }
> = {
    pending: {
        label: 'Pesanan Masuk',
        badgeClass:
            'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300',
        icon: Inbox,
    },
    confirmed: {
        label: 'Sedang Diproses',
        badgeClass:
            'bg-blue-100 text-blue-900 dark:bg-blue-500/20 dark:text-blue-300',
        icon: ChefHat,
    },
    delivering: {
        label: 'Pesanan Diantar',
        badgeClass:
            'bg-purple-100 text-purple-900 dark:bg-purple-500/20 dark:text-purple-300',
        icon: Truck,
    },
    completed: {
        label: 'Selesai',
        badgeClass:
            'bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-300',
        icon: CheckCircle2,
    },
    cancelled: {
        label: 'Dibatalkan',
        badgeClass:
            'bg-red-100 text-red-900 dark:bg-red-500/20 dark:text-red-300',
        icon: XCircle,
    },
};

const BATCH_LABELS: Record<string, string> = {
    morning: 'Batch Pagi · 06:30 WIB',
    midday: 'Batch Siang · 10:00 WIB',
    afternoon: 'Batch Sore · 15:00 WIB',
};

type FilterTab = 'all' | AdminOrderStatus;

const FILTER_TABS: Array<{ key: FilterTab; label: string }> = [
    { key: 'all', label: 'Semua' },
    { key: 'pending', label: 'Pesanan Masuk' },
    { key: 'confirmed', label: 'Diproses' },
    { key: 'delivering', label: 'Diantar' },
    { key: 'completed', label: 'Selesai' },
    { key: 'cancelled', label: 'Dibatalkan' },
];

function formatWhatsappLink(phone: string): string {
    const digits = phone.replace(/\D/g, '');
    if (digits.startsWith('0')) {
        return `https://wa.me/62${digits.slice(1)}`;
    }
    return `https://wa.me/${digits}`;
}

export default function AdminOrdersPage({
    orders,
    status,
}: AdminOrdersPageProps) {
    const pageRef = useRef<HTMLDivElement | null>(null);
    const isPreviewMode = orders === undefined;
    const [previewOrders, setPreviewOrders] =
        useState<AdminOrder[]>(PREVIEW_ORDERS);
    const [activeTab, setActiveTab] = useState<FilterTab>('all');
    const [batchFilter, setBatchFilter] = useState<string>('all');
    const [search, setSearch] = useState('');
    const [updatingOrderId, setUpdatingOrderId] = useState<number | null>(null);

    const activeOrders = isPreviewMode ? previewOrders : orders;

    useEffect(() => {
        const container = pageRef.current;
        if (!container) {
            return;
        }

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        if (prefersReducedMotion) {
            return;
        }

        const ctx = gsap.context(() => {
            const headerBadge = container.querySelector('[data-admin-badge]');
            const kpiCards = container.querySelectorAll('[data-admin-kpi]');
            const filterBar = container.querySelector('[data-admin-filters]');
            const ambientGlow = container.querySelector('[data-admin-glow]');

            if (headerBadge) {
                gsap.from(headerBadge, {
                    y: 16,
                    opacity: 0,
                    scale: 0.94,
                    duration: 0.55,
                    delay: 0.25,
                    ease: 'power3.out',
                });
            }

            if (kpiCards.length > 0) {
                gsap.from(kpiCards, {
                    y: 26,
                    opacity: 0,
                    scale: 0.96,
                    duration: 0.65,
                    stagger: 0.09,
                    delay: 0.2,
                    ease: 'power3.out',
                    clearProps: 'transform',
                });
            }

            if (filterBar) {
                gsap.from(filterBar, {
                    y: 22,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: filterBar,
                        start: 'top 92%',
                        once: true,
                    },
                });
            }

            if (ambientGlow) {
                gsap.to(ambientGlow, {
                    yPercent: 25,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: container,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }
        }, container);

        return () => ctx.revert();
    }, []);

    const counts = useMemo(() => {
        const result: Record<FilterTab, number> = {
            all: activeOrders.length,
            pending: 0,
            confirmed: 0,
            delivering: 0,
            completed: 0,
            cancelled: 0,
        };

        for (const order of activeOrders) {
            if (order.status in result) {
                result[order.status] += 1;
            }
        }

        return result;
    }, [activeOrders]);

    const totalRevenue = useMemo(
        () =>
            activeOrders
                .filter((order) => order.status !== 'cancelled')
                .reduce((sum, order) => sum + order.total_price, 0),
        [activeOrders],
    );

    const filteredOrders = useMemo(() => {
        const query = search.trim().toLowerCase();

        return activeOrders.filter((order) => {
            const matchesTab =
                activeTab === 'all' || order.status === activeTab;
            const matchesBatch =
                batchFilter === 'all' || order.oven_batch === batchFilter;
            const matchesQuery =
                query.length === 0 ||
                order.customer_name.toLowerCase().includes(query) ||
                order.phone.toLowerCase().includes(query) ||
                (order.order_code ?? `#${order.id}`)
                    .toLowerCase()
                    .includes(query) ||
                order.items.some((item) =>
                    item.name.toLowerCase().includes(query),
                );

            return matchesTab && matchesBatch && matchesQuery;
        });
    }, [activeOrders, activeTab, batchFilter, search]);

    const handleUpdateStatus = (
        order: AdminOrder,
        nextStatus: AdminOrderStatus,
    ) => {
        const statusMessages: Record<AdminOrderStatus, string> = {
            pending: 'Pesanan dikembalikan ke daftar masuk.',
            confirmed: `Pesanan ${order.customer_name} disubmit & mulai diproses di dapur!`,
            delivering: `Status diubah: Pesanan ${order.customer_name} sedang diantar!`,
            completed: `Pesanan ${order.customer_name} ditandai selesai.`,
            cancelled: `Pesanan ${order.customer_name} dibatalkan.`,
        };

        if (isPreviewMode) {
            setPreviewOrders((prev) =>
                prev.map((entry) =>
                    entry.id === order.id
                        ? { ...entry, status: nextStatus }
                        : entry,
                ),
            );
            toast.success(statusMessages[nextStatus], {
                description:
                    'Mode Preview UI — nanti akan mengirim PATCH /admin/orders/' +
                    order.id +
                    '/status',
            });
            return;
        }

        setUpdatingOrderId(order.id);
        router.patch(
            `/admin/orders/${order.id}/status`,
            { status: nextStatus },
            {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(statusMessages[nextStatus]);
                },
                onFinish: () => {
                    setUpdatingOrderId(null);
                },
            },
        );
    };

    const summaryCards = [
        {
            key: 'pending' as const,
            title: 'Pesanan Masuk',
            value: counts.pending,
            hint: 'Perlu disubmit admin',
            icon: Inbox,
            accent: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
        },
        {
            key: 'confirmed' as const,
            title: 'Sedang Diproses',
            value: counts.confirmed,
            hint: 'Sedang disiapkan / dipanggang',
            icon: ChefHat,
            accent: 'bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300',
        },
        {
            key: 'delivering' as const,
            title: 'Pesanan Diantar',
            value: counts.delivering,
            hint: 'Dalam pengantaran / siap ambil',
            icon: Truck,
            accent: 'bg-purple-100 text-purple-800 dark:bg-purple-500/20 dark:text-purple-300',
        },
        {
            key: 'completed' as const,
            title: 'Total Omzet Aktif',
            value: formatRupiah(totalRevenue),
            hint: `${counts.completed} pesanan selesai`,
            icon: CheckCircle2,
            accent: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
        },
    ];

    return (
        <>
            <Head title="Admin Pesanan — Roti Mama" />

            <div
                ref={pageRef}
                className="relative mx-auto flex max-w-6xl flex-col gap-6"
            >
                {/* Warm Ambient Parallax Glow */}
                <div
                    data-admin-glow
                    className="pointer-events-none absolute -top-12 right-0 -z-0 h-72 w-[34rem] rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-600/10"
                />

                {/* Page Header with GSAP Reveal Title */}
                <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <GsapRevealTitle
                        immediate
                        as="h1"
                        eyebrow="Dapur Admin Roti Mama"
                        lines={['Kelola Pesanan Pembeli']}
                        subtitle="Terima pesanan yang masuk, proses di oven, lalu klik Pesanan Diantar saat roti sudah siap dikirim."
                        headingClassName="text-3xl sm:text-4xl"
                        subtitleClassName="text-sm sm:text-base"
                    />

                    {counts.pending > 0 && (
                        <motion.div
                            data-admin-badge
                            whileHover={{ scale: 1.04 }}
                            className="w-fit"
                        >
                            <Badge className="rounded-full bg-amber-800 px-3.5 py-1.5 text-xs font-semibold text-amber-50 shadow-sm hover:bg-amber-800 dark:bg-amber-500 dark:text-stone-950">
                                <Flame className="size-3.5" />
                                {counts.pending} pesanan menunggu konfirmasi
                            </Badge>
                        </motion.div>
                    )}
                </div>

                {/* Preview Mode Info Banner */}
                {isPreviewMode && (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.15 }}
                        className="relative z-10 flex flex-col justify-between gap-3 rounded-2xl border border-amber-700/25 bg-amber-100/70 px-5 py-3.5 text-sm text-amber-950 sm:flex-row sm:items-center dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-200"
                    >
                        <p>
                            <span className="font-semibold">
                                Mode Preview UI:
                            </span>{' '}
                            Menampilkan data contoh agar Anda bisa mencoba
                            tombol submit &amp; pengantaran. Begitu{' '}
                            <code className="rounded bg-amber-900/10 px-1.5 py-0.5 text-xs dark:bg-amber-400/15">
                                AdminOrderController
                            </code>{' '}
                            mengirim prop{' '}
                            <code className="rounded bg-amber-900/10 px-1.5 py-0.5 text-xs dark:bg-amber-400/15">
                                orders
                            </code>
                            , halaman ini otomatis memakai data database asli.
                        </p>
                    </motion.div>
                )}

                {status && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative z-10 flex items-center gap-3 rounded-2xl border border-emerald-600/20 bg-emerald-50 px-5 py-3.5 text-sm text-emerald-900 dark:border-emerald-400/20 dark:bg-emerald-950/40 dark:text-emerald-200"
                    >
                        <CheckCircle2 className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{status}</span>
                    </motion.div>
                )}

                {/* 4 KPI Summary Cards with GSAP Stagger + Motion Hover */}
                <div className="relative z-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {summaryCards.map((card) => {
                        const Icon = card.icon;
                        const isSelected = activeTab === card.key;

                        return (
                            <motion.button
                                key={card.title}
                                data-admin-kpi
                                type="button"
                                whileHover={{
                                    y: -6,
                                    transition: {
                                        type: 'spring',
                                        stiffness: 320,
                                        damping: 22,
                                    },
                                }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() =>
                                    setActiveTab(
                                        isSelected ? 'all' : card.key,
                                    )
                                }
                                className="group text-left focus:outline-none"
                            >
                                <Card
                                    className={cn(
                                        'h-full rounded-2xl border bg-white/95 py-5 shadow-xs transition-shadow duration-300 group-hover:shadow-xl group-hover:shadow-amber-950/10 dark:bg-[#241A13] dark:group-hover:shadow-black/35',
                                        isSelected
                                            ? 'border-amber-800 ring-2 ring-amber-800/20 dark:border-amber-400 dark:ring-amber-400/20'
                                            : 'border-amber-900/12 group-hover:border-amber-700/35 dark:border-amber-200/12 dark:group-hover:border-amber-400/35',
                                    )}
                                >
                                    <CardContent className="flex items-start justify-between gap-3 px-5">
                                        <div>
                                            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                                                {card.title}
                                            </p>
                                            <p className="mt-1.5 font-display text-2xl font-bold text-stone-900 dark:text-amber-50">
                                                {card.value}
                                            </p>
                                            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                                {card.hint}
                                            </p>
                                        </div>
                                        <span
                                            className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${card.accent}`}
                                        >
                                            <Icon className="size-5" />
                                        </span>
                                    </CardContent>
                                </Card>
                            </motion.button>
                        );
                    })}
                </div>

                {/* Filters & Search Bar with GSAP ScrollTrigger */}
                <div
                    data-admin-filters
                    className="relative z-10 flex flex-col gap-4 rounded-2xl border border-amber-900/12 bg-white/90 p-4 shadow-xs backdrop-blur-xs dark:border-amber-200/12 dark:bg-[#241A13]"
                >
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        {/* Status Filter Pills */}
                        <div className="flex flex-wrap items-center gap-1.5">
                            {FILTER_TABS.map((tab) => {
                                const active = activeTab === tab.key;

                                return (
                                    <motion.div
                                        key={tab.key}
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.96 }}
                                    >
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant={
                                                active ? 'default' : 'ghost'
                                            }
                                            onClick={() =>
                                                setActiveTab(tab.key)
                                            }
                                            className={cn(
                                                'rounded-full px-3.5 text-xs transition-colors',
                                                active
                                                    ? 'bg-amber-800 text-amber-50 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950'
                                                    : 'text-stone-600 hover:bg-amber-900/8 dark:text-stone-300',
                                            )}
                                        >
                                            {tab.label}
                                            <span
                                                className={cn(
                                                    'ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold',
                                                    active
                                                        ? 'bg-white/20 text-inherit'
                                                        : 'bg-stone-200/80 text-stone-700 dark:bg-stone-800 dark:text-stone-300',
                                                )}
                                            >
                                                {counts[tab.key]}
                                            </span>
                                        </Button>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Search Input */}
                        <div className="relative w-full md:w-72">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400" />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama, WA, kode, roti..."
                                aria-label="Cari pesanan"
                                className="h-10 rounded-full border-amber-900/15 bg-[#FAF5EE]/70 pr-9 pl-10 text-sm dark:border-amber-200/15 dark:bg-stone-900/60"
                            />
                            {search.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() => setSearch('')}
                                    aria-label="Hapus pencarian"
                                    className="absolute top-1/2 right-3 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                                >
                                    <X className="size-4" />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Batch Quick Filter */}
                    <div className="flex flex-wrap items-center gap-2 border-t border-amber-900/10 pt-3 text-xs dark:border-amber-200/10">
                        <span className="font-medium text-stone-500 dark:text-stone-400">
                            Filter Batch Oven:
                        </span>
                        {[
                            { id: 'all', label: 'Semua Batch' },
                            { id: 'morning', label: 'Pagi (06:30)' },
                            { id: 'midday', label: 'Siang (10:00)' },
                            { id: 'afternoon', label: 'Sore (15:00)' },
                        ].map((batch) => (
                            <motion.button
                                key={batch.id}
                                type="button"
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setBatchFilter(batch.id)}
                                className={cn(
                                    'rounded-full px-3 py-1 font-medium transition-colors',
                                    batchFilter === batch.id
                                        ? 'bg-stone-900 text-amber-50 dark:bg-amber-400 dark:text-stone-950'
                                        : 'bg-[#FAF5EE] text-stone-700 hover:bg-amber-100 dark:bg-stone-900 dark:text-stone-300',
                                )}
                            >
                                {batch.label}
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Order Cards List with Motion Layout + Hover */}
                {filteredOrders.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 18, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.4 }}
                        className="relative z-10"
                    >
                        <Card className="rounded-3xl border-dashed border-amber-900/20 bg-white/70 py-14 text-center dark:border-amber-200/20 dark:bg-[#241A13]/70">
                            <CardContent className="flex flex-col items-center gap-3">
                                <span className="flex size-14 items-center justify-center rounded-full bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                                    <Inbox className="size-6" />
                                </span>
                                <p className="font-display text-xl font-semibold text-stone-900 dark:text-amber-50">
                                    Belum Ada Pesanan di Kategori Ini
                                </p>
                                <p className="max-w-md text-sm text-stone-600 dark:text-stone-400">
                                    Pesanan baru yang dikirim pembeli dari
                                    halaman Open Order akan langsung muncul di
                                    sini.
                                </p>
                                {(activeTab !== 'all' ||
                                    batchFilter !== 'all' ||
                                    search.length > 0) && (
                                    <motion.div
                                        whileHover={{ scale: 1.04 }}
                                        whileTap={{ scale: 0.96 }}
                                    >
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => {
                                                setActiveTab('all');
                                                setBatchFilter('all');
                                                setSearch('');
                                            }}
                                            className="mt-1 rounded-full"
                                        >
                                            Reset Filter
                                        </Button>
                                    </motion.div>
                                )}
                            </CardContent>
                        </Card>
                    </motion.div>
                ) : (
                    <motion.div
                        layout
                        className="relative z-10 flex flex-col gap-4"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredOrders.map((order, index) => {
                                const config =
                                    STATUS_CONFIG[order.status] ??
                                    STATUS_CONFIG.pending;
                                const StatusIcon = config.icon;
                                const isUpdating = updatingOrderId === order.id;

                                return (
                                    <motion.div
                                        key={order.id}
                                        layout
                                        initial={{
                                            opacity: 0,
                                            y: 28,
                                            scale: 0.98,
                                        }}
                                        whileInView={{
                                            opacity: 1,
                                            y: 0,
                                            scale: 1,
                                        }}
                                        viewport={{ once: true, amount: 0.12 }}
                                        exit={{
                                            opacity: 0,
                                            y: -14,
                                            scale: 0.97,
                                        }}
                                        transition={{
                                            duration: 0.45,
                                            delay: Math.min(index * 0.06, 0.24),
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        whileHover={{
                                            y: -5,
                                            transition: {
                                                type: 'spring',
                                                stiffness: 300,
                                                damping: 24,
                                            },
                                        }}
                                    >
                                        <Card className="overflow-hidden rounded-3xl border-amber-900/12 bg-white/95 py-0 shadow-xs transition-all duration-300 hover:border-amber-700/35 hover:shadow-xl hover:shadow-amber-950/10 dark:border-amber-200/12 dark:bg-[#241A13] dark:hover:border-amber-400/30 dark:hover:shadow-black/35">
                                            <CardContent className="p-5 sm:p-6">
                                                {/* Card Top Header */}
                                                <div className="flex flex-wrap items-start justify-between gap-3">
                                                    <div className="flex flex-wrap items-center gap-2.5">
                                                        <span className="font-mono text-xs font-bold text-amber-900 dark:text-amber-300">
                                                            {order.order_code ??
                                                                `#RM-${String(order.id).padStart(3, '0')}`}
                                                        </span>
                                                        <motion.div
                                                            key={`${order.id}-${order.status}`}
                                                            initial={{
                                                                scale: 0.85,
                                                                opacity: 0,
                                                            }}
                                                            animate={{
                                                                scale: 1,
                                                                opacity: 1,
                                                            }}
                                                            transition={{
                                                                type: 'spring',
                                                                stiffness: 380,
                                                                damping: 22,
                                                            }}
                                                        >
                                                            <Badge
                                                                className={cn(
                                                                    'rounded-full border-0 px-3 py-1 text-xs font-semibold',
                                                                    config.badgeClass,
                                                                )}
                                                            >
                                                                <StatusIcon className="size-3.5" />
                                                                {config.label}
                                                            </Badge>
                                                        </motion.div>
                                                        {order.created_at && (
                                                            <span className="text-xs text-stone-500 dark:text-stone-400">
                                                                {
                                                                    order.created_at
                                                                }
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="text-right">
                                                        <p className="text-xs text-stone-500 dark:text-stone-400">
                                                            Total Pesanan
                                                        </p>
                                                        <p className="font-display text-xl font-bold text-amber-900 dark:text-amber-300">
                                                            {formatRupiah(
                                                                order.total_price,
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>

                                                <Separator className="my-4 bg-amber-900/10 dark:bg-amber-200/10" />

                                                {/* Card Body: 2 columns */}
                                                <div className="grid gap-5 lg:grid-cols-12">
                                                    {/* Left: Customer & Delivery Info */}
                                                    <div className="flex flex-col gap-3 lg:col-span-6">
                                                        <div>
                                                            <p className="text-lg font-semibold text-stone-900 dark:text-amber-50">
                                                                {
                                                                    order.customer_name
                                                                }
                                                            </p>
                                                            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-stone-600 dark:text-stone-300">
                                                                <a
                                                                    href={formatWhatsappLink(
                                                                        order.phone,
                                                                    )}
                                                                    target="_blank"
                                                                    rel="noreferrer"
                                                                    className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                                                                >
                                                                    <Phone className="size-3.5" />
                                                                    {
                                                                        order.phone
                                                                    }{' '}
                                                                    (Chat WA)
                                                                </a>
                                                                {order.email && (
                                                                    <span>
                                                                        ·{' '}
                                                                        {
                                                                            order.email
                                                                        }
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="flex flex-wrap gap-2 text-xs">
                                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EE] px-3 py-1 text-stone-700 dark:bg-stone-900 dark:text-stone-200">
                                                                <Calendar className="size-3.5 text-amber-800 dark:text-amber-400" />
                                                                {
                                                                    order.pickup_date
                                                                }
                                                            </span>
                                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EE] px-3 py-1 text-stone-700 dark:bg-stone-900 dark:text-stone-200">
                                                                <Clock className="size-3.5 text-amber-800 dark:text-amber-400" />
                                                                {BATCH_LABELS[
                                                                    order
                                                                        .oven_batch
                                                                ] ??
                                                                    order.oven_batch}
                                                            </span>
                                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EE] px-3 py-1 font-medium text-stone-800 dark:bg-stone-900 dark:text-amber-200">
                                                                {order.delivery_method ===
                                                                'delivery' ? (
                                                                    <>
                                                                        <Truck className="size-3.5 text-amber-800 dark:text-amber-400" />
                                                                        Kurir
                                                                        Lokal
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <Store className="size-3.5 text-amber-800 dark:text-amber-400" />
                                                                        Ambil di
                                                                        Toko
                                                                    </>
                                                                )}
                                                            </span>
                                                        </div>

                                                        {order.delivery_method ===
                                                            'delivery' &&
                                                            order.address && (
                                                                <p className="flex items-start gap-2 rounded-xl bg-[#FAF5EE] px-3.5 py-2.5 text-xs leading-relaxed text-stone-700 dark:bg-stone-900/70 dark:text-stone-300">
                                                                    <MapPin className="mt-0.5 size-3.5 shrink-0 text-amber-800 dark:text-amber-400" />
                                                                    <span>
                                                                        {
                                                                            order.address
                                                                        }
                                                                    </span>
                                                                </p>
                                                            )}

                                                        {order.notes && (
                                                            <p className="flex items-start gap-2 rounded-xl border border-amber-800/15 bg-amber-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 dark:border-amber-400/15 dark:bg-amber-500/10 dark:text-amber-200">
                                                                <MessageSquare className="mt-0.5 size-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
                                                                <span>
                                                                    Catatan:{' '}
                                                                    {
                                                                        order.notes
                                                                    }
                                                                </span>
                                                            </p>
                                                        )}
                                                    </div>

                                                    {/* Right: Bread Items + Action Buttons */}
                                                    <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#FAF5EE]/80 p-4 lg:col-span-6 dark:bg-stone-900/60">
                                                        <div>
                                                            <p className="text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                                                                Daftar Roti
                                                                Dipesan
                                                            </p>
                                                            <ul className="mt-2.5 flex flex-col gap-2 text-sm">
                                                                {order.items.map(
                                                                    (
                                                                        item,
                                                                        idx,
                                                                    ) => (
                                                                        <li
                                                                            key={`${order.id}-${item.name}-${idx}`}
                                                                            className="flex items-center justify-between gap-3"
                                                                        >
                                                                            <span className="text-stone-800 dark:text-amber-50">
                                                                                <strong className="text-amber-900 dark:text-amber-400">
                                                                                    {
                                                                                        item.quantity
                                                                                    }
                                                                                    x
                                                                                </strong>{' '}
                                                                                {
                                                                                    item.name
                                                                                }
                                                                            </span>
                                                                            <span className="text-xs font-medium text-stone-600 dark:text-stone-300">
                                                                                {formatRupiah(
                                                                                    item.price *
                                                                                        item.quantity,
                                                                                )}
                                                                            </span>
                                                                        </li>
                                                                    ),
                                                                )}
                                                            </ul>
                                                        </div>

                                                        {/* Action Buttons per Status with Motion Feedback */}
                                                        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-amber-900/10 pt-3 dark:border-amber-200/10">
                                                            {order.status ===
                                                                'pending' && (
                                                                <>
                                                                    <motion.div
                                                                        whileHover={{
                                                                            scale: 1.03,
                                                                        }}
                                                                        whileTap={{
                                                                            scale: 0.95,
                                                                        }}
                                                                    >
                                                                        <Button
                                                                            type="button"
                                                                            size="sm"
                                                                            variant="outline"
                                                                            disabled={
                                                                                isUpdating
                                                                            }
                                                                            onClick={() =>
                                                                                handleUpdateStatus(
                                                                                    order,
                                                                                    'cancelled',
                                                                                )
                                                                            }
                                                                            className="rounded-full border-red-200 text-red-700 hover:bg-red-50 dark:border-red-900/40 dark:text-red-300 dark:hover:bg-red-950/40"
                                                                        >
                                                                            <XCircle className="size-4" />
                                                                            Tolak
                                                                        </Button>
                                                                    </motion.div>
                                                                    <motion.div
                                                                        whileHover={{
                                                                            scale: 1.03,
                                                                        }}
                                                                        whileTap={{
                                                                            scale: 0.95,
                                                                        }}
                                                                    >
                                                                        <Button
                                                                            type="button"
                                                                            size="sm"
                                                                            disabled={
                                                                                isUpdating
                                                                            }
                                                                            onClick={() =>
                                                                                handleUpdateStatus(
                                                                                    order,
                                                                                    'confirmed',
                                                                                )
                                                                            }
                                                                            className="rounded-full bg-amber-800 px-5 text-amber-50 shadow-sm hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                                                                        >
                                                                            <Send className="size-3.5" />
                                                                            Terima
                                                                            &amp;
                                                                            Submit
                                                                            Pesanan
                                                                        </Button>
                                                                    </motion.div>
                                                                </>
                                                            )}

                                                            {order.status ===
                                                                'confirmed' && (
                                                                <motion.div
                                                                    whileHover={{
                                                                        scale: 1.03,
                                                                    }}
                                                                    whileTap={{
                                                                        scale: 0.95,
                                                                    }}
                                                                >
                                                                    <Button
                                                                        type="button"
                                                                        size="sm"
                                                                        disabled={
                                                                            isUpdating
                                                                        }
                                                                        onClick={() =>
                                                                            handleUpdateStatus(
                                                                                order,
                                                                                'delivering',
                                                                            )
                                                                        }
                                                                        className="rounded-full bg-purple-700 px-5 text-white shadow-sm hover:bg-purple-800 dark:bg-purple-500 dark:text-stone-950 dark:hover:bg-purple-400"
                                                                    >
                                                                        <Truck className="size-4" />
                                                                        Pesanan
                                                                        Diantar
                                                                    </Button>
                                                                </motion.div>
                                                            )}

                                                            {order.status ===
                                                                'delivering' && (
                                                                <motion.div
                                                                    whileHover={{
                                                                        scale: 1.03,
                                                                    }}
                                                                    whileTap={{
                                                                        scale: 0.95,
                                                                    }}
                                                                >
                                                                    <Button
                                                                        type="button"
                                                                        size="sm"
                                                                        disabled={
                                                                            isUpdating
                                                                        }
                                                                        onClick={() =>
                                                                            handleUpdateStatus(
                                                                                order,
                                                                                'completed',
                                                                            )
                                                                        }
                                                                        className="rounded-full bg-emerald-700 px-5 text-white shadow-sm hover:bg-emerald-800 dark:bg-emerald-500 dark:text-stone-950 dark:hover:bg-emerald-400"
                                                                    >
                                                                        <CheckCircle2 className="size-4" />
                                                                        Tandai
                                                                        Selesai
                                                                    </Button>
                                                                </motion.div>
                                                            )}

                                                            {order.status ===
                                                                'completed' && (
                                                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                                                                    <CheckCircle2 className="size-4" />
                                                                    Pesanan
                                                                    telah
                                                                    selesai
                                                                </span>
                                                            )}

                                                            {order.status ===
                                                                'cancelled' && (
                                                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                                                                    <XCircle className="size-4" />
                                                                    Pesanan
                                                                    dibatalkan
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </>
    );
}
