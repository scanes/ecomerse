import Btmheader from "./component/HEADER/Btmheader";
import Topheader from "./component/HEADER/Topheader";
import { Route, Routes } from "react-router-dom";
import "./component/Header.css";
import Home from "./page/Home";
import Productdetaills from "./component/Productdetaills";
import { CartProvider } from "./context/CartContext";
import {
  AboutPage,
  AccessoriesPage,
  BlogPage,
  ContactPage,
} from "./page/InfoPages";

function App() {
  return (
    <CartProvider>
      <>
      <header>
        <Topheader />
        <Btmheader />
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<Productdetaills />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/accessories" element={<AccessoriesPage />} />
      </Routes>
      </>
    </CartProvider>
  )
}

export default App
