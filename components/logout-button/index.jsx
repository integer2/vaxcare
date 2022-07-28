import React from "react";
import { useAuth } from "../../context/auth";

const LogoutButton = ({ className, label }) => {
  const { setShowLogout } = useAuth();

  const handleButtonClick = () => {
    setShowLogout(true);
  };

  return (
    <>
      <button className={className} onClick={handleButtonClick}>
        {label ? label : "Logout"}
      </button>
    </>
  );
};

export default LogoutButton;
