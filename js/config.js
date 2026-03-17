/* METANOIA UNLIMITED — CENTRAL SITE CONFIGURATION
   All links, assets, socials, copy, and integrations in one place.
   Edit values here — they auto-populate across all pages. */

var siteConfig = {
    brandName: 'Metanoia Unlimited LLC',
    founderName: 'HaChazal',
    founderSubtitle: 'The great sage sent from HaShem to find balance in the chaos',
    tagline: 'Find balance in the chaos',

    /* NAVIGATION */
    nav: {
        home: '/',
        vision: '/pages/vision.html',
        metaverse: '/pages/metaverse.html',
        leviathan: '/pages/leviathan.html',
        shop: '/pages/shop.html',
        contact: '/pages/contact.html',
        portals: '/portals/contractors/'
    },

    /* EXTERNAL LINKS — paste your real URLs here */
    discordInviteUrl: 'PASTE_DISCORD_LINK_HERE',
    contactEmail: 'PASTE_EMAIL_HERE',
    phoneNumber: 'PASTE_PHONE_HERE',

    socialLinks: {
        instagram: 'PASTE_URL_HERE',
        tiktok: 'PASTE_URL_HERE',
        youtube: 'PASTE_URL_HERE',
        x: 'PASTE_URL_HERE',
        facebook: 'PASTE_URL_HERE',
        discord: 'PASTE_URL_HERE'
    },

    /* ASSETS — drop files in assets/ folder and update paths here */
    assets: {
        homeHeroImage: '',
        visionVideo: 'assets/blended_video_final.mp4',
        visionQRCodeImage: 'assets/discord_qr_new.png',
        metaverseVideo: '',
        metaverseQRCodeImage: 'assets/discord_qr_new.png',
        leviathanHeroImage: '',
        discordQR: 'assets/discord_qr_new.png'
    },

    /* SHOPIFY — paste your store credentials here */
    shopify: {
        storeDomain: 'PASTE_SHOPIFY_DOMAIN_HERE',
        storefrontAccessToken: 'PASTE_TOKEN_HERE',
        collectionHandle: 'all'
    },

    /* MOCK PRODUCTS — shown when Shopify is not connected */
    mockProducts: [
        { title: 'Metanoia Vision Tee', price: '$34.99', image: '', tag: 'Best Seller' },
        { title: 'Leviathan Command Hoodie', price: '$64.99', image: '', tag: 'New' },
        { title: 'HaChazal Signature Cap', price: '$29.99', image: '', tag: 'Limited' },
        { title: 'Tikkun O\'lam Poster', price: '$19.99', image: '', tag: '' },
        { title: 'Metaverse Member Pin', price: '$12.99', image: '', tag: 'Exclusive' },
        { title: 'Cosmic Balance Journal', price: '$24.99', image: '', tag: '' }
    ],

    /* DISCLAIMER TEXT — required on all crypto/giveaway/rewards sections */
    disclaimer: 'This section reflects current project vision and draft public messaging. Final program details, technical specifications, eligibility rules, and legal terms are subject to change before official launch.'
};
