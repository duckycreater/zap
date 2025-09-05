export interface StripeProduct {
  id: string;
  priceId: string;
  name: string;
  description: string;
  mode: 'subscription' | 'payment';
  price: number;
  currency: string;
  interval?: 'month' | 'year';
  popular?: boolean;
}

export const STRIPE_PRODUCTS: StripeProduct[] = [
  {
    id: 'prod_StpJ2AQCvEUGsd',
    priceId: 'price_1Ry1fL0QvMaflHcZlG00HNuc',
    name: 'Enterprise',
    description: 'For teams and organizations',
    mode: 'subscription',
    price: 199.99,
    currency: 'USD',
    interval: 'year'
  },
  {
    id: 'prod_StpEyx1vvHMhK2',
    priceId: 'price_1Ry1a10QvMaflHcZQQSFG636',
    name: 'Pro',
    description: 'Perfect for serious entrepreneurs',
    mode: 'subscription',
    price: 99.99,
    currency: 'USD',
    interval: 'year',
    popular: true
  },
  {
    id: 'prod_StpC8P8rnEfugw',
    priceId: 'price_1Ry1YW0QvMaflHcZ8UnPOmLn',
    name: 'Starter',
    description: 'Great for individual entrepreneurs',
    mode: 'subscription',
    price: 19.99,
    currency: 'USD',
    interval: 'year'
  },
  {
    id: 'prod_StpAfb2FoRlkL5',
    priceId: 'price_1Ry1W20QvMaflHcZBT2qwNKW',
    name: 'Enterprise',
    description: 'For teams and organizations',
    mode: 'subscription',
    price: 19.99,
    currency: 'USD',
    interval: 'month'
  },
  {
    id: 'prod_Stp9ZzqqFnsoD6',
    priceId: 'price_1Ry1Uw0QvMaflHcZj3ua0I1v',
    name: 'Pro',
    description: 'Perfect for serious entrepreneurs',
    mode: 'subscription',
    price: 9.99,
    currency: 'USD',
    interval: 'month'
  },
  {
    id: 'prod_Stp8H2T6qempYX',
    priceId: 'price_1Ry1Tl0QvMaflHcZGa14gHTy',
    name: 'Starter',
    description: 'Great for individual entrepreneurs',
    mode: 'subscription',
    price: 0,
    currency: 'USD',
    interval: 'month'
  }
];

export const formatPrice = (price: number, currency: string = 'USD'): string => {
  if (price === 0) return 'Free';
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(price);
};

export const getProductByPriceId = (priceId: string): StripeProduct | undefined => {
  return STRIPE_PRODUCTS.find(product => product.priceId === priceId);
};

export const getProductsByName = (name: string): StripeProduct[] => {
  return STRIPE_PRODUCTS.filter(product => product.name === name);
};

export const getProductsByInterval = (interval: 'month' | 'year'): StripeProduct[] => {
  return STRIPE_PRODUCTS.filter(product => product.interval === interval);
};

export const getBestValueProducts = (): StripeProduct[] => {
  // Group by name and return the yearly versions (better value)
  const productGroups = STRIPE_PRODUCTS.reduce((acc, product) => {
    if (!acc[product.name]) {
      acc[product.name] = [];
    }
    acc[product.name].push(product);
    return acc;
  }, {} as Record<string, StripeProduct[]>);

  return Object.values(productGroups).map(group => {
    // Prefer yearly plans for better value, then monthly
    const yearly = group.find(p => p.interval === 'year');
    const monthly = group.find(p => p.interval === 'month');
    return yearly || monthly!;
  });
};