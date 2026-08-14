import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import Categories from "./components/categories/Categories";
import FeaturedCollection from "./components/FeaturedCollection/FeaturedCollection";
import Shop from "./components/shop/Shop";
import About from "./components/about/About";
import Gallery from "./components/gallery/Gallery";
import Contact from "./components/contact/Contact";
import ProductDetails from "./components/product/ProductDetails";
import Cart from "./components/cart/Cart";
import Checkout from "./components/checkout/Checkout";
import OrderSuccess from "./components/orderSuccess/OrderSuccess";
import AdminOrders from "./components/admin/AdminOrders";
import AdminDashboard from "./components/adminDashboard/AdminDashboard";
import Login from "./components/auth/Login";
import Account from "./components/account/Account";
import OrderDetails from "./components/orderDetails/OrderDetails";
import "./App.css";

function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedCollection />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/account" element={<Account />} />
          <Route path="/order/:orderId" element={<OrderDetails />}
/>
        </Routes>
      </main>
    </>
  );
}

export default App;