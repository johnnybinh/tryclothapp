import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import { ScrollView } from "react-native";

export type item = {
  id: number;
  name: string;
  imageUrl: string;
  stock: number;
};

export const ItenColumnsDef: ColumnDef<item>[] = [
  { accessorKey: "id", header: "Id" },
  { accessorKey: "name", header: "Item name" },
  {
    accessorKey: "imageUrl",
    header: "Item's Image",
    cell: ({ row }) => (
      <img
        className="w-12 h-12"
        src={row.original.imageUrl}
        alt={row.original.name}
      />
    ),
  },
  { accessorKey: "stock", header: "Instock" },
];

export type User = {
  id: number;
  name: string;
  imageUrl: string;
};

export const UserColumnsDef: ColumnDef<User>[] = [
  { accessorKey: "id", header: "Id" },
  { accessorKey: "name", header: "Username" },
  {
    accessorKey: "imageUrl",
    header: "Profile Picture",
    cell: ({ row }) => (
      <img
        className="w-12 h-12 rounded-lg"
        src={row.original.imageUrl}
        alt={row.original.name}
      />
    ),
  },
  {
    header: "View Details",
    cell: ({ row }) => <Button>View</Button>,
  },
];

enum OrderStatus {
  PENDING,
  SUCCESS,
  FAILED,
}

export type Order = {
  id: number;
  amount: number;
  status: OrderStatus;
};
