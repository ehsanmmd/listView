import List from "./List";
import AddNew from "./AddNew";
import { useState } from "react";
import type { ListItemProps } from "./type";

const initialItems: ListItemProps[] = [
  {
    id: 1,
    title: "Item 1",
    subtitle: "Subtitle 1",
    date: "2025-01-01",
  },
  {
    id: 2,
    title: "Item 2",
    subtitle: "Subtitle 2",
    date: "2025-01-02",
  },
  {
    id: 3,
    title: "Item 3",
    subtitle: "Subtitle 3",
    date: "2025-01-03",
  },
  {
    id: 4,
    title: "Item 4",
    subtitle: "Subtitle 4",
    date: "2025-01-04",
  },
  {
    id: 5,
    title: "Item 5",
    subtitle: "Subtitle 5",
    date: "2025-01-05",
  },
  {
    id: 6,
    title: "Item 6",
    subtitle: "Subtitle 6",
    date: "2025-01-06",
  },
  {
    id: 7,
    title: "Item 7",
    subtitle: "Subtitle 7",
    date: "2025-01-07",
  },
];

const ListInterface = () => {
  const [listItems, setListItems] = useState<ListItemProps[]>(initialItems);

  const handleAddNew = (item: ListItemProps) => {
    setListItems([item, ...listItems]);
  };

  const handleEdit = (id: number) => {};

  const handleDelete = (id: number) => {
    setListItems(listItems.filter((item) => item.id !== id));
  };

  return (
    <div className="flex flex-col items-center gap-4 h-screen">
      <h1 className="text-2xl font-bold m-2">List Interface</h1>
      <AddNew onAddNew={handleAddNew} />
      <List listItems={listItems} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};

export default ListInterface;
