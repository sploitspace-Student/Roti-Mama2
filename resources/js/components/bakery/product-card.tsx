import { Clock, Eye, Plus, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { formatRupiah, type BakeryProduct } from '@/data/bakery-catalog';

type ProductCardProps = {
    product: BakeryProduct;
    index: number;
    onAddToCart: (product: BakeryProduct) => void;
    onSelectProduct: (product: BakeryProduct) => void;
};

export function ProductCard({
    product,
    index,
    onAddToCart,
    onSelectProduct,
}: ProductCardProps) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 34, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: 0.55,
                delay: (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
                y: -8,
                transition: { type: 'spring', stiffness: 320, damping: 24 },
            }}
            className="h-full"
        >
            <Card className="group flex h-full flex-col gap-0 overflow-hidden rounded-2xl border-amber-900/12 bg-white/95 py-0 shadow-sm transition-shadow duration-300 hover:border-amber-700/30 hover:shadow-xl hover:shadow-amber-950/10 dark:border-amber-200/12 dark:bg-[#241A13] dark:hover:border-amber-400/30 dark:hover:shadow-black/40">
                <div
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectProduct(product)}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            onSelectProduct(product);
                        }
                    }}
                    className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-amber-100/70 focus:outline-none dark:bg-stone-800"
                >
                    <motion.img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {product.badge && (
                            <Badge className="rounded-full border-0 bg-[#FAF5EE]/95 px-2.5 py-1 text-[11px] font-semibold text-amber-900 shadow-sm backdrop-blur-sm dark:bg-stone-950/90 dark:text-amber-300">
                                <Sparkles className="size-3 text-amber-700 dark:text-amber-400" />
                                {product.badge}
                            </Badge>
                        )}
                    </div>

                    <div className="absolute right-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-stone-900 shadow-md backdrop-blur-sm dark:bg-stone-900/95 dark:text-amber-50">
                            <Eye className="size-3.5 text-amber-800 dark:text-amber-400" />
                            Lihat Detail
                        </span>
                    </div>

                    <div className="absolute bottom-3 left-3">
                        <span className="inline-flex items-center gap-1 rounded-full bg-stone-950/65 px-2.5 py-1 text-[11px] font-medium text-amber-50 backdrop-blur-sm">
                            <Clock className="size-3 text-amber-300" />
                            {product.bakedAt}
                        </span>
                    </div>
                </div>

                <CardContent className="flex flex-1 flex-col gap-2.5 px-5 pt-5 pb-4">
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-amber-800/85 uppercase dark:text-amber-400/90">
                            {product.category}
                        </span>
                        <span className="text-xs text-stone-500 dark:text-stone-400">
                            {product.weight}
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left font-display text-xl leading-snug font-semibold text-stone-900 transition-colors hover:text-amber-800 dark:text-amber-50 dark:hover:text-amber-300"
                    >
                        {product.name}
                    </button>

                    <p className="line-clamp-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                        {product.description}
                    </p>
                </CardContent>

                <CardFooter className="mt-auto flex items-center justify-between gap-3 border-t border-amber-900/8 px-5 py-4 dark:border-amber-200/8">
                    <div className="flex flex-col">
                        <span className="text-[11px] text-stone-500 dark:text-stone-400">
                            Harga
                        </span>
                        <span className="text-lg font-bold tracking-tight text-amber-900 dark:text-amber-300">
                            {formatRupiah(product.price)}
                        </span>
                    </div>

                    <motion.div
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.94 }}
                    >
                        <Button
                            type="button"
                            size="sm"
                            onClick={() => onAddToCart(product)}
                            className="rounded-full bg-amber-800 px-4 text-amber-50 shadow-sm hover:bg-amber-900 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
                        >
                            <Plus className="size-4" />
                            Tambah
                        </Button>
                    </motion.div>
                </CardFooter>
            </Card>
        </motion.div>
    );
}
