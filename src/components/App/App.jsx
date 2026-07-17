import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Header from "../Header/Header";
import Profile from "../Profile/Profile";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import AddItemModal from "../AddItemModal/AddItemModal";
import ItemModal from "../ItemModal/ItemModal";
import DeleteConfirmationModal from "../DeleteConfirmationModal/DeleteConfirmationModal";

import {
  getItems,
  addItem,
  deleteItem,
} from "../../utils/api";

import { getWeatherData } from "../../utils/weatherApi";

import {
  CurrentTemperatureUnitContext,
} from "../../contexts/CurrentTemperatureUnitContext";

import "./App.css";

function App() {
  const [clothingItems, setClothingItems] = useState([]);
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);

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

  const [
    currentTemperatureUnit,
    setCurrentTemperatureUnit,
  ] = useState("F");

  const handleAddClick = () => {
    setActiveModal("add-garment");
  };

  const handleCardClick = (card) => {
    setSelectedCard(card);
    setActiveModal("preview");
  };

  const handleCloseModal = () => {
    setActiveModal("");
    setSelectedCard(null);
    setItemToDelete(null);
  };

  const handleOpenConfirmationModal = (item) => {
    setItemToDelete(item);
    setActiveModal("delete-confirmation");
  };

  const handleAddItemSubmit = (values, resetForm) => {
    addItem(values)
      .then((newItem) => {
        setClothingItems((currentItems) => [
          newItem,
          ...currentItems,
        ]);

        resetForm();
        handleCloseModal();
      })
      .catch((err) => {
        console.error("add item error:", err);
      });
  };

  const handleDeleteItem = () => {
    if (!itemToDelete) {
      return;
    }

    deleteItem(itemToDelete._id)
      .then(() => {
        setClothingItems((currentItems) =>
          currentItems.filter(
            (item) => item._id !== itemToDelete._id,
          ),
        );

        handleCloseModal();
      })
      .catch((err) => {
        console.error("delete item error:", err);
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

  return (
    <CurrentTemperatureUnitContext.Provider
      value={{
        currentTemperatureUnit,
        handleToggleSwitchChange,
      }}
    >
      <div className="page">
        <Header
          onAddClick={handleAddClick}
          weatherData={weatherData}
        />

        <Routes>
          <Route
            path="/"
            element={
              <Main
                clothingItems={clothingItems}
                onCardClick={handleCardClick}
                weatherData={weatherData}
              />
            }
          />

          <Route
            path="/profile"
            element={
              <Profile
                clothingItems={clothingItems}
                onCardClick={handleCardClick}
                onAddClick={handleAddClick}
              />
            }
          />
        </Routes>

        <Footer />

        <AddItemModal
          isOpen={activeModal === "add-garment"}
          onClose={handleCloseModal}
          onAddItem={handleAddItemSubmit}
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
  );
}

export default App;