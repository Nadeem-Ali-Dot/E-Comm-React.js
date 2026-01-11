// src/App.jsx
import Header from "./components/Layout/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Footer from "./components/Layout/Footer";

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <Categories />
      <Products />
      <Footer />
    </>
  );
}
