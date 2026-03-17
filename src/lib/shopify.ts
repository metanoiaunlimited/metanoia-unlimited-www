import { siteConfig } from './config';

export interface ShopifyProduct {
    id: string;
    title: string;
    handle: string;
    description: string;
    priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
    images: { edges: { node: { url: string; altText: string | null } }[] };
    tags: string[];
    availableForSale: boolean;
    compareAtPriceRange?: { minVariantPrice: { amount: string } };
}

const SHOPIFY_QUERY = `{
  products(first: 12, sortKey: BEST_SELLING) {
    edges {
      node {
        id title handle description
        priceRange { minVariantPrice { amount currencyCode } }
        compareAtPriceRange { minVariantPrice { amount } }
        images(first: 1) { edges { node { url altText } } }
        tags
        availableForSale
      }
    }
  }
}`;

export async function fetchShopifyProducts(): Promise<ShopifyProduct[]> {
    const { storeDomain, storefrontAccessToken } = siteConfig.shopify;

    if (storeDomain.startsWith('PASTE_') || storefrontAccessToken.startsWith('PASTE_')) {
        return [];
    }

    const res = await fetch(`https://${storeDomain}/api/2024-01/graphql.json`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Storefront-Access-Token': storefrontAccessToken,
        },
        body: JSON.stringify({ query: SHOPIFY_QUERY }),
    });

    if (!res.ok) return [];

    const json = await res.json();
    return json.data?.products?.edges?.map((e: { node: ShopifyProduct }) => e.node) ?? [];
}
