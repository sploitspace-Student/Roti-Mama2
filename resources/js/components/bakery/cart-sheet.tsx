import { Link } from '@inertiajs/react';
import { Minus, Plus, ShoppingBag, Sparkles, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { formatRupiah, type CartItem } from '@/data/bakery-catalog';

type CartSheetProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    items: CartItem[];
    onUpdateQuantity: (productId: number, delta: number) => void;
    onRemoveItem: (productId: number) => void;
    onClearCart: () => void;
};

export function CartSheet({
    open,
    onOpenChange,
    items,
    onUpdateQuantity,
    onRemoveItem,
    onClearCart,
}: CartSheetProps) {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
    );

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent
                side="right"
                data-lenis-prevent
                className="flex w-full flex-col border-amber-900/12 bg-[#FAF5EE] sm:max-w-md dark:border-amber-200/12 dark:bg-[#19120D]"
            >
                <SheetHeader className="pb-2 text-left">
                    <div className="flex items-center gap-2">
                        <SheetTitle className="font-display text-2xl text-stone-900 dark:text-amber-50">
                            Keranjang Roti
                        </SheetTitle>
                        {totalItems > 0 && (
                            <Badge className="rounded-full bg-amber-800 text-amber-50 dark:bg-amber-500 dark:text-stone-950">
                                {totalItems} item
                            </Badge>
                        )}
                    </div>
                    <SheetDescription className="text-stone-600 dark:text-stone-400">
                        Pilihan roti hangat Anda hari ini dari Dapur Roti Mama.
                    </SheetDescription>
                </SheetHeader>

                <Separator className="bg-amber-900/10 dark:bg-amber-200/10" />

                <div className="flex-1 overflow-y-auto px-4 py-2">
                    {items.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
                            <div className="flex size-16 items-center justify-center rounded-full bg-amber-900/8 text-amber-800 dark:bg-amber-400/10 dark:text-amber-400">
                                <ShoppingBag className="size-7" />
                            </div>
                            <p className="font-display text-lg font-semibold text-stone-900 dark:text-amber-50">
                                Keranjang Masih Kosong
                            </p>
                            <p className="max-w-xs text-sm text-stone-600 dark:text-stone-400">
                                Pilih roti favorit Anda dari etalase untuk mulai
                                meracik pesanan hangat hari ini.
                            </p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            <AnimatePresence initial={false}>
                                {items.map(({ product, quantity }) => (
                                    <motion.div
                                        key={product.id}
                                        layout
                                        initial={{ opacity: 0, x: 24 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -24, height: 0 }}
                                        transition={{ duration: 0.25 }}
                                        className="flex items-center gap-3.5 rounded-2xl border border-amber-900/10 bg-white/90 p-3 shadow-xs dark:border-amber-200/10 dark:bg-[#241A13]"
                                    >
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="size-16 shrink-0 rounded-xl object-cover"
                                        />

                                        <div className="min-w-0 flex-1">
                                            <p className="truncate font-semibold text-stone-900 dark:text-amber-50">
                                                {product.name}
                                            </p>
                                            <p className="text-xs text-amber-800 dark:text-amber-400">
                                                {formatRupiah(product.price)}
                                            </p>

                                            <div className="mt-2 flex items-center justify-between">
                                                <div className="flex items-center gap-1 rounded-full border border-amber-900/15 bg-[#FAF5EE] p-0.5 dark:border-amber-200/15 dark:bg-stone-900">
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        aria-label={`Kurangi ${product.name}`}
                                                        onClick={() =>
                                                            onUpdateQuantity(
                                                                product.id,
                                                                -1,
                                                            )
                                                        }
                                                        className="size-6 rounded-full"
                                                    >
                                                        <Minus className="size-3" />
                                                    </Button>
                                                    <span className="min-w-6 text-center text-xs font-semibold">
                                                        {quantity}
                                                    </span>
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        aria-label={`Tambah ${product.name}`}
                                                        onClick={() =>
                                                            onUpdateQuantity(
                                                                product.id,
                                                                1,
                                                            )
                                                        }
                                                        className="size-6 rounded-full"
                                                    >
                                                        <Plus className="size-3" />
                                                    </Button>
                                                </div>

                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    aria-label={`Hapus ${product.name}`}
                                                    onClick={() =>
                                                        onRemoveItem(product.id)
                                                    }
                                                    className="size-7 rounded-full text-stone-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
                                                >
                                                    <Trash2 className="size-3.5" />
                                                </Button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}
                </div>

                {items.length > 0 && (
                    <SheetFooter className="border-t border-amber-900/10 bg-white/70 pt-4 dark:border-amber-200/10 dark:bg-stone-950/40">
                        <div className="flex w-full flex-col gap-3">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-stone-600 dark:text-stone-400">
                                    Total Pesanan ({totalItems} roti)
                                </span>
                                <span className="text-lg font-bold text-amber-900 dark:text-amber-300">
                                    {formatRupiah(totalPrice)}
                                </span>
                            </div>

                            <motion.div whileTap={{ scale: 0.98 }}>
                                <Button
                                    asChild
                                    onClick={() => onOpenChange(false)}
                                    className="w-full rounded-full bg-amber-800 py-5 text-sm font-semibold text-amber-50 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                                >
                                    <Link href="/open-order">
                                        <Sparkles className="size-4" />
                                        Lanjutkan ke Open Order
                                    </Link>
                                </Button>
                            </motion.div>

                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={onClearCart}
                                className="w-full rounded-full text-xs text-stone-500 hover:text-stone-800 dark:text-stone-400"
                            >
                                Kosongkan Keranjang
                            </Button>
                        </div>
                    </SheetFooter>
                )}
            </SheetContent>
        </Sheet>
    );
}
