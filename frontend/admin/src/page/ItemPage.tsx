import DataTable from "@/components/Table/Item/DataTable";
import { item, ItenColumnsDef } from "@/components/Table/Item/Columns";

const mockData: item[] = [
  {
    id: 1,
    name: "Alpha",
    imageUrl:
      "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/477557/sub/goods_477557_sub14_3x4.jpg",
    stock: 10,
  },
  {
    id: 2,
    name: "Bravo",
    imageUrl:
      "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/477557/sub/goods_477557_sub14_3x4.jpg",
    stock: 20,
  },
  {
    id: 3,
    name: "Charlie",
    imageUrl:
      "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/477557/sub/goods_477557_sub14_3x4.jpg",
    stock: 30,
  },
  {
    id: 4,
    name: "Delta",
    imageUrl:
      "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/477557/sub/goods_477557_sub14_3x4.jpg",
    stock: 40,
  },
  {
    id: 5,
    name: "Echo",
    imageUrl:
      "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/477557/sub/goods_477557_sub14_3x4.jpg",
    stock: 50,
  },
  {
    id: 6,
    name: "Foxtrot",
    imageUrl:
      "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/477557/sub/goods_477557_sub14_3x4.jpg",
    stock: 60,
  },
  {
    id: 7,
    name: "Golf",
    imageUrl:
      "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/477557/sub/goods_477557_sub14_3x4.jpg",
    stock: 70,
  },
  {
    id: 8,
    name: "Hotel",
    imageUrl:
      "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/477557/sub/goods_477557_sub14_3x4.jpg",
    stock: 80,
  },
  {
    id: 9,
    name: "India",
    imageUrl:
      "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/477557/sub/goods_477557_sub14_3x4.jpg",
    stock: 90,
  },
  {
    id: 10,
    name: "Juliet",
    imageUrl:
      "https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/477557/sub/goods_477557_sub14_3x4.jpg",
    stock: 100,
  },
];

const ItemPage = () => {
  return (
    <div className="p-20 max-sm:p-5">
      <h1 className="m-2 font-bold text-2xl">Items</h1>
      <div>
        <DataTable columns={ItenColumnsDef} data={mockData} />
      </div>
    </div>
  );
};

export default ItemPage;
