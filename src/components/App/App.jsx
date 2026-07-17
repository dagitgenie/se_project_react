import { getItems, addItem, deleteItem } from "../../utils/api";
import { Routes, Route } from "react-router-dom";
import Header from "../Header/Header";
import Profile from "../Profile/Profile";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import AddItemModal from "../AddItemModal/AddItemModal";

import { useState, useEffect } from "react";
import { getWeatherData } from "../../utils/weatherApi";
import ItemModal from "../ItemModal/ItemModal";
import { CurrentTemperatureUnitContext } from "../../contexts/CurrentTemperatureUnitContext";

import "./App.css";

function App() {
  const [clothingItems, setClothingItems] = useState([]);
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);

  const handleAddClick = () => {
    setActiveModal("add-garment");
  };

  const handleCloseModal = () => {
    setActiveModal("");
    setSelectedCard(null);
  };
  const handleCardClick = (card) => {
    setSelectedCard(card);
    setActiveModal("preview");
  };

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

  // useEffect(() => {
  //   setWeatherData({
  //     city: "Providence",
  //     temperature: {
  //       F: 75,
  //       C: 25,
  //     },
  //     type: "warm",
  //     condition: "clear",
  //     isDay: true,
  //   });
  // }, []);
  const handleAddItemSubmit = (values, resetForm) => {
    addItem(values)
      .then((newItem) => {
        setClothingItems((currentItems) => [newItem, ...currentItems]);

        resetForm();
        handleCloseModal();
      })
      .catch((err) => {
        console.error("add item error:", err);
      });
  };

  const handleDeleteItem = (item) => {
    deleteItem(item._id)
      .then(() => {
        setClothingItems((currentItems) =>
          currentItems.filter((currentItem) => currentItem._id !== item._id),
        );

        handleCloseModal();
      })
      .catch((err) => {
        console.error("delete item error:", err);
      });
  };

  const [currentTemperatureUnit, setCurrentTemperatureUnit] = useState("F");

  const handleToggleSwitchChange = () => {
    currentTemperatureUnit === "F"
      ? setCurrentTemperatureUnit("C")
      : setCurrentTemperatureUnit("F");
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
      value={{ currentTemperatureUnit, handleToggleSwitchChange }}
    >
      <div className="page">
        <Header onAddClick={handleAddClick} weatherData={weatherData} />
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
          onDeleteItem={handleDeleteItem}
        />
      </div>
    </CurrentTemperatureUnitContext.Provider>
  );
}

export default App;
