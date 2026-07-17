// Minimal, hand-written types for now. Replace with a generated file once the
// Supabase project exists (`supabase gen types typescript`). The `pages` table
// mirrors the planned content store from the site-architecture note.
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  public: {
    Tables: {
      pages: {
        Row: {
          id: string
          slug: string
          title: string
          section: string
          sort_order: number
          markdown: string
          draft: boolean
          published: boolean
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          title: string
          section: string
          sort_order?: number
          markdown: string
          draft?: boolean
          published?: boolean
          updated_at?: string
        }
        Update: {
          id?: string
          slug?: string
          title?: string
          section?: string
          sort_order?: number
          markdown?: string
          draft?: boolean
          published?: boolean
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: { [_ in never]: never }
    Functions: { [_ in never]: never }
    Enums: { [_ in never]: never }
    CompositeTypes: { [_ in never]: never }
  }
}
