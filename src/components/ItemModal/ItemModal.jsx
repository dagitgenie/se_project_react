import "./ItemModal.css";

function ItemModal({ isOpen, card, onClose }) {
  if (!card) {
    return null;
  }

  return (
    <div
      className={`item-modal ${
        isOpen ? "item-modal_opened" : ""
      }`}
    >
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
          <h2 className="item-modal__title">
            {card.name}
          </h2>

          <p className="item-modal__weather">
            Weather: {card.weather}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ItemModal;