/* ─────────────────────────────────────────────
   METANOIA UNLIMITED LLC — CENTRAL CONFIG
   Edit values here → auto-populates across site.
   ───────────────────────────────────────────── */

export const siteConfig = {
    brandName: 'Metanoia Unlimited LLC',
    founderName: 'HaChazal',
    founderSubtitle: 'The great sage sent from HaShem to find balance in the chaos',
    tagline: 'Find balance in the chaos',

    /* ── Navigation ── */
    nav: [
        { label: 'Home', href: '/', external: false },
        { label: 'Vision', href: '/vision', external: false },
        { label: 'Metaverse', href: '/metaverse', external: false },
        { label: '🐉 Leviathan App', href: 'https://leviathan.metanoiaunlimited.com', external: true },
        { label: 'Shop', href: '/shop', external: false },
        { label: 'Contact', href: '/contact', external: false },
    ],

    /* ── Project Subdomains — used on home hub ── */
    projects: [
        {
            name: '🐉 Leviathan AI',
            tagline: 'The unified AI command hub',
            description: 'Control AI agents, orchestrators, robotics, IoT, neural interfaces, crypto, and more — all from one command center.',
            url: 'https://leviathan.metanoiaunlimited.com',
            status: 'LIVE',
            statusColor: 'text-green-400',
            tag: 'Software',
        },
        {
            name: '🌌 Metaverse',
            tagline: 'Membership & community hub',
            description: 'Join the movement. Exclusive membership tiers, early access rewards, and community for the first 100.',
            url: '/metaverse',
            status: 'COMING SOON',
            statusColor: 'text-yellow-400',
            tag: 'Community',
        },
        {
            name: '🔮 Vision Portal',
            tagline: 'See the future we\'re building',
            description: 'The 10-year Tikkun O\'lam mission — vertical gardens, carbon towers, AI + robotics fusion, wealth restoration.',
            url: '/vision',
            status: 'LIVE',
            statusColor: 'text-green-400',
            tag: 'Mission',
        },
        {
            name: '💰 LVTN + Moshe',
            tagline: 'The Leviathan blockchain ecosystem',
            description: 'LVTN utility token and Moshe community coin — launching on the native LVTN blockchain.',
            url: 'https://leviathan.metanoiaunlimited.com/crypto',
            status: 'IN DEVELOPMENT',
            statusColor: 'text-yellow-400',
            tag: 'Crypto',
        },
    ],

    /* ── Video Slots — paste YouTube embed IDs ── */
    videos: [
        { title: 'What is Metanoia Unlimited?', youtubeId: 'PASTE_YOUTUBE_ID', placeholder: true },
        { title: 'HaChazal — The Vision', youtubeId: 'PASTE_YOUTUBE_ID', placeholder: true },
        { title: 'Leviathan AI Demo', youtubeId: 'PASTE_YOUTUBE_ID', placeholder: true },
    ],

    /* ── External Links — paste real URLs ── */
    discordInviteUrl: 'PASTE_DISCORD_LINK_HERE',
    contactEmail: 'PASTE_EMAIL_HERE',
    phoneNumber: 'PASTE_PHONE_HERE',

    socialLinks: {
        instagram: 'PASTE_URL_HERE',
        tiktok: 'PASTE_URL_HERE',
        youtube: 'PASTE_URL_HERE',
        x: 'PASTE_URL_HERE',
        facebook: 'PASTE_URL_HERE',
        discord: 'PASTE_URL_HERE',
    },

    /* ── Assets — drop files into public/ ── */
    assets: {
        homeHeroImage: '/hero-metanoia.png',
        visionVideo: '/blended_video_final.mp4',
        visionQRCodeImage: '/discord_qr_new.png',
        metaverseVideo: '',
        metaverseHeroImage: '/hero-metaverse.png',
        metaverseQRCodeImage: '/discord_qr_new.png',
        leviathanHeroImage: '/hero-leviathan.png',
        leviathanBodyImage: '/leviathan-body.png',
        discordQR: '/discord_qr_new.png',
    },

    /* ── Shopify — paste store credentials ── */
    shopify: {
        storeDomain: 'PASTE_SHOPIFY_DOMAIN_HERE',
        storefrontAccessToken: 'PASTE_TOKEN_HERE',
        collectionHandle: 'all',
    },
} as const;

/* ── Mock products shown when Shopify is not connected ── */
export const mockProducts = [
    { id: '1', title: 'Metanoia Vision Tee', price: '34.99', image: '', tag: 'Best Seller' },
    { id: '2', title: 'Leviathan Command Hoodie', price: '64.99', image: '', tag: 'New' },
    { id: '3', title: 'HaChazal Signature Cap', price: '29.99', image: '', tag: 'Limited' },
    { id: '4', title: 'Tikkun O\'lam Poster', price: '19.99', image: '', tag: '' },
    { id: '5', title: 'Metaverse Member Pin', price: '12.99', image: '', tag: 'Exclusive' },
    { id: '6', title: 'Cosmic Balance Journal', price: '24.99', image: '', tag: '' },
];

/* ── Disclaimer — required on giveaway/crypto/rewards sections ── */
export const disclaimer =
    'This section reflects current project vision and draft public messaging. Final program details, technical specifications, eligibility rules, and legal terms are subject to change before official launch.';
