export type BakeryCategory =
    | 'Semua'
    | 'Roti Manis'
    | 'Roti Gurih'
    | 'Roti Tawar'
    | 'Pastry'
    | 'Pizza';

export type BackendProduct = {
    id: number;
    name: string;
    price: number;
    description?: string;
    category?: Exclude<BakeryCategory, 'Semua'>;
    image?: string;
    badge?: string;
    weight?: string;
    bakedAt?: string;
    ingredients?: string[];
};

export type BakeryProduct = {
    id: number;
    name: string;
    price: number;
    description: string;
    category: Exclude<BakeryCategory, 'Semua'>;
    image: string;
    badge?: string;
    weight: string;
    bakedAt: string;
    ingredients: string[];
    fromBackend?: boolean;
};

export type CartItem = {
    product: BakeryProduct;
    quantity: number;
};

export type OvenScheduleItem = {
    id: string;
    time: string;
    label: string;
    title: string;
    items: string[];
    highlight: string;
};

export type BakingStep = {
    number: string;
    title: string;
    description: string;
    detail: string;
};

export type TestimonialItem = {
    id: string;
    name: string;
    role: string;
    initials: string;
    quote: string;
    favorite: string;
};

type ProductPreset = Omit<BakeryProduct, 'id' | 'name' | 'price'>;

const PRODUCT_PRESETS: Array<{ match: RegExp; preset: ProductPreset }> = [
    {
        match: /cokelat|coklat|choco/i,
        preset: {
            description:
                'Roti empuk berbalut taburan kakao tipis dengan isian cokelat hitam lumer yang hangat di setiap gigitan.',
            category: 'Roti Manis',
            image: '/images/bakery/roti-cokelat.jpg',
            badge: 'Terlaris',
            weight: '110 gr',
            bakedAt: '06:30 & 14:00',
            ingredients: [
                'Tepung protein tinggi',
                'Dark chocolate compound',
                'Mentega tawar',
                'Susu segar',
            ],
        },
    },
    {
        match: /keju|cheese/i,
        preset: {
            description:
                'Adonan susu lembut dengan topping keju cheddar parut melimpah yang dipanggang hingga keemasan dan harum.',
            category: 'Roti Manis',
            image: '/images/bakery/roti-keju.jpg',
            badge: 'Favorit Keluarga',
            weight: '115 gr',
            bakedAt: '06:30 & 14:00',
            ingredients: [
                'Keju cheddar matang',
                'Susu full cream',
                'Mentega pilihan',
                'Gula aren halus',
            ],
        },
    },
    {
        match: /tawar|loaf|gandum/i,
        preset: {
            description:
                'Roti tawar bergaya Hokkaido dengan serat halus selembut kapas dan aroma susu hangat, cocok untuk sarapan keluarga.',
            category: 'Roti Tawar',
            image: '/images/bakery/roti-tawar.jpg',
            badge: 'Tanpa Pengawet',
            weight: '420 gr (10 potong)',
            bakedAt: '06:00 Pagi',
            ingredients: [
                'Tepung terigu Jepang',
                'Susu murni',
                'Ragi alami',
                'Sedikit garam laut',
            ],
        },
    },
    {
        match: /sobek|milk/i,
        preset: {
            description:
                'Roti sobek klasik berisi krim susu vanila yang lembut ditarik, ideal dinikmati bersama teh atau kopi sore.',
            category: 'Roti Manis',
            image: '/images/bakery/roti-sobek.jpg',
            badge: 'Resep Mama',
            weight: '340 gr (6 bagian)',
            bakedAt: '07:00 & 15:00',
            ingredients: [
                'Krim susu vanila',
                'Mentega asli',
                'Telur kampung',
                'Ragi pilihan',
            ],
        },
    },
    {
        match: /abon|sapi|gurih/i,
        preset: {
            description:
                'Roti oval empuk beroles saus krim gurih dengan taburan abon sapi pilihan dan wijen sangrai yang renyah.',
            category: 'Roti Gurih',
            image: '/images/bakery/roti-abon.jpg',
            badge: 'Gurih Nikmat',
            weight: '120 gr',
            bakedAt: '09:30 & 15:30',
            ingredients: [
                'Abon sapi premium',
                'Saus krim manis-gurih',
                'Wijen putih sangrai',
                'Adonan roti lembut',
            ],
        },
    },
    {
        match: /croissant|pastry|cinnamon|danish/i,
        preset: {
            description:
                'Lapisan demi lapisan pastry mentega Prancis yang renyah di luar dan lembut berongga di dalam.',
            category: 'Pastry',
            image: '/images/bakery/croissant-pastry.jpg',
            badge: 'Baru Keluar Oven',
            weight: '85 gr',
            bakedAt: '08:00 & 13:30',
            ingredients: [
                'Mentega Prancis 82%',
                'Tepung pastry',
                'Fermentasi dingin 18 jam',
                'Garam laut halus',
            ],
        },
    },
];

