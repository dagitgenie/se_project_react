import PropTypes from "prop-types";
import "./ItemModal.css";

function ItemModal({ isOpen, card = null, onClose, onDeleteItem }) {
  if (!card) {
    return null;
  }

  const handleDeleteClick = () => {
    onDeleteItem(card);
  };

  return (
    <div className={`item-modal ${isOpen ? "item-modal_opened" : ""}`}>
      <div className="item-modal__content">
        <button
          className="item-modal__close"
          type="button"
          onClick={onClose}
          aria-label="Close item preview"
        >
          ✕
        </button>

        <img
          className="item-modal__image"
          src={card.imageUrl}
          alt={card.name}
        />

        <div className="item-modal__footer">
          <div>
            <h2 className="item-modal__title">{card.name}</h2>

            <p className="item-modal__weather">Weather: {card.weather}</p>
          </div>

          <button
            className="item-modal__delete-btn"
            type="button"
            onClick={handleDeleteClick}
          >
            Delete item
          </button>
        </div>
      </div>
    </div>
  );
}

ItemModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,

  card: PropTypes.shape({
    _id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    imageUrl: PropTypes.string.isRequired,
    weather: PropTypes.string.isRequired,
  }),

  onClose: PropTypes.func.isRequired,
  onDeleteItem: PropTypes.func.isRequired,
};

export default ItemModal;
