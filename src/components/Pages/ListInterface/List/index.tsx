import ListItem from "./ListItem";
import type { ListItemProps } from "../type";

interface Props {
  listItems: ListItemProps[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

const List = ({ listItems, onEdit, onDelete }: Props) => {
  return (
    <div className="flex flex-col items-center overflow-y-auto h-full border border-dashed border-gray-400 rounded-lg p-2">
      {listItems.map((item) => (
        <ListItem key={item.id} {...item} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default List;
