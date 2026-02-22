import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navigationbar } from "./components/Navigationbar";
import { Footer } from "./components/Footer";
import { Home } from "./components/Home";
import { AllProducts } from "./components/AllProducts";
import { Cart } from "./components/Cart";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { ContactUs } from "./components/ContactUs";
import { AboutUs } from "./components/AboutUs";
import { Account } from "./components/Account";
import { MyOrders } from "./components/MyOrders";
import { OrderDetails } from "./components/OrderDetails";
import { CartProvider } from "./context/CartContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navigationbar />
        <div style={{ marginTop: "80px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<AllProducts />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/account" element={<Account />} />
            <Route path="/orders/my" element={<MyOrders />} />
            <Route path="/orders/:id" element={<OrderDetails />} />
          </Routes>
        </div>
        <Footer />
        <ToastContainer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
