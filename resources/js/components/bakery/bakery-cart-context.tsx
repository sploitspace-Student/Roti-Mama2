import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react';
import { toast } from 'sonner';
import type { BakeryProduct, CartItem } from '@/data/bakery-catalog';

const STORAGE_KEY = 'roti-mama-cart-v1';

type BakeryCartContextValue = {
    items: CartItem[];
    cartCount: number;
    totalPrice: number;
    cartOpen: boolean;
    setCartOpen: (open: boolean) => void;
    addToCart: (product: BakeryProduct, quantity?: number) => void;
    updateQuantity: (productId: number, delta: number) => void;
    setItemQuantity: (product: BakeryProduct, quantity: number) => void;
    removeItem: (productId: number) => void;
    clearCart: (silent?: boolean) => void;
};

const BakeryCartContext = createContext<BakeryCartContextValue | null>(null);

function loadStoredCart(): CartItem[] {
    if (typeof window === 'undefined') {
        return [];
    }

    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return [];
        }

        const parsed: unknown = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
            return [];
        }

        return parsed.filter(
            (entry): entry is CartItem =>
                typeof entry === 'object' &&
                entry !== null &&
                'product' in entry &&
                'quantity' in entry &&
                typeof (entry as CartItem).quantity === 'number' &&
                (entry as CartItem).quantity > 0,
        );
    } catch {
        return [];
    }
}

export function BakeryCartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>(loadStoredCart);
    const [cartOpen, setCartOpen] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }

        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            // Ignore storage quota errors in restricted browsing modes.
        }
    }, [items]);

    const addToCart = useCallback((product: BakeryProduct, quantity = 1) => {
        setItems((prev) => {
            const existing = prev.find(
                (entry) => entry.product.id === product.id,
            );
            if (existing) {
                return prev.map((entry) =>
                    entry.product.id === product.id
                        ? { ...entry, quantity: entry.quantity + quantity }
                        : entry,
                );
            }

            return [...prev, { product, quantity }];
        });

        toast.success(`${product.name} ditambahkan`, {
            description: `${quantity}x masuk ke keranjang Roti Mama.`,
            action: {
                label: 'Lihat',
                onClick: () => setCartOpen(true),
            },
        });
    }, []);

    const updateQuantity = useCallback((productId: number, delta: number) => {
        setItems((prev) =>
            prev
                .map((item) =>
                    item.product.id === productId
                        ? { ...item, quantity: item.quantity + delta }
                        : item,
                )
                .filter((item) => item.quantity > 0),
        );
    }, []);

    const setItemQuantity = useCallback(
        (product: BakeryProduct, quantity: number) => {
            setItems((prev) => {
                if (quantity <= 0) {
                    return prev.filter(
                        (item) => item.product.id !== product.id,
                    );
                }

                const existing = prev.find(
                    (entry) => entry.product.id === product.id,
                );
                if (existing) {
                    return prev.map((entry) =>
                        entry.product.id === product.id
                            ? { ...entry, quantity }
                            : entry,
                    );
                }

                return [...prev, { product, quantity }];
            });
        },
        [],
    );

    const removeItem = useCallback((productId: number) => {
        setItems((prev) =>
            prev.filter((item) => item.product.id !== productId),
        );
    }, []);

    const clearCart = useCallback((silent = false) => {
        setItems([]);
        if (!silent) {
            toast('Keranjang dikosongkan');
        }
    }, []);

    const cartCount = useMemo(
        () => items.reduce((total, item) => total + item.quantity, 0),
        [items],
    );

    const totalPrice = useMemo(
        () =>
            items.reduce(
                (total, item) => total + item.product.price * item.quantity,
                0,
            ),
        [items],
    );

    const value = useMemo<BakeryCartContextValue>(
        () => ({
            items,
            cartCount,
            totalPrice,
            cartOpen,
            setCartOpen,
            addToCart,
            updateQuantity,
            setItemQuantity,
            removeItem,
            clearCart,
        }),
        [
            items,
            cartCount,
            totalPrice,
            cartOpen,
            addToCart,
            updateQuantity,
            setItemQuantity,
            removeItem,
            clearCart,
        ],
    );

    return (
        <BakeryCartContext.Provider value={value}>
            {children}
        </BakeryCartContext.Provider>
    );
}

export function useBakeryCart(): BakeryCartContextValue {
    const context = useContext(BakeryCartContext);
    if (!context) {
        throw new Error(
            'useBakeryCart must be used within a BakeryCartProvider',
        );
    }

    return context;
}
