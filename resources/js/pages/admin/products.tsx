import { Head, router } from '@inertiajs/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    AlertTriangle,
    CheckCircle2,
    Clock,
    Croissant,
    Edit3,
    ImagePlus,
    Layers,
    PackageCheck,
    Plus,
    Scale,
    Search,
    Sparkles,
    Tag,
    Trash2,
    Upload,
    X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
    useEffect,
    useMemo,
    useRef,
    useState,
    type ChangeEvent,
    type DragEvent,
    type FormEvent,
} from 'react';
import { toast } from 'sonner';
import { GsapRevealTitle } from '@/components/bakery/gsap-reveal-title';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import {
    BAKERY_CATEGORIES,
    formatRupiah,
    type BakeryCategory,
} from '@/data/bakery-catalog';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export type ProductCategoryOption = Exclude<BakeryCategory, 'Semua'>;

export type AdminProduct = {
    id: number;
    name: string;
    price: number;
    category: ProductCategoryOption;
    description?: string | null;
    weight?: string | null;
    baked_at?: string | null;
    badge?: string | null;
    image?: string | null;
    is_available?: boolean;
    created_at?: string;
};

type AdminProductsPageProps = {
    products?: AdminProduct[];
    status?: string;
};

type ProductFormState = {
    name: string;
    price: string;
    category: ProductCategoryOption;
    weight: string;
    baked_at: string;
    badge: string;
    description: string;
    is_available: boolean;
    image: File | null;
};

type SortOption = 'latest' | 'price_asc' | 'price_desc' | 'name_asc';

const PRODUCT_CATEGORIES: ProductCategoryOption[] = BAKERY_CATEGORIES.filter(
    (category): category is ProductCategoryOption => category !== 'Semua',
);

const DEFAULT_FALLBACK_IMAGE = '/images/bakery/hero-bakery.jpg';

const PREVIEW_PRODUCTS: AdminProduct[] = [
    {
        id: 1,
        name: 'Roti Cokelat Lumer',
        price: 8000,
        category: 'Roti Manis',
        description:
            'Roti empuk berbalut taburan kakao tipis dengan isian cokelat hitam lumer yang hangat di setiap gigitan.',
        weight: '110 gr',
        baked_at: '06:30 & 14:00',
        badge: 'Terlaris',
        image: '/images/bakery/roti-cokelat.jpg',
        is_available: true,
        created_at: '2 hari lalu',
    },
    {
        id: 2,
        name: 'Roti Keju Susu',
        price: 9000,
        category: 'Roti Manis',
        description:
            'Adonan susu lembut dengan topping keju cheddar parut melimpah yang dipanggang hingga keemasan dan harum.',
        weight: '115 gr',
        baked_at: '06:30 & 14:00',
        badge: 'Favorit Keluarga',
        image: '/images/bakery/roti-keju.jpg',
        is_available: true,
        created_at: '3 hari lalu',
    },
    {
        id: 3,
        name: 'Roti Tawar Lembut',
        price: 15000,
        category: 'Roti Tawar',
        description:
            'Roti tawar bergaya Hokkaido dengan serat halus selembut kapas dan aroma susu hangat, cocok untuk sarapan.',
        weight: '420 gr (10 potong)',
        baked_at: '06:00 Pagi',
        badge: 'Tanpa Pengawet',
        image: '/images/bakery/roti-tawar.jpg',
        is_available: true,
        created_at: '5 hari lalu',
    },
    {
        id: 4,
        name: 'Roti Sobek Susu Mama',
        price: 24000,
        category: 'Roti Manis',
        description:
            'Roti sobek klasik berisi krim susu vanila yang lembut ditarik, ideal dinikmati bersama teh atau kopi sore.',
        weight: '340 gr (6 bagian)',
        baked_at: '07:00 & 15:00',
        badge: 'Resep Mama',
        image: '/images/bakery/roti-sobek.jpg',
        is_available: true,
        created_at: '1 minggu lalu',
    },
    {
        id: 5,
        name: 'Roti Abon Sapi Wijen',
        price: 12000,
        category: 'Roti Gurih',
        description:
            'Roti oval empuk beroles saus krim gurih dengan taburan abon sapi pilihan dan wijen sangrai yang renyah.',
        weight: '120 gr',
        baked_at: '09:30 & 15:30',
        badge: 'Gurih Nikmat',
        image: '/images/bakery/roti-abon.jpg',
        is_available: true,
        created_at: '1 minggu lalu',
    },
    {
        id: 6,
        name: 'Croissant Mentega Emas',
        price: 18000,
        category: 'Pastry',
        description:
            'Lapisan demi lapisan pastry mentega Prancis yang renyah di luar dan lembut berongga di dalam.',
        weight: '85 gr',
        baked_at: '08:00 & 13:30',
        badge: 'Batch Terbatas',
        image: '/images/bakery/croissant-pastry.jpg',
        is_available: false,
        created_at: '2 minggu lalu',
    },
];

const EMPTY_FORM: ProductFormState = {
    name: '',
    price: '',
    category: 'Roti Manis',
    weight: '',
    baked_at: '',
    badge: '',
    description: '',
    is_available: true,
    image: null,
};