const SHOWCASE_PRODUCTS: BakeryProduct[] = [
    {
        id: 101,
        name: 'Roti Sobek Susu Mama',
        price: 24000,
        description:
            'Roti sobek hangat bertekstur selembut kapas dengan aroma mentega dan susu murni—resep keluarga yang selalu dirindukan.',
        category: 'Roti Manis',
        image: '/images/bakery/roti-sobek.jpg',
        badge: 'Resep Mama',
        weight: '340 gr (6 bagian)',
        bakedAt: '07:00 & 15:00',
        ingredients: [
            'Susu murni',
            'Mentega tawar',
            'Telur ayam segar',
            'Ekstrak vanila alami',
        ],
    },
    {
        id: 102,
        name: 'Roti Abon Sapi Wijen',
        price: 12000,
        description:
            'Perpaduan roti lembut, saus krim gurih tipis, dan taburan melimpah abon sapi kualitas utama dengan wijen sangrai.',
        category: 'Roti Gurih',
        image: '/images/bakery/roti-abon.jpg',
        badge: 'Gurih Favorit',
        weight: '120 gr',
        bakedAt: '09:30 & 15:30',
        ingredients: [
            'Abon sapi asli',
            'Saus krim racikan sendiri',
            'Wijen sangrai',
            'Tepung protein tinggi',
        ],
    },
    {
        id: 103,
        name: 'Croissant Mentega Emas',
        price: 18000,
        description:
            'Pastry berlapis renyah hasil fermentasi dingin 18 jam menggunakan mentega murni, harum karamel saat baru keluar oven.',
        category: 'Pastry',
        image: '/images/bakery/croissant-pastry.jpg',
        badge: 'Batch Terbatas',
        weight: '85 gr',
        bakedAt: '08:00 & 13:30',
        ingredients: [
            'Mentega Prancis 82%',
            'Tepung pastry pilihan',
            'Ragi alami',
            'Susu segar',
        ],
    },
];

function formatTitleCase(name: string): string {
    return name.replace(/\b\w/g, (char) => char.toUpperCase());
}

function getPresetForName(name: string): ProductPreset {
    const matched = PRODUCT_PRESETS.find((item) => item.match.test(name));
    if (matched) {
        return matched.preset;
    }

    return {
        description:
            'Roti hangat buatan tangan yang dipanggang setiap pagi dengan bahan-bahan segar pilihan tanpa bahan pengawet.',
        category: 'Roti Manis',
        image: '/images/bakery/hero-bakery.jpg',
        badge: 'Panggang Harian',
        weight: '110 gr',
        bakedAt: '07:00 Pagi',
        ingredients: [
            'Tepung terigu pilihan',
            'Mentega asli',
            'Susu segar',
            'Ragi alami',
        ],
    };
}

/**
 * Normalizes product payloads from Laravel/Inertia backend (supporting either
 * `products` or `product`) while enriching minimal items with editorial UI data.
 */
