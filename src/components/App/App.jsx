import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import Header from "../Header/Header";
import Profile from "../Profile/Profile";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import AddItemModal from "../AddItemModal/AddItemModal";
import ItemModal from "../ItemModal/ItemModal";
import DeleteConfirmationModal from "../DeleteConfirmationModal/DeleteConfirmationModal";
import RegisterModal from "../RegisterModal/RegisterModal";
import LoginModal from "../LoginModal/LoginModal";
import EditProfileModal from "../EditProfileModal/EditProfileModal";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute";

import {
  getItems,
  addItem,
  deleteItem,
  addCardLike,
  removeCardLike,
  updateProfile,
} from "../../utils/api";
import { register, authorize, checkToken } from "../../utils/auth";
import { getWeatherData } from "../../utils/weatherApi";
import { CurrentUserContext } from "../../contexts/CurrentUserContext";
import { CurrentTemperatureUnitContext } from "../../contexts/CurrentTemperatureUnitContext";

import "./App.css";

function App() {
  const navigate = useNavigate();
  const [clothingItems, setClothingItems] = useState([]);
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const [authError, setAuthError] = useState("");
  const [weatherData, setWeatherData] = useState({
    city: "",
    temperature: {
      F: 0,
      C: 0,
    },
    type: "",
    condition: "clear",
    isDay: true,
  });
  const [currentTemperatureUnit, setCurrentTemperatureUnit] = useState("F");

  const handleAddClick = () => {
    setActiveModal("add-garment");
  };

  const handleRegisterClick = () => {
    setAuthError("");
    setActiveModal("register");
  };

  const handleLoginClick = () => {
    setAuthError("");
    setActiveModal("login");
  };

  const handleEditProfileClick = () => {
    setActiveModal("edit-profile");
  };

  const handleCardClick = (card) => {
    setSelectedCard(card);
    setActiveModal("preview");
  };

  const handleCloseModal = () => {
    setActiveModal("");
    setSelectedCard(null);
    setItemToDelete(null);
    setAuthError("");
  };

  const handleOpenConfirmationModal = (item) => {
    setItemToDelete(item);
    setActiveModal("delete-confirmation");
  };

  const signIn = ({ email, password }) =>
    authorize({ email, password })
      .then(({ token }) => {
        localStorage.setItem("jwt", token);
        return checkToken(token);
      })
      .then((user) => {
        setCurrentUser(user);
        setIsLoggedIn(true);
      });

  const handleLogin = (values, resetForm) => {
    signIn(values)
      .then(() => {
        resetForm();
        handleCloseModal();
      })
      .catch((err) => {
        console.error("login error:", err);
        setAuthError("Email or password incorrect.");
      });
  };

  const handleRegistration = (values, resetForm) => {
    register(values)
      .then(() => signIn(values))
      .then(() => {
        resetForm();
        handleCloseModal();
      })
      .catch((err) => {
        console.error("registration error:", err);
        setAuthError("Unable to register. Please check your information.");
      });
  };

  const handleSignOut = () => {
    localStorage.removeItem("jwt");
    setCurrentUser(null);
    setIsLoggedIn(false);
    handleCloseModal();
    navigate("/");
  };

  const handleAddItemSubmit = (values, resetForm) => {
    const token = localStorage.getItem("jwt");

    if (!token) {
      return;
    }

    addItem(values, token)
      .then((newItem) => {
        setClothingItems((currentItems) => [newItem, ...currentItems]);
        resetForm();
        handleCloseModal();
      })
      .catch((err) => {
        console.error("add item error:", err);
      });
  };

  const handleDeleteItem = () => {
    const token = localStorage.getItem("jwt");

    if (!itemToDelete || !token) {
      return;
    }

    deleteItem(itemToDelete._id, token)
      .then(() => {
        setClothingItems((currentItems) =>
          currentItems.filter((item) => item._id !== itemToDelete._id),
        );
        handleCloseModal();
      })
      .catch((err) => {
        console.error("delete item error:", err);
      });
  };

  const handleCardLike = (item) => {
    const token = localStorage.getItem("jwt");

    if (!token || !currentUser) {
      return;
    }

    const isLiked = (item.likes || []).some((id) => id === currentUser._id);
    const likeRequest = isLiked ? removeCardLike : addCardLike;

    likeRequest(item._id, token)
      .then((updatedItem) => {
        setClothingItems((currentItems) =>
          currentItems.map((currentItem) =>
            currentItem._id === updatedItem._id ? updatedItem : currentItem,
          ),
        );
      })
      .catch((err) => {
        console.error("like item error:", err);
      });
  };

  const handleUpdateProfile = (values) => {
    const token = localStorage.getItem("jwt");

    if (!token) {
      return;
    }

    updateProfile(values, token)
      .then((updatedUser) => {
        setCurrentUser(updatedUser);
        handleCloseModal();
      })
      .catch((err) => {
        console.error("update profile error:", err);
      });
  };

  const handleToggleSwitchChange = () => {
    setCurrentTemperatureUnit((currentUnit) =>
      currentUnit === "F" ? "C" : "F",
    );
  };

  useEffect(() => {
    getWeatherData()
      .then((data) => {
        setWeatherData(data);
      })
      .catch((err) => {
        console.error("weather error:", err);
      });

    getItems()
      .then((items) => {
        setClothingItems([...items].reverse());
      })
      .catch((err) => {
        console.error("items error:", err);
      });
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("jwt");

    if (!token) {
      setIsAuthChecked(true);
      return;
    }

    checkToken(token)
      .then((user) => {
        setCurrentUser(user);
        setIsLoggedIn(true);
      })
      .catch((err) => {
        console.error("token check error:", err);
        localStorage.removeItem("jwt");
      })
      .finally(() => {
        setIsAuthChecked(true);
      });
  }, []);

  if (!isAuthChecked) {
    return null;
  }

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <CurrentTemperatureUnitContext.Provider
        value={{
          currentTemperatureUnit,
          handleToggleSwitchChange,
        }}
      >
        <div className="page">
          <Header
            onAddClick={handleAddClick}
            onRegisterClick={handleRegisterClick}
            onLoginClick={handleLoginClick}
            weatherData={weatherData}
            isLoggedIn={isLoggedIn}
          />

          <Routes>
            <Route
              path="/"
              element={
                <Main
                  clothingItems={clothingItems}
                  onCardClick={handleCardClick}
                  onCardLike={handleCardLike}
                  weatherData={weatherData}
                />
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <Profile
                    clothingItems={clothingItems}
                    onCardClick={handleCardClick}
                    onCardLike={handleCardLike}
                    onAddClick={handleAddClick}
                    onEditProfile={handleEditProfileClick}
                    onSignOut={handleSignOut}
                  />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <Footer />

          <RegisterModal
            isOpen={activeModal === "register"}
            onClose={handleCloseModal}
            onRegister={handleRegistration}
            onLoginClick={handleLoginClick}
            error={authError}
          />

          <LoginModal
            isOpen={activeModal === "login"}
            onClose={handleCloseModal}
            onLogin={handleLogin}
            onRegisterClick={handleRegisterClick}
            error={authError}
          />

          <AddItemModal
            isOpen={activeModal === "add-garment"}
            onClose={handleCloseModal}
            onAddItem={handleAddItemSubmit}
          />

          <EditProfileModal
            isOpen={activeModal === "edit-profile"}
            onClose={handleCloseModal}
            onUpdateProfile={handleUpdateProfile}
          />

          <ItemModal
            isOpen={activeModal === "preview"}
            card={selectedCard}
            onClose={handleCloseModal}
            onDeleteItem={handleOpenConfirmationModal}
          />

          <DeleteConfirmationModal
            isOpen={activeModal === "delete-confirmation"}
            onConfirm={handleDeleteItem}
            onClose={handleCloseModal}
          />
        </div>
      </CurrentTemperatureUnitContext.Provider>
    </CurrentUserContext.Provider>
  );
}

export default App;
