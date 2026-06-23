import Header from "../Header/Header";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import { useState } from "react";
import { defaultClothingItems } from "../../utils/clothingItems";
import "./App.css";

function App() {
  const [clothingItems] = useState(defaultClothingItems);

  return (
  <div className="page">
    <Header />
    <Main clothingItems={clothingItems} />
    <Footer />
  </div>
);
}

export default App;
