import { Link } from '@inertiajs/react';
import { ArrowUp, Clock, MapPin, Phone, Wheat } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FOOTER_LINKS = [
    { label: 'Welcome', href: '/' },
    { label: 'Home', href: '/home' },
    { label: 'Menu Roti', href: '/menu' },
    { label: 'Jadwal Oven', href: '/jadwal' },
    { label: 'Open Order', href: '/open-order' },
];

type BakeryFooterProps = {
    onScrollTop: () => void;
};

export function BakeryFooter({ onScrollTop }: BakeryFooterProps) {
    return (
        <footer className="border-t border-amber-900/10 bg-[#EFE4D5]/75 dark:border-amber-200/10 dark:bg-[#150F0B]">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid gap-10 md:grid-cols-12">
                    <div className="flex flex-col gap-4 md:col-span-4">
                        <Link
                            href="/"
                            className="inline-flex w-fit items-center gap-3"
                        >
                            <span className="flex size-10 items-center justify-center rounded-full bg-amber-800 text-amber-50 dark:bg-amber-500 dark:text-stone-950">
                                <Wheat className="size-5" />
                            </span>
                            <div>
                                <p className="font-display text-xl font-bold text-stone-900 dark:text-amber-50">
                                    Roti Mama
                                </p>
                                <p className="text-[11px] font-medium tracking-[0.18em] text-amber-800/80 uppercase dark:text-amber-300/80">
                                    Artisan Bakery
                                </p>
                            </div>
                        </Link>
                        <p className="max-w-xs text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                            Roti hangat buatan tangan dari resep keluarga tanpa
                            pengawet, dipanggang tiga kali sehari untuk
                            menemani momen Anda.
                        </p>
                    </div>

                    <div className="md:col-span-4">
                        <p className="text-xs font-semibold tracking-[0.18em] text-amber-900 uppercase dark:text-amber-400">
                            Halaman
                        </p>
                        <nav
                            aria-label="Navigasi footer"
                            className="mt-4 grid grid-cols-2 gap-2.5"
                        >
                            {FOOTER_LINKS.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-sm text-stone-700 transition-colors hover:text-amber-800 dark:text-stone-300 dark:hover:text-amber-300"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="flex flex-col gap-3 md:col-span-4">
                        <p className="text-xs font-semibold tracking-[0.18em] text-amber-900 uppercase dark:text-amber-400">
                            Toko &amp; Kontak
                        </p>
                        <div className="mt-1 flex flex-col gap-2.5 text-sm text-stone-600 dark:text-stone-300">
                            <p className="flex items-start gap-2.5">
                                <MapPin className="mt-0.5 size-4 shrink-0 text-amber-800 dark:text-amber-400" />
                                <span>
                                    Jl. Melati Hangat No. 18, Kebayoran Baru,
                                    Jakarta Selatan
                                </span>
                            </p>
                            <p className="flex items-center gap-2.5">
                                <Clock className="size-4 shrink-0 text-amber-800 dark:text-amber-400" />
                                <span>Senin – Minggu · 06:30 – 20:30 WIB</span>
                            </p>
                            <p className="flex items-center gap-2.5">
                                <Phone className="size-4 shrink-0 text-amber-800 dark:text-amber-400" />
                                <span>0812-3456-7890 · halo@rotimama.id</span>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-amber-900/10 pt-6 sm:flex-row dark:border-amber-200/10">
                    <p className="text-xs text-stone-600 dark:text-stone-400">
                        © {new Date().getFullYear()} Roti Mama Bakery. Dibuat
                        dengan hangat.
                    </p>

                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={onScrollTop}
                        className="rounded-full border-amber-900/15 bg-white/80 text-stone-800 hover:bg-amber-50 dark:border-amber-200/15 dark:bg-stone-900 dark:text-amber-50"
                    >
                        <ArrowUp className="size-3.5" />
                        Ke Atas
                    </Button>
                </div>
            </div>
        </footer>
    );
}
