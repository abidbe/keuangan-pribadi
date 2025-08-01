import { UUID } from "crypto";

interface Category {
  id: UUID;
  name: string;
  type: "income" | "expense";
  created_at: Date;
}

export type { Category };
