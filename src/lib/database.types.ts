export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: number;
          name: string;
          price: number;
          original_price: number | null;
          category: string;
          gender: string;
          type: string;
          image_url: string;
          rating: number;
          reviews: number;
          description: string;
          sizes: string[];
          colors: string[];
          in_stock: boolean;
          badge: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['products']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['products']['Insert']>;
      };
      orders: {
        Row: {
          id: string;
          user_id: string | null;
          customer_email: string;
          customer_first_name: string;
          customer_last_name: string;
          customer_address: string;
          customer_city: string;
          customer_postal_code: string;
          customer_phone: string;
          items: any[];
          subtotal: number;
          shipping: number;
          tax: number;
          total: number;
          payment_method: 'card' | 'cod';
          status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
          created_at: string;
        };
      };
      profiles: {
        Row: {
          id: string;
          email: string;
          is_admin: boolean;
          full_name: string | null;
          created_at: string;
        };
      };
      site_settings: {
        Row: {
          id: number;
          store_name: string;
          logo_url: string;
          hero_title: string;
          hero_subtitle: string;
          hero_image_url: string;
          currency_symbol: string;
          free_shipping_threshold: number;
          shipping_cost: number;
          tax_rate: number;
          enable_cod: boolean;
          whatsapp_number: string;
          phone: string;
          email: string;
          address: string;
          updated_at: string;
        };
      };
    };
  };
}
