import { Routes, Route } from "react-router-dom";
import Header from "../Header/Header";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

import { useState, useEffect } from "react";
import { defaultClothingItems } from "../../utils/clothingItems";
import { getWeatherData } from "../../utils/weatherApi";
import ItemModal from "../ItemModal/ItemModal";
import { CurrentTemperatureUnitContext } from "../../contexts/CurrentTemperatureUnitContext";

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

  const [currentTemperatureUnit, setCurrentTemperatureUnit] = useState("F");

  const handleToggleSwitchChange = () => {
    currentTemperatureUnit === "F"
      ? setCurrentTemperatureUnit("C")
      : setCurrentTemperatureUnit("F");
  };

  useEffect(() => {
    getWeatherData()
      .then((data) => {
        console.log("weather data:", data);
        setWeatherData(data);
      })
      .catch((err) => {
        console.error("weather error:", err);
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
        </Routes>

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
            <input
              className="modal__input"
              type="url"
              placeholder="Image URL"
            />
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
    </CurrentTemperatureUnitContext.Provider>
  );
}

export default App;
