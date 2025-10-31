import { useState } from "react";

import List from "./List";
import AddNew from "./AddNew";
import type { ListItemProps } from "./type";
import Confirm from "./Confirm";
import { INITIAL_ITEMS } from "./constants";
import Button from "../../Atoms/Button";

const ListInterface = () => {
  const [listItems, setListItems] = useState<ListItemProps[]>(INITIAL_ITEMS);
  const [editingItem, setEditingItem] = useState<ListItemProps | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [confirm, setConfirm] = useState<{
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
    isOpen: boolean;
    onCloseModal: () => void;
  } | null>(null);

  const openModal = () => {
    setModalOpen(true);
  };

  const onCloseModal = () => {
    setModalOpen(false);
  };

  const handleAddNew = (item: ListItemProps) => {
    if (editingItem) {
      setListItems(
        listItems.map((listItem) =>
          listItem.id === editingItem.id ? item : listItem
        )
      );
      setEditingItem(null);
    } else {
      setListItems([item, ...listItems]);
    }
  };

  const handleEdit = (id: number) => {
    setEditingItem(listItems.find((item) => item.id === id) ?? null);
  };

  const handleDelete = (id: number) => {
    setDeleteId(id);
    setConfirm({
      message: "Are you sure you want to delete this item?",
      onConfirm: () => {
        setListItems(listItems.filter((item) => item.id !== id));
      },
      onCancel: () => {
        setConfirm(null);
        setDeleteId(null);
      },
      isOpen: true,
      onCloseModal: () => {
        setConfirm(null);
        setDeleteId(null);
      },
    });
  };

  const onEdit = (id: number) => {
    handleEdit(id);
    openModal();
  };

  const onAddNewClick = () => {
    setEditingItem(null);
    openModal();
  };

  const onDeleteConfirm = () => {
    setListItems(listItems.filter((item) => item.id !== deleteId));
    setDeleteId(null);
    setConfirm(null);
  };
  const onDeleteCancel = () => {
    setConfirm(null);
  };

  return (
    <div className="flex flex-col items-center gap-4 h-screen">
      <h1 className="text-2xl font-bold m-2">List Interface</h1>

      <Button onClick={onAddNewClick} className="w-60">
        Add New
      </Button>
      <AddNew
        onAddNew={handleAddNew}
        editingItem={editingItem}
        openModal={modalOpen}
        onCloseModal={onCloseModal}
      />
      <Confirm
        message={confirm?.message ?? ""}
        onConfirm={onDeleteConfirm}
        onCancel={onDeleteCancel}
        isOpen={confirm?.isOpen ?? false}
        onCloseModal={
          confirm?.onCloseModal ??
          (() => {
            setConfirm(null);
          })
        }
      />
      <List listItems={listItems} onEdit={onEdit} onDelete={handleDelete} />
    </div>
  );
};

export default ListInterface;
