export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: {
          extensions?: Json;
          operationName?: string;
          query?: string;
          variables?: Json;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      clientes: {
        Row: {
          ativo: boolean;
          categoria: string;
          contato: string;
          diagnostico: string | null;
          id: string;
          nascimento: string | null;
          nome: string;
          profissional_id: string;
          sexo: string;
        };
        ComputedFields: never;
        Insert: {
          ativo?: boolean;
          categoria: string;
          contato: string;
          diagnostico?: string | null;
          id?: string;
          nascimento?: string | null;
          nome: string;
          profissional_id?: string;
          sexo: string;
        };
        Update: {
          ativo?: boolean;
          categoria?: string;
          contato?: string;
          diagnostico?: string | null;
          id?: string;
          nascimento?: string | null;
          nome?: string;
          profissional_id?: string;
          sexo?: string;
        };
        Relationships: [];
      };
      exercicios: {
        Row: {
          aparelho: string | null;
          id: string;
          musculos: string[];
          nome: string;
          profissional_id: string;
          tipos: string[];
          video_url: string;
        };
        ComputedFields: never;
        Insert: {
          aparelho?: string | null;
          id?: string;
          musculos?: string[];
          nome: string;
          profissional_id?: string;
          tipos?: string[];
          video_url: string;
        };
        Update: {
          aparelho?: string | null;
          id?: string;
          musculos?: string[];
          nome?: string;
          profissional_id?: string;
          tipos?: string[];
          video_url?: string;
        };
        Relationships: [];
      };
      pagamentos: {
        Row: {
          cliente_id: string;
          id: string;
          pago_em: string | null;
          profissional_id: string;
          sessao_id: string | null;
          sessao_presente: boolean | null;
          tipo: string;
          valor: number;
          vencimento: string;
        };
        ComputedFields: never;
        Insert: {
          cliente_id: string;
          id?: string;
          pago_em?: string | null;
          profissional_id?: string;
          sessao_id?: string | null;
          sessao_presente?: never;
          tipo: string;
          valor: number;
          vencimento: string;
        };
        Update: {
          cliente_id?: string;
          id?: string;
          pago_em?: string | null;
          profissional_id?: string;
          sessao_id?: string | null;
          sessao_presente?: never;
          tipo?: string;
          valor?: number;
          vencimento?: string;
        };
        Relationships: [
          {
            foreignKeyName: "pagamentos_cliente_id_profissional_id_fkey";
            columns: ["cliente_id", "profissional_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id", "profissional_id"];
          },
          {
            foreignKeyName: "pagamentos_sessao_id_cliente_id_profissional_id_sessao_pre_fkey";
            columns: [
              "sessao_id",
              "cliente_id",
              "profissional_id",
              "sessao_presente",
            ];
            isOneToOne: false;
            referencedRelation: "sessoes";
            referencedColumns: [
              "id",
              "cliente_id",
              "profissional_id",
              "presente",
            ];
          },
        ];
      };
      reavaliacoes: {
        Row: {
          cliente_id: string;
          data: string;
          dificuldades: string | null;
          dor_intensidade: number;
          dor_local: string | null;
          dor_melhora: string | null;
          equilibrio: string | null;
          facilidades: string[];
          fisioterapeuta: string;
          flexibilidade: string | null;
          forca: string | null;
          id: string;
          melhora_geral: number | null;
          postura: string | null;
          postura_melhorou: string | null;
          postura_observacao: string | null;
          profissional_id: string;
          proximo_objetivo: string | null;
          quer_continuar: boolean | null;
          respiracao: string | null;
        };
        ComputedFields: never;
        Insert: {
          cliente_id: string;
          data: string;
          dificuldades?: string | null;
          dor_intensidade: number;
          dor_local?: string | null;
          dor_melhora?: string | null;
          equilibrio?: string | null;
          facilidades?: string[];
          fisioterapeuta: string;
          flexibilidade?: string | null;
          forca?: string | null;
          id?: string;
          melhora_geral?: number | null;
          postura?: string | null;
          postura_melhorou?: string | null;
          postura_observacao?: string | null;
          profissional_id?: string;
          proximo_objetivo?: string | null;
          quer_continuar?: boolean | null;
          respiracao?: string | null;
        };
        Update: {
          cliente_id?: string;
          data?: string;
          dificuldades?: string | null;
          dor_intensidade?: number;
          dor_local?: string | null;
          dor_melhora?: string | null;
          equilibrio?: string | null;
          facilidades?: string[];
          fisioterapeuta?: string;
          flexibilidade?: string | null;
          forca?: string | null;
          id?: string;
          melhora_geral?: number | null;
          postura?: string | null;
          postura_melhorou?: string | null;
          postura_observacao?: string | null;
          profissional_id?: string;
          proximo_objetivo?: string | null;
          quer_continuar?: boolean | null;
          respiracao?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "reavaliacoes_cliente_id_profissional_id_fkey";
            columns: ["cliente_id", "profissional_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id", "profissional_id"];
          },
        ];
      };
      sessoes: {
        Row: {
          atividade: string;
          cliente_id: string;
          data: string;
          id: string;
          presente: boolean;
          profissional_id: string;
        };
        ComputedFields: never;
        Insert: {
          atividade: string;
          cliente_id: string;
          data: string;
          id?: string;
          presente: boolean;
          profissional_id?: string;
        };
        Update: {
          atividade?: string;
          cliente_id?: string;
          data?: string;
          id?: string;
          presente?: boolean;
          profissional_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "sessoes_cliente_id_profissional_id_fkey";
            columns: ["cliente_id", "profissional_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id", "profissional_id"];
          },
        ];
      };
      treino_exercicios: {
        Row: {
          exercicio_id: string;
          frequencia: string | null;
          id: string;
          ordem: number;
          profissional_id: string;
          repeticoes: number | null;
          series: number | null;
          treino_id: string;
        };
        ComputedFields: never;
        Insert: {
          exercicio_id: string;
          frequencia?: string | null;
          id?: string;
          ordem?: number;
          profissional_id?: string;
          repeticoes?: number | null;
          series?: number | null;
          treino_id: string;
        };
        Update: {
          exercicio_id?: string;
          frequencia?: string | null;
          id?: string;
          ordem?: number;
          profissional_id?: string;
          repeticoes?: number | null;
          series?: number | null;
          treino_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "treino_exercicios_exercicio_id_profissional_id_fkey";
            columns: ["exercicio_id", "profissional_id"];
            isOneToOne: false;
            referencedRelation: "exercicios";
            referencedColumns: ["id", "profissional_id"];
          },
          {
            foreignKeyName: "treino_exercicios_treino_id_profissional_id_fkey";
            columns: ["treino_id", "profissional_id"];
            isOneToOne: false;
            referencedRelation: "treinos";
            referencedColumns: ["id", "profissional_id"];
          },
        ];
      };
      treinos: {
        Row: {
          cliente_id: string;
          id: string;
          mes: string;
          profissional_id: string;
        };
        ComputedFields: never;
        Insert: {
          cliente_id: string;
          id?: string;
          mes: string;
          profissional_id?: string;
        };
        Update: {
          cliente_id?: string;
          id?: string;
          mes?: string;
          profissional_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "treinos_cliente_id_profissional_id_fkey";
            columns: ["cliente_id", "profissional_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id", "profissional_id"];
          },
        ];
      };
    };
    Views: {
      fichas_reavaliacao: {
        Row: {
          cliente_id: string;
          data: string;
          dificuldades: string | null;
          dor_antes: number | null;
          dor_intensidade: number;
          dor_local: string | null;
          dor_melhora: string | null;
          equilibrio: string | null;
          facilidades: string[];
          fisioterapeuta: string;
          flexibilidade: string | null;
          forca: string | null;
          id: string;
          melhora_geral: number | null;
          postura: string | null;
          postura_melhorou: string | null;
          postura_observacao: string | null;
          profissional_id: string;
          proximo_objetivo: string | null;
          quer_continuar: boolean | null;
          respiracao: string | null;
          sessoes_realizadas: number | null;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: "reavaliacoes_cliente_id_profissional_id_fkey";
            columns: ["cliente_id", "profissional_id"];
            isOneToOne: false;
            referencedRelation: "clientes";
            referencedColumns: ["id", "profissional_id"];
          },
        ];
      };
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const;
