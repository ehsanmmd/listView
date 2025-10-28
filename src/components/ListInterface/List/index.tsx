import ListItem from "./ListItem";
import type { ListItemProps } from "../type";

interface Props {
  listItems: ListItemProps[];
}

const List = ({ listItems }: Props) => {
  return (
    <div className="flex flex-col items-center overflow-y-auto h-full">
      {listItems.map((item) => (
        <ListItem key={item.id} {...item} />
      ))}
    </div>
  );
};

export default List;
