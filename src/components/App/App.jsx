import Header from "../Header/Header";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

import { useState } from "react";
import { defaultClothingItems } from "../../utils/clothingItems";
import ItemModal from "../ItemModal/ItemModal";

import "./App.css";

function App() {
  const [clothingItems] = useState(defaultClothingItems);
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState({});

  const handleAddClick = () => {
    setActiveModal("add-garment");
  };

  const handleCloseModal = () => {
    setActiveModal("");
  };
  const handleCardClick = (card) => {
    setSelectedCard(card);
    setActiveModal("preview");
  };

  return (
    <div className="page">
      <Header onAddClick={handleAddClick} />
      <Main clothingItems={clothingItems} onCardClick={handleCardClick} />
      <Footer />
      <ModalWithForm
        title="New Garment"
        name="add-garment"
        buttonText="Add garment"
        isOpen={activeModal === "add-garment"}
        onClose={handleCloseModal}
      >
        <label className="modal__label">
          Name
          <input className="modal__input" type="text" placeholder="Name" />
        </label>

        <label className="modal__label">
          Image
          <input className="modal__input" type="url" placeholder="Image URL" />
        </label>

        <fieldset className="modal__fieldset">
          <legend className="modal__legend">Select the weather type:</legend>

          <label className="modal__radio-label">
            <input type="radio" name="weather" value="hot" /> Hot
          </label>

          <label className="modal__radio-label">
            <input type="radio" name="weather" value="warm" /> Warm
          </label>

          <label className="modal__radio-label">
            <input type="radio" name="weather" value="cold" /> Cold
          </label>
        </fieldset>
      </ModalWithForm>
      <ItemModal
        isOpen={activeModal === "preview"}
        card={selectedCard}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
