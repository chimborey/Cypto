import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Page/Home"; // HOME PAGE
import Footer from "./Page/Footer"; // FOOTER PAGE
import Header from "./Page/Header"; // HEADER PAGE
import AOS from "aos"; // AOS
import "aos/dist/aos.css"; // AOS CSS
import { useEffect } from "react";
import Faqs from "./Page/Faqs";
import Why_Crypto from "./Page/Why_Crypto";
import Services from "./Page/Services";
import Feacture from "./Page/Feacture";
import Banner from "./Page/Banner";



export default function App() {
      // AOS
      useEffect(() => {
            AOS.init({
                  duration: 1000,
                  offset: 100,
                  once: false,
            });
      }, []);
      return (
            <BrowserRouter>
                  {/* HEADER PAGE */}
                  <Header />
                  <Routes>
                        {/* HOME PAGE */}
                        <Route path="/" element={<Home />} />
                        <Route path="/faqs" element={<Faqs />} />
                        <Route path="/why-crypto" element={<Why_Crypto />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/features" element={<Feacture />} />
                        <Route path="/benefits" element={<Banner />} />
                  </Routes>
                  {/* FOOTER PAGE */}
                  <Footer />
            </BrowserRouter>
      )
}