import PropTypes from "prop-types";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import { useForm } from "../../hooks/useForm";

const initialValues = {
  email: "",
  password: "",
};

function LoginModal({
  isOpen,
  onClose,
  onLogin,
  onRegisterClick,
  error,
}) {
  const { values, handleChange, setValues } = useForm(initialValues);
  const isValid = Boolean(values.email && values.password);

  const resetForm = () => {
    setValues(initialValues);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin(values, resetForm);
  };

  return (
    <ModalWithForm
      title="Log In"
      name="login"
      buttonText="Log In"
      alternateButtonText="or Sign Up"
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      onAlternateButtonClick={onRegisterClick}
      isValid={isValid}
      error={error}
    >
      <label className="modal__label">
        Email*
        <input
          className="modal__input"
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
      </label>

      <label className="modal__label">
        Password*
        <input
          className="modal__input"
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
          placeholder="Password"
          minLength="8"
          required
        />
      </label>
    </ModalWithForm>
  );
}

LoginModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onLogin: PropTypes.func.isRequired,
  onRegisterClick: PropTypes.func.isRequired,
  error: PropTypes.string.isRequired,
};

export default LoginModal;
