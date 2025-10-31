import ReactModal from "react-modal";

interface Props {
  isOpen: boolean;
  onRequestClose: () => void;
  contentLabel: string;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onRequestClose, contentLabel, children }: Props) => {
  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel={contentLabel}
      style={{
        overlay: { backgroundColor: "rgba(0, 0, 0, 0.5)" },
        content: { width: "40%", height: "fit-content", margin: "auto" },
      }}
    >
      {children}
    </ReactModal>
  );
};

export default Modal;
