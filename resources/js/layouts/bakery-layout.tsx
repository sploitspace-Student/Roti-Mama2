import { usePage } from '@inertiajs/react';
import { useEffect, type ReactNode } from 'react';
import {
    BakeryCartProvider,
    useBakeryCart,
} from '@/components/bakery/bakery-cart-context';
import { BakeryFooter } from '@/components/bakery/bakery-footer';
import { BakeryNavbar } from '@/components/bakery/bakery-navbar';
import { CartSheet } from '@/components/bakery/cart-sheet';
import { useLenisScroll } from '@/hooks/use-lenis-scroll';

function BakeryShell({ children }: { children: ReactNode }) {
    const { scrollTo } = useLenisScroll();
    const { url } = usePage();
    const {
        items,
        cartCount,
        cartOpen,
        setCartOpen,
        updateQuantity,
        removeItem,
        clearCart,
    } = useBakeryCart();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [url]);

    return (
        <div className="flex min-h-screen flex-col bg-[#FAF5EE] text-stone-900 selection:bg-amber-200 selection:text-amber-950 dark:bg-[#19120D] dark:text-amber-50">
            <BakeryNavbar
                cartCount={cartCount}
                onOpenCart={() => setCartOpen(true)}
            />

            <main className="flex-1 pt-20">{children}</main>

            <BakeryFooter onScrollTop={() => scrollTo(0)} />

            <CartSheet
                open={cartOpen}
                onOpenChange={setCartOpen}
                items={items}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeItem}
                onClearCart={() => clearCart()}
            />
        </div>
    );
}

export default function BakeryLayout({ children }: { children: ReactNode }) {
    return (
        <BakeryCartProvider>
            <BakeryShell>{children}</BakeryShell>
        </BakeryCartProvider>
    );
}
