export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      app_settings: {
        Row: {
          ad_consent_required: boolean
          ads_bottom_enabled: boolean
          ads_bottom_slot_id: string
          ads_enabled: boolean
          ads_top_enabled: boolean
          ads_top_slot_id: string
          adsense_publisher_id: string
          auto_refresh_enabled: boolean
          base_currency: string
          currency_symbol: string
          default_nisab_basis: string
          fitrana_amount_per_person: number
          fitrana_wheat_kg: number
          fitrana_wheat_price_per_kg: number
          gold_price_per_gram: number
          id: string
          inheritance_notice_en: string
          inheritance_notice_ur: string
          nisab_gold_grams: number
          nisab_silver_grams: number
          price_source: string
          price_source_url: string
          prices_updated_at: string
          refresh_interval_minutes: number
          silver_price_per_gram: number
          updated_at: string
          ushr_rate_irrigated: number
          ushr_rate_rain: number
          zakat_rate: number
        }
        ComputedFields: never
        Insert: {
          ad_consent_required?: boolean
          ads_bottom_enabled?: boolean
          ads_bottom_slot_id?: string
          ads_enabled?: boolean
          ads_top_enabled?: boolean
          ads_top_slot_id?: string
          adsense_publisher_id?: string
          auto_refresh_enabled?: boolean
          base_currency?: string
          currency_symbol?: string
          default_nisab_basis?: string
          fitrana_amount_per_person?: number
          fitrana_wheat_kg?: number
          fitrana_wheat_price_per_kg?: number
          gold_price_per_gram?: number
          id?: string
          inheritance_notice_en?: string
          inheritance_notice_ur?: string
          nisab_gold_grams?: number
          nisab_silver_grams?: number
          price_source?: string
          price_source_url?: string
          prices_updated_at?: string
          refresh_interval_minutes?: number
          silver_price_per_gram?: number
          updated_at?: string
          ushr_rate_irrigated?: number
          ushr_rate_rain?: number
          zakat_rate?: number
        }
        Update: {
          ad_consent_required?: boolean
          ads_bottom_enabled?: boolean
          ads_bottom_slot_id?: string
          ads_enabled?: boolean
          ads_top_enabled?: boolean
          ads_top_slot_id?: string
          adsense_publisher_id?: string
          auto_refresh_enabled?: boolean
          base_currency?: string
          currency_symbol?: string
          default_nisab_basis?: string
          fitrana_amount_per_person?: number
          fitrana_wheat_kg?: number
          fitrana_wheat_price_per_kg?: number
          gold_price_per_gram?: number
          id?: string
          inheritance_notice_en?: string
          inheritance_notice_ur?: string
          nisab_gold_grams?: number
          nisab_silver_grams?: number
          price_source?: string
          price_source_url?: string
          prices_updated_at?: string
          refresh_interval_minutes?: number
          silver_price_per_gram?: number
          updated_at?: string
          ushr_rate_irrigated?: number
          ushr_rate_rain?: number
          zakat_rate?: number
        }
        Relationships: []
      }
      article_categories: {
        Row: {
          created_at: string
          description_en: string
          description_ur: string
          id: string
          name_en: string
          name_ur: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description_en?: string
          description_ur?: string
          id?: string
          name_en: string
          name_ur?: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description_en?: string
          description_ur?: string
          id?: string
          name_en?: string
          name_ur?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      article_tag_assignments: {
        Row: {
          article_id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          tag_id: string
        }
        Update: {
          article_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_tag_assignments_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_tag_assignments_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "article_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      article_tags: {
        Row: {
          created_at: string
          id: string
          name_en: string
          name_ur: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name_en: string
          name_ur?: string
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name_en?: string
          name_ur?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      articles: {
        Row: {
          author_id: string | null
          author_name_en: string
          author_name_ur: string
          body_en: string
          body_ur: string
          category_id: string | null
          created_at: string
          excerpt_en: string
          excerpt_ur: string
          featured_image_alt_en: string
          featured_image_alt_ur: string
          featured_image_path: string
          id: string
          published_at: string | null
          references_en: string
          references_ur: string
          scheduled_at: string | null
          seo_description_en: string
          seo_description_ur: string
          seo_title_en: string
          seo_title_ur: string
          slug: string
          status: string
          title_en: string
          title_ur: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          author_name_en?: string
          author_name_ur?: string
          body_en?: string
          body_ur?: string
          category_id?: string | null
          created_at?: string
          excerpt_en?: string
          excerpt_ur?: string
          featured_image_alt_en?: string
          featured_image_alt_ur?: string
          featured_image_path?: string
          id?: string
          published_at?: string | null
          references_en?: string
          references_ur?: string
          scheduled_at?: string | null
          seo_description_en?: string
          seo_description_ur?: string
          seo_title_en?: string
          seo_title_ur?: string
          slug: string
          status?: string
          title_en: string
          title_ur?: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          author_name_en?: string
          author_name_ur?: string
          body_en?: string
          body_ur?: string
          category_id?: string | null
          created_at?: string
          excerpt_en?: string
          excerpt_ur?: string
          featured_image_alt_en?: string
          featured_image_alt_ur?: string
          featured_image_path?: string
          id?: string
          published_at?: string | null
          references_en?: string
          references_ur?: string
          scheduled_at?: string | null
          seo_description_en?: string
          seo_description_ur?: string
          seo_title_en?: string
          seo_title_ur?: string
          slug?: string
          status?: string
          title_en?: string
          title_ur?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "articles_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "article_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      currency_rates: {
        Row: {
          code: string
          name: string
          rate_per_usd: number
          source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          name: string
          rate_per_usd: number
          source?: string
          updated_at?: string
        }
        Update: {
          code?: string
          name?: string
          rate_per_usd?: number
          source?: string
          updated_at?: string
        }
        Relationships: []
      }
      educational_content: {
        Row: {
          body_en: string
          body_ur: string
          category: string
          created_at: string
          id: string
          published: boolean
          slug: string
          sort_order: number
          title_en: string
          title_ur: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body_en: string
          body_ur?: string
          category?: string
          created_at?: string
          id?: string
          published?: boolean
          slug: string
          sort_order?: number
          title_en: string
          title_ur?: string
          updated_at?: string
        }
        Update: {
          body_en?: string
          body_ur?: string
          category?: string
          created_at?: string
          id?: string
          published?: boolean
          slug?: string
          sort_order?: number
          title_en?: string
          title_ur?: string
          updated_at?: string
        }
        Relationships: []
      }
      faqs: {
        Row: {
          answer_en: string
          answer_ur: string
          created_at: string
          id: string
          published: boolean
          question_en: string
          question_ur: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer_en: string
          answer_ur?: string
          created_at?: string
          id?: string
          published?: boolean
          question_en: string
          question_ur?: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          answer_en?: string
          answer_ur?: string
          created_at?: string
          id?: string
          published?: boolean
          question_en?: string
          question_ur?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          email: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
