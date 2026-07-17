import PropTypes from "prop-types";
import "./DeleteConfirmationModal.css";

function DeleteConfirmationModal({ isOpen, onConfirm, onClose }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onConfirm();
  };

  return (
    <div className={`delete-modal ${isOpen ? "delete-modal_opened" : ""}`}>
      <form className="delete-modal__content" onSubmit={handleSubmit}>
        <button
          className="delete-modal__close"
          type="button"
          onClick={onClose}
          aria-label="Close confirmation modal"
        >
          ✕
        </button>

        <h2 className="delete-modal__title">
          Are you sure you want to delete this item?
        </h2>

        <button className="delete-modal__confirm" type="submit">
          Yes, delete item
        </button>

        <button
          className="delete-modal__cancel"
          type="button"
          onClick={onClose}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

DeleteConfirmationModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onConfirm: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default DeleteConfirmationModal;
