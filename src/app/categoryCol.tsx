import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/utils";
import { Category } from "@/types/category";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowDown, ArrowUp } from "lucide-react";

export const categoryCol: ColumnDef<Category>[] = [
  {
    id: "no",
    header: "No",
    cell: ({ table, row }) => table.getSortedRowModel().rows.findIndex((r) => r.id === row.id) + 1,
  },
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Name
          {column.getIsSorted() ? column.getIsSorted() === "asc" ? <ArrowUp /> : <ArrowDown /> : ""}
        </Button>
      );
    },
    cell: ({ row }) => row.getValue("name"),
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => row.getValue("type"),
  },
  {
    accessorKey: "created_at",
    header: "Created At",
    cell: ({ row }) => formatDateTime(row.getValue("created_at")),
  },
];
