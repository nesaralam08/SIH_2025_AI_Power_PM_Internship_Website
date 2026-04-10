import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../home/Home";
import Footer from "@/footer/Footer";


function Layout() {
  return (
    <>
      <BrowserRouter>

        <Routes>
            <Route path="/" element={<Home/>}/>
        </Routes>
        {/* <Footer/> */}
      </BrowserRouter>
    </>
  );
}

export default Layout;
