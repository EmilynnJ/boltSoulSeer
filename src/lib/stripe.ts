import { loadStripe } from '@stripe/stripe-js';

if (!import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY) {
  throw new Error('Missing environment variable: VITE_STRIPE_PUBLISHABLE_KEY');
}

export const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export interface Product {
  id: string;
  name: string;
  description: string;
  images: string[];
  active: boolean;
  metadata: Record<string, string>;
}

export interface Price {
  id: string;
  product: string;
  unit_amount: number;
  currency: string;
  recurring: {
    interval: 'day' | 'week' | 'month' | 'year' | null;
    interval_count: number | null;
  } | null;
}

export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('active', true);

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const fetchPrices = async (productId?: string): Promise<Price[]> => {
  try {
    let query = supabase.from('prices').select('*');
    if (productId) {
      query = query.eq('product', productId);
    }
    const { data, error } = await query;

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching prices:', error);
    return [];
  }
};