function resolveImageSrc(image?: string | null): string {
    if (!image) {
        return DEFAULT_FALLBACK_IMAGE;
    }

    if (
        image.startsWith('http://') ||
        image.startsWith('https://') ||
        image.startsWith('/') ||
        image.startsWith('blob:') ||
        image.startsWith('data:')
    ) {
        return image;
    }

    return `/storage/${image}`;
}

export default function AdminProductsPage({
    products,
    status,
}: AdminProductsPageProps) {
    const pageRef = useRef<HTMLDivElement | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const isPreviewMode = products === undefined;
    const [previewProducts, setPreviewProducts] =
        useState<AdminProduct[]>(PREVIEW_PRODUCTS);
    const activeProducts = isPreviewMode ? previewProducts : products;

    const [activeCategory, setActiveCategory] =
        useState<BakeryCategory>('Semua');
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState<SortOption>('latest');

    const [formDialogOpen, setFormDialogOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(
        null,
    );
    const [formState, setFormState] = useState<ProductFormState>(EMPTY_FORM);
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});
    const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
    const [isDraggingFile, setIsDraggingFile] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [deletingProduct, setDeletingProduct] = useState<AdminProduct | null>(
        null,
    );
    const [deletingId, setDeletingId] = useState<number | null>(null);

    useEffect(() => {
        if (status) {
            toast.success(status);
        }
    }, [status]);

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
            const headerActions = container.querySelector(
                '[data-admin-header-actions]',
            );
            const kpiCards = container.querySelectorAll('[data-admin-kpi]');
            const filterBar = container.querySelector('[data-admin-filters]');
            const ambientGlow = container.querySelector('[data-admin-glow]');

            if (headerActions) {
                gsap.from(headerActions, {
                    y: 16,
                    opacity: 0,
                    scale: 0.96,
                    duration: 0.55,
                    delay: 0.22,
                    ease: 'power3.out',
                    clearProps: 'transform',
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

    const categoryCounts = useMemo(() => {
        const counts = Object.fromEntries(
            BAKERY_CATEGORIES.map((category) => [
                category,
                category === 'Semua' ? activeProducts.length : 0,
            ]),
        ) as Record<BakeryCategory, number>;

        for (const item of activeProducts) {
            if (item.category in counts) {
                counts[item.category] += 1;
            }
        }

        return counts;
    }, [activeProducts]);

    const stats = useMemo(() => {
        const total = activeProducts.length;
        const available = activeProducts.filter(
            (item) => item.is_available !== false,
        ).length;
        const activeCategories = new Set(
            activeProducts.map((item) => item.category),
        ).size;
        const averagePrice =
            total > 0
                ? Math.round(
                      activeProducts.reduce(
                          (sum, item) => sum + item.price,
                          0,
                      ) / total,
                  )
                : 0;

        return { total, available, activeCategories, averagePrice };
    }, [activeProducts]);

    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();

        const filtered = activeProducts.filter((item) => {
            const matchesCategory =
                activeCategory === 'Semua' || item.category === activeCategory;
            const matchesSearch =
                query.length === 0 ||
                item.name.toLowerCase().includes(query) ||
                (item.description ?? '').toLowerCase().includes(query) ||
                (item.badge ?? '').toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query);

            return matchesCategory && matchesSearch;
        });

        const sorted = [...filtered];

        switch (sortBy) {
            case 'price_asc':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price_desc':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'name_asc':
                sorted.sort((a, b) => a.name.localeCompare(b.name, 'id'));
                break;
            default:
                break;
        }

        return sorted;
    }, [activeCategory, activeProducts, search, sortBy]);

    const openCreateModal = () => {
        setEditingProduct(null);
        setFormState(EMPTY_FORM);
        setFormErrors({});
        setImagePreviewUrl(null);
        setFormDialogOpen(true);
    };

    const openEditModal = (product: AdminProduct) => {
        setEditingProduct(product);
        setFormState({
            name: product.name,
            price: String(product.price),
            category: product.category,
            weight: product.weight ?? '',
            baked_at: product.baked_at ?? '',
            badge: product.badge ?? '',
            description: product.description ?? '',
            is_available: product.is_available !== false,
            image: null,
        });
        setFormErrors({});
        setImagePreviewUrl(product.image ? resolveImageSrc(product.image) : null);
        setFormDialogOpen(true);
    };

    const closeFormDialog = (open: boolean) => {
        if (!open) {
            setImagePreviewUrl(null);
            setEditingProduct(null);
            setFormErrors({});
            setIsDraggingFile(false);
        }
        setFormDialogOpen(open);
    };

    const applyImageFile = (file: File | null) => {
        if (!file) {
            return;
        }

        if (!file.type.startsWith('image/')) {
            setFormErrors((prev) => ({
                ...prev,
                image: 'File harus berupa gambar (JPG, PNG, atau WEBP).',
            }));
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setFormErrors((prev) => ({
                ...prev,
                image: 'Ukuran foto maksimal 2 MB.',
            }));
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                setImagePreviewUrl(reader.result);
            }
        };
        reader.readAsDataURL(file);

        setFormState((prev) => ({ ...prev, image: file }));
        setFormErrors((prev) => {
            const next = { ...prev };
            delete next.image;
            return next;
        });
    };

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] ?? null;
        applyImageFile(file);
        event.target.value = '';
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setIsDraggingFile(false);
        const file = event.dataTransfer.files?.[0] ?? null;
        applyImageFile(file);
    };

    const handleRemoveSelectedImage = () => {
        setFormState((prev) => ({ ...prev, image: null }));
        setImagePreviewUrl(
            editingProduct?.image
                ? resolveImageSrc(editingProduct.image)
                : null,
        );
    };

    const handleSubmitForm = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors: Record<string, string> = {};
        const parsedPrice = Number(formState.price);

        if (formState.name.trim().length < 2) {
            nextErrors.name = 'Nama menu roti wajib diisi (minimal 2 huruf).';
        }
        if (!formState.price || Number.isNaN(parsedPrice) || parsedPrice < 0) {
            nextErrors.price = 'Masukkan harga roti yang valid.';
        }

        if (Object.keys(nextErrors).length > 0) {
            setFormErrors(nextErrors);
            return;
        }

        setFormErrors({});

        if (isPreviewMode) {
            const finalImage =
                imagePreviewUrl ??
                editingProduct?.image ??
                DEFAULT_FALLBACK_IMAGE;

            if (editingProduct) {
                setPreviewProducts((prev) =>
                    prev.map((item) =>
                        item.id === editingProduct.id
                            ? {
                                  ...item,
                                  name: formState.name.trim(),
                                  price: parsedPrice,
                                  category: formState.category,
                                  weight: formState.weight.trim() || '110 gr',
                                  baked_at:
                                      formState.baked_at.trim() || '07:00 Pagi',
                                  badge: formState.badge.trim() || null,
                                  description:
                                      formState.description.trim() || null,
                                  is_available: formState.is_available,
                                  image: finalImage,
                              }
                            : item,
                    ),
                );
                toast.success(
                    `Menu "${formState.name.trim()}" diperbarui (Mode Preview).`,
                );
            } else {
                const nextId =
                    Math.max(0, ...previewProducts.map((item) => item.id)) + 1;
                const created: AdminProduct = {
                    id: nextId,
                    name: formState.name.trim(),
                    price: parsedPrice,
                    category: formState.category,
                    weight: formState.weight.trim() || '110 gr',
                    baked_at: formState.baked_at.trim() || '07:00 Pagi',
                    badge: formState.badge.trim() || null,
                    description:
                        formState.description.trim() ||
                        'Roti hangat buatan tangan yang dipanggang segar setiap hari.',
                    is_available: formState.is_available,
                    image: finalImage,
                    created_at: 'Baru saja',
                };
                setPreviewProducts((prev) => [created, ...prev]);
                toast.success(
                    `Menu "${created.name}" ditambahkan ke katalog (Mode Preview).`,
                );
            }

            setFormDialogOpen(false);
            setEditingProduct(null);
            return;
        }

        setSubmitting(true);

        const payload: Record<string, string | number | boolean | File | null> =
            {
                name: formState.name.trim(),
                price: parsedPrice,
                category: formState.category,
                weight: formState.weight.trim() || null,
                baked_at: formState.baked_at.trim() || null,
                badge: formState.badge.trim() || null,
                description: formState.description.trim() || null,
                is_available: formState.is_available ? 1 : 0,
            };

        if (formState.image) {
            payload.image = formState.image;
        }

        if (editingProduct) {
            router.post(
                `/admin/products/${editingProduct.id}`,
                {
                    ...payload,
                    _method: 'patch',
                },
                {
                    forceFormData: true,
                    preserveScroll: true,
                    onSuccess: () => {
                        toast.success(
                            `Menu "${formState.name.trim()}" berhasil diperbarui.`,
                        );
                        closeFormDialog(false);
                    },
                    onError: (errors) => {
                        setFormErrors(errors);
                        toast.error('Periksa kembali isian formulir menu.');
                    },
                    onFinish: () => setSubmitting(false),
                },
            );
            return;
        }

        router.post('/admin/products', payload, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                toast.success(
                    `Menu baru "${formState.name.trim()}" berhasil ditambahkan!`,
                );
                closeFormDialog(false);
            },
            onError: (errors) => {
                setFormErrors(errors);
                toast.error('Periksa kembali isian formulir menu.');
            },
            onFinish: () => setSubmitting(false),
        });
    };

    const handleConfirmDelete = () => {
        if (!deletingProduct) {
            return;
        }

        const target = deletingProduct;

        if (isPreviewMode) {
            setPreviewProducts((prev) =>
                prev.filter((item) => item.id !== target.id),
            );
            toast.success(`Menu "${target.name}" dihapus (Mode Preview).`);
            setDeletingProduct(null);
            return;
        }

        setDeletingId(target.id);
        router.delete(`/admin/products/${target.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(`Menu "${target.name}" berhasil dihapus.`);
                setDeletingProduct(null);
            },
            onError: () => {
                toast.error('Gagal menghapus menu. Coba lagi.');
            },
            onFinish: () => setDeletingId(null),
        });
    };

    const kpiCards = [
        {
            label: 'Total Menu Roti',
            value: `${stats.total} Varian`,
            hint: 'Terdaftar di katalog',
            icon: Croissant,
            accent: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
        },
        {
            label: 'Siap Dipesan',
            value: `${stats.available} Menu`,
            hint: `${stats.total - stats.available} sedang habis/disembunyikan`,
            icon: PackageCheck,
            accent: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
        },
        {
            label: 'Kategori Aktif',
            value: `${stats.activeCategories} Kategori`,
            hint: PRODUCT_CATEGORIES.join(', '),
            icon: Layers,
            accent: 'bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300',
        },
        {
            label: 'Rata-rata Harga',
            value: formatRupiah(stats.averagePrice),
            hint: 'Per produk roti',
            icon: Tag,
            accent: 'bg-purple-100 text-purple-800 dark:bg-purple-500/20 dark:text-purple-300',
        },
    ];

    return (
        <>
            <Head title="Kelola Menu — Panel Admin Roti Mama" />

            <div ref={pageRef} className="relative mx-auto max-w-6xl space-y-6">
                {/* Ambient warm glow with subtle GSAP ScrollTrigger parallax */}
                <div
                    data-admin-glow
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 right-0 -z-10 h-64 w-96 rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-600/10"
                />

                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <GsapRevealTitle
                        immediate
                        as="h1"
                        eyebrow="Katalog Dapur"
                        lines={['Kelola Menu Roti']}
                        subtitle="Upload menu roti baru, perbarui harga atau foto, dan hapus varian yang sudah tidak tersedia."
                    />

                    <div
                        data-admin-header-actions
                        className="flex flex-wrap items-center gap-2.5"
                    >
                        {isPreviewMode ? (
                            <Badge className="rounded-full bg-amber-100 px-3.5 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 dark:bg-amber-500/20 dark:text-amber-300">
                                <Sparkles className="size-3.5" />
                                Mode Preview UI
                            </Badge>
                        ) : (
                            <Badge className="rounded-full bg-emerald-100 px-3.5 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-500/20 dark:text-emerald-300">
                                <CheckCircle2 className="size-3.5" />
                                Terhubung Database
                            </Badge>
                        )}

                        <motion.div
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <Button
                                type="button"
                                onClick={openCreateModal}
                                className="rounded-full bg-amber-800 px-5 text-amber-50 shadow-md shadow-amber-950/15 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                            >
                                <Plus className="size-4" />
                                Tambah Menu Baru
                            </Button>
                        </motion.div>
                    </div>
                </div>

                {/* KPI Summary Cards */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {kpiCards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <motion.div
                                key={card.label}
                                data-admin-kpi
                                whileHover={{
                                    y: -4,
                                    transition: {
                                        type: 'spring',
                                        stiffness: 340,
                                        damping: 22,
                                    },
                                }}
                            >
                                <Card className="h-full rounded-2xl border-amber-900/12 bg-white/95 py-0 shadow-sm transition-shadow hover:border-amber-700/25 hover:shadow-md hover:shadow-amber-950/5 dark:border-amber-200/12 dark:bg-[#241A13]">
                                    <CardContent className="flex items-start justify-between gap-3 p-5">
                                        <div className="min-w-0">
                                            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                                                {card.label}
                                            </p>
                                            <p className="mt-1.5 truncate font-display text-2xl font-bold text-stone-900 dark:text-amber-50">
                                                {card.value}
                                            </p>
                                            <p className="mt-1 text-[11px] text-stone-500 dark:text-stone-400">
                                                {card.hint}
                                            </p>
                                        </div>
                                        <span
                                            className={cn(
                                                'flex size-10 shrink-0 items-center justify-center rounded-xl',
                                                card.accent,
                                            )}
                                        >
                                            <Icon className="size-5" />
                                        </span>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Filter, Search & Sort Toolbar */}
                <div
                    data-admin-filters
                    className="space-y-4 rounded-2xl border border-amber-900/12 bg-white/90 p-4 shadow-sm backdrop-blur-sm dark:border-amber-200/12 dark:bg-[#241A13]/90"
                >
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400" />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama roti, deskripsi, atau label..."
                                className="h-10 rounded-full border-amber-900/15 bg-[#FAF5EE]/70 pr-9 pl-10 text-sm dark:border-amber-200/15 dark:bg-stone-900/60"
                            />
                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch('')}
                                    aria-label="Hapus pencarian"
                                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-stone-400 hover:bg-stone-200/60 hover:text-stone-700 dark:hover:bg-stone-800"
                                >
                                    <X className="size-3.5" />
                                </button>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <Select
                                value={sortBy}
                                onValueChange={(value) =>
                                    setSortBy(value as SortOption)
                                }
                            >
                                <SelectTrigger className="h-10 w-full rounded-full border-amber-900/15 bg-[#FAF5EE]/70 px-4 text-xs font-medium sm:w-48 dark:border-amber-200/15 dark:bg-stone-900/60">
                                    <SelectValue placeholder="Urutkan" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="latest">
                                        Urutkan: Terbaru
                                    </SelectItem>
                                    <SelectItem value="name_asc">
                                        Nama: A – Z
                                    </SelectItem>
                                    <SelectItem value="price_asc">
                                        Harga: Termurah
                                    </SelectItem>
                                    <SelectItem value="price_desc">
                                        Harga: Termahal
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        {BAKERY_CATEGORIES.map((category) => {
                            const active = activeCategory === category;
                            return (
                                <motion.button
                                    key={category}
                                    type="button"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.96 }}
                                    onClick={() => setActiveCategory(category)}
                                    className={cn(
                                        'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                                        active
                                            ? 'bg-amber-800 text-amber-50 shadow-sm dark:bg-amber-500 dark:text-stone-950'
                                            : 'bg-amber-900/6 text-stone-700 hover:bg-amber-900/12 dark:bg-amber-200/8 dark:text-stone-300 dark:hover:bg-amber-200/15',
                                    )}
                                >
                                    <span>{category}</span>
                                    <span
                                        className={cn(
                                            'rounded-full px-1.5 py-0.5 text-[10px] font-semibold',
                                            active
                                                ? 'bg-white/20 text-amber-50 dark:bg-stone-950/20 dark:text-stone-950'
                                                : 'bg-amber-900/10 text-stone-600 dark:bg-stone-800 dark:text-stone-400',
                                        )}
                                    >
                                        {categoryCounts[category]}
                                    </span>
                                </motion.button>
                            );
                        })}
                    </div>
                </div>

                {/* Product Cards Grid */}
                {filteredProducts.length > 0 ? (
                    <motion.div
                        layout
                        className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredProducts.map((product, index) => {
                                const isAvailable =
                                    product.is_available !== false;

                                return (
                                    <motion.div
                                        key={product.id}
                                        layout
                                        initial={{
                                            opacity: 0,
                                            y: 26,
                                            scale: 0.97,
                                        }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{
                                            opacity: 0,
                                            scale: 0.94,
                                            transition: { duration: 0.2 },
                                        }}
                                        transition={{
                                            duration: 0.42,
                                            delay: Math.min(index * 0.05, 0.25),
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        whileHover={{
                                            y: -6,
                                            transition: {
                                                type: 'spring',
                                                stiffness: 320,
                                                damping: 24,
                                            },
                                        }}
                                        className="h-full"
                                    >
                                        <Card
                                            className={cn(
                                                'group flex h-full flex-col gap-0 overflow-hidden rounded-2xl border-amber-900/12 bg-white/95 py-0 shadow-sm transition-shadow duration-300 hover:border-amber-700/30 hover:shadow-xl hover:shadow-amber-950/10 dark:border-amber-200/12 dark:bg-[#241A13] dark:hover:border-amber-400/30 dark:hover:shadow-black/40',
                                                !isAvailable && 'opacity-80',
                                            )}
                                        >
                                            {/* Image Cover */}
                                            <div className="relative aspect-[4/3] overflow-hidden bg-amber-100/80 dark:bg-stone-800">
                                                <img
                                                    src={resolveImageSrc(
                                                        product.image,
                                                    )}
                                                    alt={product.name}
                                                    loading="lazy"
                                                    className={cn(
                                                        'size-full object-cover transition-transform duration-500 group-hover:scale-105',
                                                        !isAvailable &&
                                                            'grayscale-[35%]',
                                                    )}
                                                />
                                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-stone-950/15" />

                                                {/* Top Badges */}
                                                <div className="absolute top-3 right-3 left-3 flex items-start justify-between gap-2">
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {product.badge && (
                                                            <Badge className="rounded-full bg-amber-500/95 px-2.5 py-0.5 text-[11px] font-semibold text-stone-950 shadow-sm hover:bg-amber-500">
                                                                {product.badge}
                                                            </Badge>
                                                        )}
                                                    </div>

                                                    <Badge
                                                        className={cn(
                                                            'rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-sm backdrop-blur-sm',
                                                            isAvailable
                                                                ? 'bg-emerald-600/90 text-white hover:bg-emerald-600'
                                                                : 'bg-stone-900/85 text-stone-200 hover:bg-stone-900',
                                                        )}
                                                    >
                                                        {isAvailable
                                                            ? 'Tersedia'
                                                            : 'Stok Habis'}
                                                    </Badge>
                                                </div>

                                                {/* Bottom Oven Time */}
                                                {product.baked_at && (
                                                    <div className="absolute bottom-3 left-3">
                                                        <span className="inline-flex items-center gap-1 rounded-full bg-stone-950/65 px-2.5 py-1 text-[11px] font-medium text-amber-50 backdrop-blur-sm">
                                                            <Clock className="size-3 text-amber-300" />
                                                            {product.baked_at}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Body */}
                                            <CardContent className="flex flex-1 flex-col gap-3 p-5">
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="text-[11px] font-semibold tracking-[0.16em] text-amber-800/85 uppercase dark:text-amber-400/90">
                                                        {product.category}
                                                    </span>
                                                    {product.weight && (
                                                        <span className="inline-flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400">
                                                            <Scale className="size-3" />
                                                            {product.weight}
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="flex items-start justify-between gap-3">
                                                    <h2 className="font-display text-xl leading-snug font-bold text-stone-900 dark:text-amber-50">
                                                        {product.name}
                                                    </h2>
                                                    <span className="shrink-0 font-display text-lg font-bold text-amber-800 dark:text-amber-300">
                                                        {formatRupiah(
                                                            product.price,
                                                        )}
                                                    </span>
                                                </div>

                                                <p className="line-clamp-2 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                                                    {product.description ||
                                                        'Belum ada deskripsi untuk menu ini.'}
                                                </p>

                                                <div className="mt-auto pt-2">
                                                    <Separator className="mb-3.5 bg-amber-900/10 dark:bg-amber-200/10" />
                                                    <div className="flex items-center gap-2">
                                                        <motion.div
                                                            whileTap={{
                                                                scale: 0.96,
                                                            }}
                                                            className="flex-1"
                                                        >
                                                            <Button
                                                                type="button"
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() =>
                                                                    openEditModal(
                                                                        product,
                                                                    )
                                                                }
                                                                className="w-full rounded-full border-amber-900/20 bg-amber-50/70 text-amber-900 hover:bg-amber-100 dark:border-amber-200/20 dark:bg-amber-500/10 dark:text-amber-200 dark:hover:bg-amber-500/20"
                                                            >
                                                                <Edit3 className="size-3.5" />
                                                                Edit Menu
                                                            </Button>
                                                        </motion.div>

                                                        <motion.div
                                                            whileTap={{
                                                                scale: 0.94,
                                                            }}
                                                        >
                                                            <Button
                                                                type="button"
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() =>
                                                                    setDeletingProduct(
                                                                        product,
                                                                    )
                                                                }
                                                                aria-label={`Hapus ${product.name}`}
                                                                className="rounded-full border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800 dark:border-red-500/25 dark:text-red-300 dark:hover:bg-red-500/15"
                                                            >
                                                                <Trash2 className="size-3.5" />
                                                                Hapus
                                                            </Button>
                                                        </motion.div>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-amber-900/20 bg-white/70 px-6 py-16 text-center dark:border-amber-200/20 dark:bg-[#241A13]/60"
                    >
                        <span className="flex size-14 items-center justify-center rounded-full bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                            <Croissant className="size-7" />
                        </span>
                        <h3 className="mt-4 font-display text-xl font-bold text-stone-900 dark:text-amber-50">
                            Menu Roti Tidak Ditemukan
                        </h3>
                        <p className="mt-1.5 max-w-md text-sm text-stone-600 dark:text-stone-400">
                            {activeProducts.length === 0
                                ? 'Belum ada menu roti di katalog Anda. Mulai tambahkan roti pertama Roti Mama sekarang!'
                                : 'Tidak ada roti yang cocok dengan filter kategori atau kata kunci pencarian saat ini.'}
                        </p>
                        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                            {activeProducts.length > 0 && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        setSearch('');
                                        setActiveCategory('Semua');
                                    }}
                                    className="rounded-full border-amber-900/20"
                                >
                                    Reset Filter
                                </Button>
                            )}
                            <Button
                                type="button"
                                onClick={openCreateModal}
                                className="rounded-full bg-amber-800 text-amber-50 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950"
                            >
                                <Plus className="size-4" />
                                Tambah Menu Baru
                            </Button>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Modal Tambah / Edit Menu Roti */}
            <Dialog open={formDialogOpen} onOpenChange={closeFormDialog}>
                <DialogContent
                    data-lenis-prevent
                    className="max-h-[90vh] overflow-y-auto border-amber-900/15 bg-[#FAF5EE] sm:max-w-2xl dark:border-amber-200/15 dark:bg-[#201610]"
                >
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 font-display text-2xl text-stone-900 dark:text-amber-50">
                            <span className="flex size-8 items-center justify-center rounded-full bg-amber-800 text-amber-50 dark:bg-amber-500 dark:text-stone-950">
                                {editingProduct ? (
                                    <Edit3 className="size-4" />
                                ) : (
                                    <Plus className="size-4" />
                                )}
                            </span>
                            {editingProduct
                                ? `Edit Menu: ${editingProduct.name}`
                                : 'Upload Menu Roti Baru'}
                        </DialogTitle>
                        <DialogDescription className="text-stone-600 dark:text-stone-400">
                            {editingProduct
                                ? 'Perbarui informasi roti atau unggah foto baru. Kosongkan foto jika tetap ingin memakai foto sebelumnya.'
                                : 'Lengkapi detail varian roti dan unggah foto terbaik agar tampil menarik di halaman pembeli.'}
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSubmitForm} className="space-y-5">
                        {/* Photo Upload Dropzone */}
                        <div className="space-y-2">
                            <Label className="text-xs font-semibold tracking-wider text-stone-700 uppercase dark:text-stone-300">
                                Foto Menu Roti
                            </Label>

                            <div
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    setIsDraggingFile(true);
                                }}
                                onDragLeave={() => setIsDraggingFile(false)}
                                onDrop={handleDrop}
                                className={cn(
                                    'relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border-2 border-dashed p-4 transition-colors',
                                    isDraggingFile
                                        ? 'border-amber-600 bg-amber-100/60 dark:border-amber-400 dark:bg-amber-500/15'
                                        : 'border-amber-900/20 bg-white/75 hover:border-amber-700/40 dark:border-amber-200/20 dark:bg-stone-900/50',
                                )}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />

                                {imagePreviewUrl ? (
                                    <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
                                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-amber-100 sm:w-44 sm:shrink-0 dark:bg-stone-800">
                                            <img
                                                src={imagePreviewUrl}
                                                alt="Preview foto roti"
                                                className="size-full object-cover"
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col gap-2">
                                            <p className="text-sm font-semibold text-stone-900 dark:text-amber-50">
                                                {formState.image
                                                    ? formState.image.name
                                                    : 'Foto menu saat ini'}
                                            </p>
                                            <p className="text-xs text-stone-500 dark:text-stone-400">
                                                {formState.image
                                                    ? `${(formState.image.size / 1024).toFixed(0)} KB · Siap diunggah`
                                                    : 'Klik tombol di bawah atau seret foto baru ke area ini untuk mengganti.'}
                                            </p>
                                            <div className="mt-1 flex flex-wrap gap-2">
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() =>
                                                        fileInputRef.current?.click()
                                                    }
                                                    className="rounded-full border-amber-900/20"
                                                >
                                                    <Upload className="size-3.5" />
                                                    Ganti Foto
                                                </Button>
                                                {formState.image && (
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={
                                                            handleRemoveSelectedImage
                                                        }
                                                        className="rounded-full text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-500/10"
                                                    >
                                                        <X className="size-3.5" />
                                                        Batalkan Pilihan
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            fileInputRef.current?.click()
                                        }
                                        className="flex w-full flex-col items-center justify-center gap-2 py-5 text-center"
                                    >
                                        <span className="flex size-12 items-center justify-center rounded-full bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                                            <ImagePlus className="size-6" />
                                        </span>
                                        <span className="text-sm font-semibold text-stone-800 dark:text-amber-50">
                                            Klik untuk pilih foto atau seret ke
                                            sini
                                        </span>
                                        <span className="text-xs text-stone-500 dark:text-stone-400">
                                            Format JPG, PNG, atau WEBP · Maks. 2
                                            MB (disarankan rasio 4:3)
                                        </span>
                                    </button>
                                )}
                            </div>

                            {formErrors.image && (
                                <p className="text-xs font-medium text-red-600 dark:text-red-400">
                                    {formErrors.image}
                                </p>
                            )}
                        </div>

                        {/* Name & Price */}
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="product-name">
                                    Nama Menu Roti{' '}
                                    <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="product-name"
                                    value={formState.name}
                                    onChange={(e) =>
                                        setFormState((prev) => ({
                                            ...prev,
                                            name: e.target.value,
                                        }))
                                    }
                                    placeholder="Contoh: Roti Cokelat Lumer"
                                    className="rounded-xl border-amber-900/15 bg-white dark:border-amber-200/15 dark:bg-stone-900/70"
                                />
                                {formErrors.name && (
                                    <p className="text-xs font-medium text-red-600 dark:text-red-400">
                                        {formErrors.name}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="product-price">
                                    Harga (Rp){' '}
                                    <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    id="product-price"
                                    type="number"
                                    min={0}
                                    step={500}
                                    value={formState.price}
                                    onChange={(e) =>
                                        setFormState((prev) => ({
                                            ...prev,
                                            price: e.target.value,
                                        }))
                                    }
                                    placeholder="Contoh: 12000"
                                    className="rounded-xl border-amber-900/15 bg-white dark:border-amber-200/15 dark:bg-stone-900/70"
                                />
                                {formErrors.price && (
                                    <p className="text-xs font-medium text-red-600 dark:text-red-400">
                                        {formErrors.price}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Category & Weight */}
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="product-category">
                                    Kategori{' '}
                                    <span className="text-red-500">*</span>
                                </Label>
                                <Select
                                    value={formState.category}
                                    onValueChange={(value) =>
                                        setFormState((prev) => ({
                                            ...prev,
                                            category:
                                                value as ProductCategoryOption,
                                        }))
                                    }
                                >
                                    <SelectTrigger
                                        id="product-category"
                                        className="w-full rounded-xl border-amber-900/15 bg-white dark:border-amber-200/15 dark:bg-stone-900/70"
                                    >
                                        <SelectValue placeholder="Pilih kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {PRODUCT_CATEGORIES.map((category) => (
                                            <SelectItem
                                                key={category}
                                                value={category}
                                            >
                                                {category}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {formErrors.category && (
                                    <p className="text-xs font-medium text-red-600 dark:text-red-400">
                                        {formErrors.category}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="product-weight">
                                    Berat / Ukuran Porsi
                                </Label>
                                <Input
                                    id="product-weight"
                                    value={formState.weight}
                                    onChange={(e) =>
                                        setFormState((prev) => ({
                                            ...prev,
                                            weight: e.target.value,
                                        }))
                                    }
                                    placeholder="Contoh: 110 gr / 6 potong"
                                    className="rounded-xl border-amber-900/15 bg-white dark:border-amber-200/15 dark:bg-stone-900/70"
                                />
                            </div>
                        </div>

                        {/* Baked At & Badge */}
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="product-baked-at">
                                    Jadwal Keluar Oven
                                </Label>
                                <Input
                                    id="product-baked-at"
                                    value={formState.baked_at}
                                    onChange={(e) =>
                                        setFormState((prev) => ({
                                            ...prev,
                                            baked_at: e.target.value,
                                        }))
                                    }
                                    placeholder="Contoh: 06:30 & 14:00"
                                    className="rounded-xl border-amber-900/15 bg-white dark:border-amber-200/15 dark:bg-stone-900/70"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="product-badge">
                                    Label Sorotan (Opsional)
                                </Label>
                                <Input
                                    id="product-badge"
                                    value={formState.badge}
                                    onChange={(e) =>
                                        setFormState((prev) => ({
                                            ...prev,
                                            badge: e.target.value,
                                        }))
                                    }
                                    placeholder="Contoh: Terlaris, Menu Baru"
                                    className="rounded-xl border-amber-900/15 bg-white dark:border-amber-200/15 dark:bg-stone-900/70"
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <div className="space-y-1.5">
                            <Label htmlFor="product-description">
                                Deskripsi Menu
                            </Label>
                            <textarea
                                id="product-description"
                                rows={3}
                                value={formState.description}
                                onChange={(e) =>
                                    setFormState((prev) => ({
                                        ...prev,
                                        description: e.target.value,
                                    }))
                                }
                                placeholder="Ceritakan tekstur, isian, dan bahan unggulan roti ini..."
                                className="w-full rounded-xl border border-amber-900/15 bg-white px-3.5 py-2.5 text-sm text-stone-900 shadow-xs outline-none placeholder:text-stone-400 focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 dark:border-amber-200/15 dark:bg-stone-900/70 dark:text-amber-50 dark:focus:border-amber-400"
                            />
                            {formErrors.description && (
                                <p className="text-xs font-medium text-red-600 dark:text-red-400">
                                    {formErrors.description}
                                </p>
                            )}
                        </div>

                        {/* Availability Toggle */}
                        <div className="flex items-center justify-between gap-4 rounded-2xl border border-amber-900/12 bg-white/80 px-4 py-3 dark:border-amber-200/12 dark:bg-stone-900/50">
                            <div>
                                <p className="text-sm font-semibold text-stone-900 dark:text-amber-50">
                                    Status Ketersediaan
                                </p>
                                <p className="text-xs text-stone-500 dark:text-stone-400">
                                    {formState.is_available
                                        ? 'Menu tampil aktif dan bisa dipesan pembeli.'
                                        : 'Menu ditandai Stok Habis di halaman admin.'}
                                </p>
                            </div>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={formState.is_available}
                                onClick={() =>
                                    setFormState((prev) => ({
                                        ...prev,
                                        is_available: !prev.is_available,
                                    }))
                                }
                                className={cn(
                                    'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors',
                                    formState.is_available
                                        ? 'bg-emerald-600'
                                        : 'bg-stone-300 dark:bg-stone-700',
                                )}
                            >
                                <span
                                    className={cn(
                                        'inline-block size-5 transform rounded-full bg-white shadow-sm transition-transform',
                                        formState.is_available
                                            ? 'translate-x-6'
                                            : 'translate-x-1',
                                    )}
                                />
                            </button>
                        </div>

                        <DialogFooter className="gap-2 pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => closeFormDialog(false)}
                                className="rounded-full border-amber-900/20"
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={submitting}
                                className="rounded-full bg-amber-800 px-6 text-amber-50 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                            >
                                {submitting
                                    ? 'Menyimpan...'
                                    : editingProduct
                                      ? 'Simpan Perubahan'
                                      : 'Upload Menu Roti'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Modal Konfirmasi Hapus Menu */}
            <Dialog
                open={deletingProduct !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeletingProduct(null);
                    }
                }}
            >
                <DialogContent className="border-amber-900/15 bg-[#FAF5EE] sm:max-w-md dark:border-amber-200/15 dark:bg-[#201610]">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 font-display text-xl text-stone-900 dark:text-amber-50">
                            <span className="flex size-8 items-center justify-center rounded-full bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300">
                                <AlertTriangle className="size-4" />
                            </span>
                            Hapus Menu Roti?
                        </DialogTitle>
                        <DialogDescription className="text-stone-600 dark:text-stone-400">
                            Menu yang dihapus akan hilang dari katalog pembeli
                            dan tindakan ini tidak bisa dibatalkan.
                        </DialogDescription>
                    </DialogHeader>

                    {deletingProduct && (
                        <div className="flex items-center gap-3.5 rounded-2xl border border-amber-900/12 bg-white/85 p-3 dark:border-amber-200/12 dark:bg-stone-900/60">
                            <img
                                src={resolveImageSrc(deletingProduct.image)}
                                alt={deletingProduct.name}
                                className="size-16 shrink-0 rounded-xl object-cover"
                            />
                            <div className="min-w-0">
                                <p className="truncate font-display text-base font-bold text-stone-900 dark:text-amber-50">
                                    {deletingProduct.name}
                                </p>
                                <p className="text-xs text-stone-500 dark:text-stone-400">
                                    {deletingProduct.category} ·{' '}
                                    <span className="font-semibold text-amber-800 dark:text-amber-300">
                                        {formatRupiah(deletingProduct.price)}
                                    </span>
                                </p>
                            </div>
                        </div>
                    )}

                    <DialogFooter className="gap-2 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setDeletingProduct(null)}
                            className="rounded-full border-amber-900/20"
                        >
                            Batal
                        </Button>
                        <Button
                            type="button"
                            disabled={deletingId !== null}
                            onClick={handleConfirmDelete}
                            className="rounded-full bg-red-600 px-5 text-white hover:bg-red-700"
                        >
                            <Trash2 className="size-4" />
                            {deletingId !== null
                                ? 'Menghapus...'
                                : 'Ya, Hapus Menu'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
