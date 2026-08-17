import PropTypes from "prop-types";
import "./ModalWithForm.css";

function ModalWithForm({
  isOpen,
  title,
  children,
  onClose,
  buttonText,
  alternateButtonText,
  name,
  onSubmit,
  onAlternateButtonClick,
  isValid = true,
  error = "",
}) {
  return (
    <div className={`modal modal_type_${name} ${isOpen ? "modal_opened" : ""}`}>
      <div className="modal__content">
        <button className="modal__close" type="button" onClick={onClose}>
          ✕
        </button>

        <h2 className="modal__title">{title}</h2>

        <form className="modal__form" name={name} onSubmit={onSubmit}>
          {children}

          {error && <p className="modal__error">{error}</p>}

          <div className="modal__button-row">
            <button
              className="modal__submit-btn"
              type="submit"
              disabled={!isValid}
            >
              {buttonText}
            </button>

            {alternateButtonText && (
              <button
                className="modal__alternate-btn"
                type="button"
                onClick={onAlternateButtonClick}
              >
                {alternateButtonText}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

ModalWithForm.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  onClose: PropTypes.func.isRequired,
  buttonText: PropTypes.string.isRequired,
  alternateButtonText: PropTypes.string,
  name: PropTypes.string.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onAlternateButtonClick: PropTypes.func,
  isValid: PropTypes.bool,
  error: PropTypes.string,
};

export default ModalWithForm;
