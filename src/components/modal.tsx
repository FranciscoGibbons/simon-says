interface ModalProps {
    show: boolean;
    onClose: () => void;
    message: string;
  }

const Modal = ({ show, onClose, message }: ModalProps) => {

if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-75 z-50">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <h2 className="text-2xl font-bold mb-4">{message}</h2>
        <p className="mb-8">Haz clic en el botón para comenzar el juego.</p>
        <button
          onClick={onClose}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer"
        >
          Comenzar
        </button>
      </div>
    </div>
  )
}

export default Modal