export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string
          user_type: 'client' | 'reader'
          display_name: string | null
          bio: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          user_type: 'client' | 'reader'
          display_name?: string | null
          bio?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_type?: 'client' | 'reader'
          display_name?: string | null
          bio?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      user_balances: {
        Row: {
          user_id: string
          balance: number
          last_updated: string
        }
        Insert: {
          user_id: string
          balance?: number
          last_updated?: string
        }
        Update: {
          user_id?: string
          balance?: number
          last_updated?: string
        }
      }
    }
  }
}