import React from "react";
import Footer from "../Footer";
import Navbar from "../navbar";

const MainLayout = ({ children }) => {
  return (
    <div className="layout-wrapper">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