export function normalizeBakeryProducts(
    incoming?: BackendProduct[],
): BakeryProduct[] {
    if (Array.isArray(incoming)) {
        return incoming.map((item) => {
            const preset = getPresetForName(item.name);

            return {
                id: item.id,
                name: formatTitleCase(item.name),
                price: item.price,
                description: item.description ?? preset.description,
                category: item.category ?? preset.category,
                image: item.image ?? preset.image,
                badge: item.badge ?? preset.badge,
                weight: item.weight ?? preset.weight,
                bakedAt: item.bakedAt ?? preset.bakedAt,
                ingredients: item.ingredients ?? preset.ingredients,
                fromBackend: true,
            };
        });
    }

    const fallbackStarter: BakeryProduct[] = [
        {
            id: 1,
            name: 'Roti Cokelat',
            price: 8000,
            ...getPresetForName('Roti Cokelat'),
        },
        {
            id: 2,
            name: 'Roti Keju',
            price: 9000,
            ...getPresetForName('Roti Keju'),
        },
        {
            id: 3,
            name: 'Roti Tawar',
            price: 15000,
            ...getPresetForName('Roti Tawar'),
        },
    ];

    return [...fallbackStarter, ...SHOWCASE_PRODUCTS];
}

export const BAKERY_CATEGORIES: BakeryCategory[] = [
    'Semua',
    'Roti Manis',
    'Roti Gurih',
    'Roti Tawar',
    'Pastry',
];

export const BAKING_STEPS: BakingStep[] = [
    {
        number: '01',
        title: 'Bahan Segar Pilihan',
        description:
            'Kami hanya menggunakan mentega asli, susu murni, dan tepung berprotein tinggi tanpa pemutih atau pengawet buatan.',
        detail: '100% tanpa pengawet & pelembut sintetis',
    },
    {
        number: '02',
        title: 'Fermentasi Perlahan',
        description:
            'Setiap adonan diistirahatkan hingga mengembang alami agar serat roti lebih lembut, ringan, dan mudah dicerna.',
        detail: 'Proses proofing sabar 4–18 jam',
    },
    {
        number: '03',
        title: 'Dipanggang Tiga Kali Sehari',
        description:
            'Kami memanggang dalam batch kecil pada pagi, siang, dan sore hari agar roti selalu hangat saat tiba di tangan Anda.',
        detail: 'Hangat langsung dari oven batu',
    },
];

export const OVEN_SCHEDULE: OvenScheduleItem[] = [
    {
        id: 'morning',
        time: '06:30 WIB',
        label: 'Batch Pagi',
        title: 'Sarapan Hangat Keluarga',
        items: ['Roti Tawar Lembut', 'Roti Cokelat Lumer', 'Roti Keju Susu'],
        highlight: 'Siap menemani kopi dan teh pagi Anda.',
    },
    {
        id: 'midday',
        time: '10:00 WIB',
        label: 'Batch Siang',
        title: 'Pastry & Roti Gurih',
        items: ['Croissant Mentega Emas', 'Roti Abon Sapi Wijen'],
        highlight: 'Renyah berlapis, cocok untuk camilan kantor.',
    },
    {
        id: 'afternoon',
        time: '15:00 WIB',
        label: 'Batch Sore',
        title: 'Oleh-Oleh Pulang Kerja',
        items: ['Roti Sobek Susu Mama', 'Roti Cokelat & Keju Isi Ulang'],
        highlight: 'Hangat sempurna untuk dibawa pulang ke rumah.',
    },
];

export const TESTIMONIALS: TestimonialItem[] = [
    {
        id: 't1',
        name: 'Nadia Kusuma',
        role: 'Pelanggan Tetap · 3 Tahun',
        initials: 'NK',
        quote: 'Roti Cokelat dan Roti Tawarnya benar-benar empuk sampai keesokan harinya. Anak-anak selalu minta bekal dari Roti Mama setiap pagi.',
        favorite: 'Roti Cokelat Lumer',
    },
    {
        id: 't2',
        name: 'Bima Pratama',
        role: 'Penikmat Kopi & Pastry',
        initials: 'BP',
        quote: 'Aroma mentega di Croissant-nya juara. Datang jam 10 pagi saat baru keluar oven itu momen terbaik minggu ini.',
        favorite: 'Croissant Mentega Emas',
    },
    {
        id: 't3',
        name: 'Ibu Ratna Sari',
        role: 'Pesanan Arisan & Keluarga',
        initials: 'RS',
        quote: 'Roti Sobek Susunya lembut sekali dan manisnya pas, tidak bikin enek. Kemasannya juga rapi untuk hantaran keluarga.',
        favorite: 'Roti Sobek Susu Mama',
    },
];

export function formatRupiah(amount: number): string {
    return `Rp ${amount.toLocaleString('id-ID')}`;
}
