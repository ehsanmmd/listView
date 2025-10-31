import Button from "../../../Atoms/Button";
import Modal from "../../../Molecules/Modal";

interface Props {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  isOpen: boolean;
  onCloseModal: () => void;
}

const Confirm = ({
  message,
  onConfirm,
  onCancel,
  isOpen,
  onCloseModal,
}: Props) => {
  return (
    <Modal isOpen={isOpen} onRequestClose={onCloseModal} contentLabel="Modal">
      <h1>{message}</h1>
      <div className="flex justify-end gap-2">
        <Button onClick={onConfirm}>Confirm</Button>
        <Button onClick={onCancel}>Cancel</Button>
      </div>
    </Modal>
  );
};

export default Confirm;
