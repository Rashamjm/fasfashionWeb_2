import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Product } from '../data/products';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = !!supabaseUrl && !!supabaseAnonKey &&
  !supabaseUrl.includes('your-project') &&
  !supabaseAnonKey.includes('your-anon-key');

export let supabase: SupabaseClient | null = null;

if (isSupabaseConfigured) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

// Helper to safely get public products
export async function getProducts(): Promise<Product[]> {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('id', { ascending: true });
  if (error) throw error;
  return (data || []).map(rowToProduct);
}

// Helper to get a single product
export async function getProductById(id: number): Promise<Product | null> {
  if (!supabase) throw new Error('Supabase not configured');
  const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
  if (error) throw error;
  return data ? rowToProduct(data) : null;
}

// Convert database row to Product type
function rowToProduct(row: any): Product {
  return {
    id: row.id,
    name: row.name,
    price: Number(row.price),
    originalPrice: row.original_price ? Number(row.original_price) : undefined,
    category: row.category,
    gender: row.gender || 'women',
    type: row.type || 'dress',
    image: row.image_url,
    rating: Number(row.rating),
    reviews: Number(row.reviews),
    description: row.description,
    sizes: row.sizes || [],
    colors: row.colors || [],
    inStock: row.in_stock,
    badge: row.badge || undefined,
  };
}
