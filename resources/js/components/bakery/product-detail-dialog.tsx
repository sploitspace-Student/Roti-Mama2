import { Clock, Minus, Plus, ShoppingBag, Sparkles, Scale } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { formatRupiah, type BakeryProduct } from '@/data/bakery-catalog';

type ProductDetailDialogProps = {
    product: BakeryProduct | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onAddToCart: (product: BakeryProduct, quantity: number) => void;
};

export function ProductDetailDialog({
    product,
    open,
    onOpenChange,
    onAddToCart,
}: ProductDetailDialogProps) {
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (open) {
            setQuantity(1);
        }
    }, [open, product?.id]);

    if (!product) {
        return null;
    }

    const handleConfirmAdd = () => {
        onAddToCart(product, quantity);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-xl overflow-hidden border-amber-900/15 bg-[#FAF5EE] p-0 sm:max-w-2xl dark:border-amber-200/15 dark:bg-[#201610]">
                <div className="grid sm:grid-cols-12">
                    <div className="relative aspect-[4/3] bg-amber-100 sm:col-span-5 sm:aspect-auto dark:bg-stone-800">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="size-full object-cover"
                        />
                        {product.badge && (
                            <Badge className="absolute top-3 left-3 rounded-full border-0 bg-[#FAF5EE]/95 px-2.5 py-1 text-xs font-semibold text-amber-900 shadow-sm dark:bg-stone-950/90 dark:text-amber-300">
                                <Sparkles className="size-3" />
                                {product.badge}
                            </Badge>
                        )}
                    </div>

                    <div className="flex flex-col gap-4 p-6 sm:col-span-7">
                        <DialogHeader className="text-left">
                            <span className="text-xs font-semibold tracking-[0.18em] text-amber-800 uppercase dark:text-amber-400">
                                {product.category}
                            </span>
                            <DialogTitle className="font-display text-2xl font-bold text-stone-900 dark:text-amber-50">
                                {product.name}
                            </DialogTitle>
                            <DialogDescription className="text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                                {product.description}
                            </DialogDescription>
                        </DialogHeader>

                        <div className="flex flex-wrap gap-3 text-xs text-stone-600 dark:text-stone-300">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-900/8 px-3 py-1 dark:bg-amber-400/10">
                                <Clock className="size-3.5 text-amber-800 dark:text-amber-400" />
                                Keluar oven: {product.bakedAt}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-900/8 px-3 py-1 dark:bg-amber-400/10">
                                <Scale className="size-3.5 text-amber-800 dark:text-amber-400" />
                                {product.weight}
                            </span>
                        </div>

                        <div>
                            <p className="mb-2 text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                                Bahan Utama
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {product.ingredients.map((ingredient) => (
                                    <Badge
                                        key={ingredient}
                                        variant="outline"
                                        className="rounded-full border-amber-900/15 bg-white/70 text-stone-700 dark:border-amber-200/15 dark:bg-stone-900/60 dark:text-stone-200"
                                    >
                                        {ingredient}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        <Separator className="bg-amber-900/10 dark:bg-amber-200/10" />

                        <div className="mt-auto flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-stone-500 dark:text-stone-400">
                                        Subtotal
                                    </p>
                                    <p className="text-xl font-bold text-amber-900 dark:text-amber-300">
                                        {formatRupiah(product.price * quantity)}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 rounded-full border border-amber-900/15 bg-white p-1 dark:border-amber-200/15 dark:bg-stone-900">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        aria-label="Kurangi jumlah"
                                        onClick={() =>
                                            setQuantity((prev) =>
                                                Math.max(1, prev - 1),
                                            )
                                        }
                                        className="size-7 rounded-full"
                                    >
                                        <Minus className="size-3.5" />
                                    </Button>
                                    <span className="min-w-6 text-center text-sm font-semibold text-stone-900 dark:text-amber-50">
                                        {quantity}
                                    </span>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        aria-label="Tambah jumlah"
                                        onClick={() =>
                                            setQuantity((prev) => prev + 1)
                                        }
                                        className="size-7 rounded-full"
                                    >
                                        <Plus className="size-3.5" />
                                    </Button>
                                </div>
                            </div>

                            <motion.div whileTap={{ scale: 0.97 }}>
                                <Button
                                    type="button"
                                    onClick={handleConfirmAdd}
                                    className="w-full rounded-full bg-amber-800 py-5 text-sm font-semibold text-amber-50 hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                                >
                                    <ShoppingBag className="size-4" />
                                    Masukkan ke Keranjang
                                </Button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
