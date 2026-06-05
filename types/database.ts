export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          operationName?: string
          query?: string
          variables?: Json
          extensions?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      boards: {
        Row: {
          activation_code: string | null
          active: boolean | null
          can_create_form: boolean | null
          created_at: string | null
          id: string
          link: string | null
          mapped: boolean | null
          order_id: string | null
          shipped: boolean | null
          sr_num: number | null
          title: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          activation_code?: string | null
          active?: boolean | null
          can_create_form?: boolean | null
          created_at?: string | null
          id: string
          link?: string | null
          mapped?: boolean | null
          order_id?: string | null
          shipped?: boolean | null
          sr_num?: number | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          activation_code?: string | null
          active?: boolean | null
          can_create_form?: boolean | null
          created_at?: string | null
          id?: string
          link?: string | null
          mapped?: boolean | null
          order_id?: string | null
          shipped?: boolean | null
          sr_num?: number | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "boards_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      form_configurations: {
        Row: {
          board_id: string
          created_at: string | null
          email: boolean | null
          email_label: string | null
          form: boolean | null
          id: string
          name: boolean | null
          name_label: string | null
          phone: boolean | null
          phone_label: string | null
          redirect_url: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          board_id: string
          created_at?: string | null
          email?: boolean | null
          email_label?: string | null
          form?: boolean | null
          id: string
          name?: boolean | null
          name_label?: string | null
          phone?: boolean | null
          phone_label?: string | null
          redirect_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          board_id?: string
          created_at?: string | null
          email?: boolean | null
          email_label?: string | null
          form?: boolean | null
          id?: string
          name?: boolean | null
          name_label?: string | null
          phone?: boolean | null
          phone_label?: string | null
          redirect_url?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_board"
            columns: ["board_id"]
            isOneToOne: false
            referencedRelation: "boards"
            referencedColumns: ["id"]
          },
        ]
      }
      form_data: {
        Row: {
          created_at: string | null
          email: string | null
          form_id: string
          has_consent: boolean | null
          id: string
          name: string | null
          phone: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          email?: string | null
          form_id: string
          has_consent?: boolean | null
          id: string
          name?: string | null
          phone?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string | null
          form_id?: string
          has_consent?: boolean | null
          id?: string
          name?: string | null
          phone?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "form_data_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "form_configurations"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          auth_id: string | null
          created_at: string | null
          email: string
          id: string
          name: string | null
          password: string | null
          phone_num: string | null
          provider: string | null
          role: string | null
          subscription_type: string
          updated_at: string | null
        }
        Insert: {
          auth_id?: string | null
          created_at?: string | null
          email: string
          id: string
          name?: string | null
          password?: string | null
          phone_num?: string | null
          provider?: string | null
          role?: string | null
          subscription_type?: string
          updated_at?: string | null
        }
        Update: {
          auth_id?: string | null
          created_at?: string | null
          email?: string
          id?: string
          name?: string | null
          password?: string | null
          phone_num?: string | null
          provider?: string | null
          role?: string | null
          subscription_type?: string
          updated_at?: string | null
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
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
    ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never