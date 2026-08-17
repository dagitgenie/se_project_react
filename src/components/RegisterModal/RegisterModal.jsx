import PropTypes from "prop-types";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import { useForm } from "../../hooks/useForm";

const initialValues = {
  name: "",
  avatar: "",
  email: "",
  password: "",
};

function RegisterModal({
  isOpen,
  onClose,
  onRegister,
  onLoginClick,
  error,
}) {
  const { values, handleChange, setValues } = useForm(initialValues);
  const isValid = Boolean(
    values.email && values.password && values.name && values.avatar,
  );

  const resetForm = () => {
    setValues(initialValues);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onRegister(values, resetForm);
  };

  return (
    <ModalWithForm
      title="Sign Up"
      name="register"
      buttonText="Sign Up"
      alternateButtonText="or Log In"
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      onAlternateButtonClick={onLoginClick}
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

      <label className="modal__label">
        Name*
        <input
          className="modal__input"
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Name"
          minLength="2"
          maxLength="30"
          required
        />
      </label>

      <label className="modal__label">
        Avatar URL*
        <input
          className="modal__input"
          type="url"
          name="avatar"
          value={values.avatar}
          onChange={handleChange}
          placeholder="Avatar URL"
          required
        />
      </label>
    </ModalWithForm>
  );
}

RegisterModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onRegister: PropTypes.func.isRequired,
  onLoginClick: PropTypes.func.isRequired,
  error: PropTypes.string.isRequired,
};

export default RegisterModal;
