import { BrowserRouter, Routes, Route } from "react-router";
import { Toaster } from "sonner";
import { CookiesProvider } from "react-cookie";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import PaymentVerify from "./pages/PaymentVerify";
import OrderPage from "./pages/OrderPage";
import CategoriesPage from "./pages/CategoriesPage";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/Signup";
import CarAdd from "./pages/CarAdd";
import CarEdit from "./pages/CarEdit";
import Cars from "./pages/Cars";
import CarBooking from "./pages/CarBooking";
import ReviewPage from "./pages/ReviewPage";
import FavouritesPage from "./pages/FavouritesPage";

function App() {
  return (
    <CookiesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Cars />} />
          <Route path="/cars/new" element={<CarAdd />} />
          <Route path="/cars/:id/edit" element={<CarEdit />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/verify-payment" element={<PaymentVerify />} />
          <Route path="/orders" element={<OrderPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/reviews" element={<ReviewPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/cars/:id" element={<CarBooking />} />
          <Route path="/favourites" element={<FavouritesPage />} />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </CookiesProvider>
  );
}

export default App;
