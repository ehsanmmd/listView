import { useEffect } from "react";
import {
  useForm,
  type FieldValue,
  type FieldValues,
  type SubmitHandler,
} from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import Modal from "../../../Molecules/Modal";
import schema from "./validation";
import type { ListItemProps } from "../type";
import ControlledInput from "../../../Atoms/ControlledInput";
import ControlledTextArea from "../../../Atoms/ControlledTextArea";
import Button from "../../../Atoms/Button";

interface Props {
  onAddNew: (item: ListItemProps) => void;
  editingItem: ListItemProps | null;
  openModal: boolean;
  onCloseModal: () => void;
}

const AddNew = ({ onAddNew, editingItem, openModal, onCloseModal }: Props) => {
  const { handleSubmit, control, reset } = useForm<FieldValue<FieldValues>>({
    defaultValues: {
      title: editingItem?.title ?? "",
      subtitle: editingItem?.subtitle ?? "",
    },
    resolver: yupResolver(schema),
  });

  const onSubmit: SubmitHandler<FieldValue<FieldValues>> = (data) => {
    onAddNew({
      id: Date.now(),
      title: data.title,
      subtitle: data.subtitle,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
    onCloseModal();
    reset();
  };

  useEffect(() => {
    if (editingItem) {
      reset({
        title: editingItem.title,
        subtitle: editingItem.subtitle,
      });
    } else {
      reset({
        title: "",
        subtitle: "",
      });
    }
  }, [editingItem, reset, openModal]);

  return (
    <div>
      <Modal
        isOpen={openModal}
        onRequestClose={onCloseModal}
        contentLabel="Modal"
      >
        <div>
          <h1 className="text-xl font-bold m-2">Add New Item</h1>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-2"
          >
            <ControlledInput
              placeholder="Title"
              name="title"
              control={control}
            />
            <ControlledTextArea
              placeholder="Subtitle"
              name="subtitle"
              control={control}
            />
            <div className="flex justify-end gap-2">
              <Button submit className="w-40">
                Add
              </Button>
              <Button onClick={onCloseModal} className="w-40">
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
};

export default AddNew;
