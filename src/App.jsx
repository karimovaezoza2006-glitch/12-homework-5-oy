import { Routes, Route } from "react-router-dom"
import Layout from "./components/Layout";

import Products from "./pages/Products/Products";
import About from "./pages/About/About";
import Blog from "./pages/Blog/Blog";
import Contact from "./pages/Contact/Contact";
import ProductDetail from "./pages/Products/ProductDetail";

export default function App() {
  return (

      <Layout>
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </Layout>
   
  );
}
