import { Link, usePage } from '@inertiajs/react';
import {
    ArrowUp,
    ClipboardList,
    Croissant,
    ExternalLink,
    LogOut,
    Menu,
    Settings,
    ShieldCheck,
    Wheat,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { useLenisScroll } from '@/hooks/use-lenis-scroll';
import { cn } from '@/lib/utils';
import { logout } from '@/routes';
import { edit as profileEdit } from '@/routes/profile';
import type { User } from '@/types';

type AdminNavItem = {
    label: string;
    href: string;
    icon: typeof ClipboardList;
};

const ADMIN_NAV_ITEMS: AdminNavItem[] = [
    {
        label: 'Pesanan Masuk',
        href: '/admin/orders',
        icon: ClipboardList,
    },
    {
        label: 'Kelola Menu',
        href: '/admin/products',
        icon: Croissant,
    },
    {
        label: 'Pengaturan Akun',
        href: profileEdit.url(),
        icon: Settings,
    },
    {
        label: 'Lihat Toko Pembeli',
        href: '/home',
        icon: ExternalLink,
    },
];

export default function AdminBakeryLayout({
    children,
}: {
    children: ReactNode;
}) {
    const { scrollTo } = useLenisScroll();
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const [showScrollTop, setShowScrollTop] = useState(false);
    const { props, url } = usePage<{ auth?: { user?: User | null } }>();
    const currentUser = props.auth?.user;
    const pathname = url.split('?')[0] || '/admin/orders';

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [url]);

    useEffect(() => {
        const onScroll = () => {
            setShowScrollTop(window.scrollY > 320);
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(`${href}/`);

    const renderNavItems = (
        onNavigate?: () => void,
        enableSharedHighlight = false,
    ) => (
        <nav aria-label="Navigasi admin" className="flex flex-col gap-1.5">
            {ADMIN_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                    <motion.div
                        key={item.href}
                        whileHover={{ x: 3 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 26,
                        }}
                        className="relative"
                    >
                        {active && enableSharedHighlight && (
                            <motion.span
                                layoutId="admin-active-nav"
                                transition={{
                                    type: 'spring',
                                    stiffness: 340,
                                    damping: 28,
                                }}
                                className="absolute inset-0 rounded-xl bg-amber-500 shadow-sm"
                            />
                        )}
                        <Link
                            href={item.href}
                            onClick={onNavigate}
                            className={cn(
                                'relative z-10 flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                                active
                                    ? enableSharedHighlight
                                        ? 'text-stone-950'
                                        : 'bg-amber-500 text-stone-950 shadow-sm'
                                    : 'text-amber-100/80 hover:bg-white/10 hover:text-amber-50',
                            )}
                        >
                            <Icon className="size-4 shrink-0" />
                            <span>{item.label}</span>
                        </Link>
                    </motion.div>
                );
            })}
        </nav>
    );

    return (
        <div className="flex min-h-screen bg-[#FAF5EE] text-stone-900 selection:bg-amber-200 selection:text-amber-950 dark:bg-[#19120D] dark:text-amber-50">
            {/* Desktop Sticky Sidebar */}
            <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-amber-950/20 bg-[#2A1B12] text-amber-50 lg:flex dark:border-amber-200/10 dark:bg-[#140D09]">
                <div className="flex items-center gap-3 px-6 py-6">
                    <motion.span
                        whileHover={{ rotate: 8, scale: 1.06 }}
                        transition={{
                            type: 'spring',
                            stiffness: 320,
                            damping: 18,
                        }}
                        className="flex size-10 items-center justify-center rounded-full bg-amber-500 text-stone-950 shadow-sm"
                    >
                        <Wheat className="size-5" />
                    </motion.span>
                    <div className="flex flex-col">
                        <span className="font-display text-xl leading-none font-bold tracking-tight text-amber-50">
                            Roti Mama
                        </span>
                        <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.16em] text-amber-400 uppercase">
                            <ShieldCheck className="size-3" />
                            Panel Admin
                        </span>
                    </div>
                </div>

                <Separator className="bg-amber-100/10" />

                <div className="flex-1 px-4 py-5">
                    {renderNavItems(undefined, true)}
                </div>

                <div className="border-t border-amber-100/10 p-4">
                    <div className="rounded-2xl border border-amber-100/10 bg-white/5 p-3.5 transition-colors hover:border-amber-400/25">
                        <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-sm font-semibold text-amber-50">
                                {currentUser?.name ?? 'Admin Roti Mama'}
                            </p>
                            <Badge className="rounded-full bg-amber-500/20 px-2 py-0 text-[10px] font-semibold text-amber-300 uppercase hover:bg-amber-500/20">
                                Admin
                            </Badge>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-amber-100/65">
                            {currentUser?.email ?? 'admin@rotimama.id'}
                        </p>

                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <Button
                                asChild
                                size="sm"
                                variant="ghost"
                                className="mt-3 w-full justify-start rounded-xl text-amber-100/80 hover:bg-red-500/15 hover:text-red-200"
                            >
                                <Link
                                    href={logout.url()}
                                    method="post"
                                    as="button"
                                >
                                    <LogOut className="size-3.5" />
                                    Keluar Akun
                                </Link>
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex min-w-0 flex-1 flex-col">
                {/* Mobile / Compact Topbar */}
                <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-amber-900/10 bg-[#FAF5EE]/92 px-4 py-3.5 backdrop-blur-md lg:hidden dark:border-amber-200/10 dark:bg-[#19120D]/92">
                    <Link
                        href="/admin/orders"
                        className="flex items-center gap-2.5"
                    >
                        <span className="flex size-9 items-center justify-center rounded-full bg-amber-800 text-amber-50 dark:bg-amber-500 dark:text-stone-950">
                            <Wheat className="size-4" />
                        </span>
                        <div className="flex flex-col">
                            <span className="font-display text-lg leading-none font-bold text-stone-900 dark:text-amber-50">
                                Roti Mama
                            </span>
                            <span className="text-[10px] font-semibold tracking-[0.16em] text-amber-800 uppercase dark:text-amber-400">
                                Panel Admin
                            </span>
                        </div>
                    </Link>

                    <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
                        <SheetTrigger asChild>
                            <Button
                                type="button"
                                size="icon"
                                variant="outline"
                                aria-label="Buka menu admin"
                                className="rounded-full border-amber-900/15 bg-white/80 dark:border-amber-200/15 dark:bg-stone-900"
                            >
                                <Menu className="size-4" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            side="left"
                            data-lenis-prevent
                            className="border-amber-100/10 bg-[#2A1B12] text-amber-50"
                        >
                            <SheetHeader className="text-left">
                                <SheetTitle className="flex items-center gap-2 font-display text-2xl text-amber-50">
                                    <Wheat className="size-5 text-amber-400" />
                                    Admin Roti Mama
                                </SheetTitle>
                                <SheetDescription className="text-amber-100/70">
                                    Kelola pesanan masuk, katalog menu roti, dan
                                    status pengantaran.
                                </SheetDescription>
                            </SheetHeader>

                            <Separator className="bg-amber-100/10" />

                            <div className="px-4">
                                {renderNavItems(() => setMobileNavOpen(false))}
                            </div>

                            <div className="mt-auto p-4">
                                <Button
                                    asChild
                                    variant="outline"
                                    onClick={() => setMobileNavOpen(false)}
                                    className="w-full rounded-xl border-amber-200/20 bg-white/5 text-amber-50 hover:bg-red-500/20 hover:text-red-100"
                                >
                                    <Link
                                        href={logout.url()}
                                        method="post"
                                        as="button"
                                    >
                                        <LogOut className="size-4" />
                                        Keluar Akun
                                    </Link>
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </header>

                <main className="relative flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
                    {children}
                </main>
            </div>

            {/* Smooth Lenis Back-to-Top Floating Button */}
            {showScrollTop && (
                <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 16, scale: 0.9 }}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    className="fixed right-6 bottom-6 z-40"
                >
                    <Button
                        type="button"
                        size="icon"
                        aria-label="Kembali ke atas"
                        onClick={() => scrollTo(0)}
                        className="size-11 rounded-full bg-amber-800 text-amber-50 shadow-lg shadow-amber-950/25 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                    >
                        <ArrowUp className="size-4" />
                    </Button>
                </motion.div>
            )}
        </div>
    );
}
