import "./ItemModal.css";

function ItemModal({ isOpen, card, onClose }) {
  return (
    <div className={`modal ${isOpen ? "modal_opened" : ""}`}>
      <div className="item-modal">
        <button className="item-modal__close" type="button" onClick={onClose}>
          ✕
        </button>

        <img className="item-modal__image" src={card.link} alt={card.name} />

        <div className="item-modal__footer">
          <h2 className="item-modal__title">{card.name}</h2>

          <p className="item-modal__weather">Weather: {card.weather}</p>
        </div>
      </div>
    </div>
  );
}

export default ItemModal;
