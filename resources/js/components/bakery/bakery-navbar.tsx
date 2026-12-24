import { Link, usePage } from '@inertiajs/react';
import {
    LogOut,
    Menu,
    ShieldCheck,
    ShoppingBag,
    Sparkles,
    User as UserIcon,
    Wheat,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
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
import { cn } from '@/lib/utils';
import { login, logout, register } from '@/routes';
import { edit as profileEdit } from '@/routes/profile';
import type { User } from '@/types';

type NavItem = {
    label: string;
    href: string;
    highlight?: boolean;
};

const NAV_ITEMS: NavItem[] = [
    { label: 'Welcome', href: '/' },
    { label: 'Home', href: '/home' },
    { label: 'Menu', href: '/menu' },
    { label: 'Jadwal', href: '/jadwal' },
    { label: 'Open Order', href: '/open-order', highlight: true },
];

type BakeryNavbarProps = {
    cartCount: number;
    onOpenCart: () => void;
};

export function BakeryNavbar({ cartCount, onOpenCart }: BakeryNavbarProps) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { props, url } = usePage<{ auth?: { user?: User | null } }>();
    const currentUser = props.auth?.user;
    const pathname = url.split('?')[0] || '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActiveLink = (href: string) => {
        if (href === '/') {
            return pathname === '/';
        }

        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const firstName = currentUser?.name?.split(' ')[0] ?? 'Akun';
    const isAdmin = currentUser?.role === 'admin';

    return (
        <header
            className={cn(
                'fixed inset-x-0 top-0 z-40 transition-all duration-300',
                scrolled
                    ? 'border-b border-amber-900/10 bg-[#FAF5EE]/92 py-3 shadow-sm backdrop-blur-md dark:border-amber-200/10 dark:bg-[#19120D]/92'
                    : 'bg-[#FAF5EE]/70 py-4 backdrop-blur-sm dark:bg-[#19120D]/70',
            )}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                <Link
                    href={currentUser ? '/home' : '/'}
                    className="group flex items-center gap-3 text-left focus:outline-none"
                >
                    <span className="flex size-10 items-center justify-center rounded-full bg-amber-800 text-amber-50 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6 dark:bg-amber-600">
                        <Wheat className="size-5" />
                    </span>
                    <span className="flex flex-col">
                        <span className="font-display text-xl leading-none font-bold tracking-tight text-stone-900 dark:text-amber-50">
                            Roti Mama
                        </span>
                        <span className="mt-0.5 text-[11px] font-medium tracking-[0.18em] text-amber-800/80 uppercase dark:text-amber-300/80">
                            Artisan Bakery
                        </span>
                    </span>
                </Link>

                <nav
                    aria-label="Navigasi utama"
                    className="hidden items-center gap-1 lg:flex"
                >
                    {NAV_ITEMS.map((item) => {
                        const active = isActiveLink(item.href);

                        return (
                            <Button
                                key={item.href}
                                asChild
                                variant="ghost"
                                size="sm"
                                className={cn(
                                    'rounded-full px-4 transition-colors',
                                    active
                                        ? 'bg-amber-800 text-amber-50 hover:bg-amber-900 hover:text-amber-50 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400'
                                        : item.highlight
                                          ? 'border border-amber-800/25 bg-amber-100/70 text-amber-950 hover:bg-amber-200/80 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-200 dark:hover:bg-amber-500/25'
                                          : 'text-stone-700 hover:bg-amber-900/8 hover:text-amber-900 dark:text-stone-200 dark:hover:bg-amber-400/10 dark:hover:text-amber-200',
                                )}
                            >
                                <Link href={item.href}>{item.label}</Link>
                            </Button>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-2">
                    <motion.div
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                    >
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onOpenCart}
                            className="relative rounded-full border-amber-900/15 bg-white/85 px-4 text-stone-800 shadow-xs hover:bg-amber-50 hover:text-amber-950 dark:border-amber-200/15 dark:bg-stone-900/80 dark:text-amber-50 dark:hover:bg-stone-800"
                        >
                            <ShoppingBag className="size-4 text-amber-800 dark:text-amber-400" />
                            <span className="hidden sm:inline">Keranjang</span>
                            {cartCount > 0 && (
                                <Badge className="ml-0.5 rounded-full bg-amber-800 px-1.5 py-0 text-[11px] text-amber-50 dark:bg-amber-500 dark:text-stone-950">
                                    {cartCount}
                                </Badge>
                            )}
                        </Button>
                    </motion.div>

                    <div className="hidden items-center gap-1.5 sm:flex">
                        {currentUser ? (
                            <>
                                {isAdmin && (
                                    <Button
                                        asChild
                                        size="sm"
                                        className="rounded-full bg-stone-900 px-3.5 text-amber-50 hover:bg-stone-800 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                                    >
                                        <Link href="/admin/orders">
                                            <ShieldCheck className="size-3.5" />
                                            Panel Admin
                                        </Link>
                                    </Button>
                                )}
                                <Button
                                    asChild
                                    size="sm"
                                    variant="outline"
                                    className="rounded-full border-amber-900/15 bg-white/80 px-3.5 text-stone-800 hover:bg-amber-50 dark:border-amber-200/15 dark:bg-stone-900/80 dark:text-amber-50"
                                >
                                    <Link href={profileEdit.url()}>
                                        <UserIcon className="size-3.5 text-amber-800 dark:text-amber-400" />
                                        {firstName}
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    size="sm"
                                    variant="ghost"
                                    className="rounded-full px-3 text-stone-600 hover:bg-red-50 hover:text-red-700 dark:text-stone-300 dark:hover:bg-red-950/40 dark:hover:text-red-300"
                                >
                                    <Link
                                        href={logout.url()}
                                        method="post"
                                        as="button"
                                    >
                                        <LogOut className="size-3.5" />
                                        <span className="hidden xl:inline">
                                            Keluar
                                        </span>
                                    </Link>
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button
                                    asChild
                                    variant="ghost"
                                    size="sm"
                                    className="rounded-full px-4 text-stone-700 hover:bg-amber-900/8 hover:text-stone-950 dark:text-stone-200 dark:hover:bg-amber-400/10"
                                >
                                    <Link href={login.url()}>Masuk</Link>
                                </Button>
                                <Button
                                    asChild
                                    size="sm"
                                    className="rounded-full bg-stone-900 px-4 text-amber-50 hover:bg-stone-800 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                                >
                                    <Link href={register.url()}>Daftar</Link>
                                </Button>
                            </>
                        )}
                    </div>

                    <Sheet
                        open={mobileMenuOpen}
                        onOpenChange={setMobileMenuOpen}
                    >
                        <SheetTrigger asChild>
                            <Button
                                variant="outline"
                                size="icon"
                                aria-label="Buka menu navigasi"
                                className="rounded-full border-amber-900/15 bg-white/80 lg:hidden dark:border-amber-200/15 dark:bg-stone-900/80"
                            >
                                <Menu className="size-4" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="border-amber-900/10 bg-[#FAF5EE] dark:border-amber-200/10 dark:bg-[#19120D]"
                        >
                            <SheetHeader className="text-left">
                                <SheetTitle className="flex items-center gap-2 font-display text-2xl text-stone-900 dark:text-amber-50">
                                    <Wheat className="size-5 text-amber-800 dark:text-amber-400" />
                                    Roti Mama
                                </SheetTitle>
                                <SheetDescription className="text-stone-600 dark:text-stone-400">
                                    Roti hangat dipanggang segar setiap hari.
                                </SheetDescription>
                            </SheetHeader>

                            <Separator className="bg-amber-900/10 dark:bg-amber-200/10" />

                            <nav className="flex flex-col gap-1.5 px-4">
                                {NAV_ITEMS.map((item) => {
                                    const active = isActiveLink(item.href);

                                    return (
                                        <Button
                                            key={item.href}
                                            asChild
                                            variant="ghost"
                                            onClick={() =>
                                                setMobileMenuOpen(false)
                                            }
                                            className={cn(
                                                'justify-start rounded-xl py-5 text-base font-medium',
                                                active
                                                    ? 'bg-amber-800 text-amber-50 hover:bg-amber-900 hover:text-amber-50 dark:bg-amber-500 dark:text-stone-950'
                                                    : 'text-stone-800 hover:bg-amber-900/8 dark:text-amber-50 dark:hover:bg-amber-400/10',
                                            )}
                                        >
                                            <Link href={item.href}>
                                                {item.label}
                                            </Link>
                                        </Button>
                                    );
                                })}
                            </nav>

                            <div className="mt-auto flex flex-col gap-3 p-4">
                                <div className="rounded-xl border border-amber-900/10 bg-amber-100/60 p-3.5 text-xs text-stone-700 dark:border-amber-200/10 dark:bg-amber-950/40 dark:text-amber-200/90">
                                    <div className="flex items-center gap-1.5 font-semibold text-amber-900 dark:text-amber-300">
                                        <Sparkles className="size-3.5" />
                                        Jam Buka Toko
                                    </div>
                                    <p className="mt-1">
                                        Setiap hari · 06:30 – 20:30 WIB
                                    </p>
                                </div>

                                {currentUser ? (
                                    <div className="flex flex-col gap-2">
                                        {isAdmin && (
                                            <Button
                                                asChild
                                                onClick={() =>
                                                    setMobileMenuOpen(false)
                                                }
                                                className="w-full rounded-full bg-stone-900 text-amber-50 hover:bg-stone-800 dark:bg-amber-400 dark:text-stone-950"
                                            >
                                                <Link href="/admin/orders">
                                                    <ShieldCheck className="size-4" />
                                                    Panel Admin
                                                </Link>
                                            </Button>
                                        )}
                                        <Button
                                            asChild
                                            onClick={() =>
                                                setMobileMenuOpen(false)
                                            }
                                            className="w-full rounded-full bg-amber-800 text-amber-50 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950"
                                        >
                                            <Link href={profileEdit.url()}>
                                                <UserIcon className="size-4" />
                                                Profil ({firstName})
                                            </Link>
                                        </Button>
                                        <Button
                                            asChild
                                            variant="outline"
                                            onClick={() =>
                                                setMobileMenuOpen(false)
                                            }
                                            className="w-full rounded-full border-amber-900/20"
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
                                ) : (
                                    <div className="grid grid-cols-2 gap-2">
                                        <Button
                                            asChild
                                            variant="outline"
                                            onClick={() =>
                                                setMobileMenuOpen(false)
                                            }
                                            className="w-full rounded-full border-amber-900/20"
                                        >
                                            <Link href={login.url()}>
                                                Masuk
                                            </Link>
                                        </Button>
                                        <Button
                                            asChild
                                            onClick={() =>
                                                setMobileMenuOpen(false)
                                            }
                                            className="w-full rounded-full bg-amber-800 text-amber-50 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950"
                                        >
                                            <Link href={register.url()}>
                                                Daftar
                                            </Link>
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
