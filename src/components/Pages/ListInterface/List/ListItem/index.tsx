import { Pencil, Trash } from "@phosphor-icons/react";
import type { ListItemProps } from "../../type";

const ListItem = ({ id, title, subtitle, date, onEdit, onDelete }: ListItemProps) => {


  return (
    <div className="flex flex-col items-start border border-gray-400 m-2 p-2 rounded-lg w-100 h-50 shrink-0">
      {/* Header */}
      <div className="flex items-center justify-between w-full">
        <h1 className="text-xl font-bold text-gray-700">{title}</h1>
        <div>
          <button className="text-blue-500 p-2 rounded-lg cursor-pointer" onClick={() => onEdit?.(id)}>
            <Pencil />
          </button>
          <button className=" text-red-500 p-2 rounded-lg cursor-pointer" onClick={() => onDelete?.(id)}>
            <Trash />
          </button>
        </div>
      </div>
      {/* Main Content */}
      <div className="flex-1 p-2">
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
      {/* Footer */}
      <div>
        <p className="text-sm text-gray-500">{date}</p>
      </div>
    </div>
  );
};

export default ListItem;
