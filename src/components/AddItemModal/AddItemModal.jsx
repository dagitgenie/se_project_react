import ModalWithForm from "../ModalWithForm/ModalWithForm";
import { useForm } from "../../hooks/useForm";

function AddItemModal({ isOpen, onClose }) {
  const { values, handleChange } = useForm({
    name: "",
    imageUrl: "",
    weather: "hot",
  });

  return (
    <ModalWithForm
      title="New Garment"
      name="add-garment"
      buttonText="Add garment"
      isOpen={isOpen}
      onClose={onClose}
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
          <input type="radio" name="weather" value="hot" />
          Hot
        </label>

        <label className="modal__radio-label">
          <input type="radio" name="weather" value="warm" />
          Warm
        </label>

        <label className="modal__radio-label">
          <input type="radio" name="weather" value="cold" />
          Cold
        </label>
      </fieldset>
    </ModalWithForm>
  );
}

export default AddItemModal;
