import type { JSX } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";

import Layout from "./components/Layout/Layout";
import Alcohol from "./components/Alcohol/Alcohol";
import ContactForm from "./components/ContactForm/ContactForm";
import CarShop from "./components/CarShop/CarShop";
import Home from "./components/Home/Home";
import UsersPage from "./components/UsersPage/UsersPage";
import UserPage from "./components/UserPage/UserPage";

import LoginPage from "./LoginPage";
import ProtectedRoute from "./ProtectedRoute";

// ✅ Импорты новых страниц
import ProductsPage from "./components/ProductsPage/ProductsPage";
import ProductPage from "./components/ProductPage/ProductPage";

function App(): JSX.Element {
  return (
    <Routes>
      {/* Публичный роут */}
      <Route path="/login" element={<LoginPage />} />

      {/* Защищённые роуты */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="alcohol" element={<Alcohol />} />
          <Route path="contactform" element={<ContactForm />} />
          <Route path="carshop" element={<CarShop />} />
          <Route path="userspage" element={<UsersPage />} />
          <Route path="userspage/:userId" element={<UserPage />} />

          {/* Новые страницы */}
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:id" element={<ProductPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;