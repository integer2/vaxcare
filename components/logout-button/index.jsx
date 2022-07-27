import React from "react";
import { useAuth } from "../../context/auth";

const LogoutButton = ({ className, label }) => {
  const { logout } = useAuth();
  const handleLogout = () => {
    logout();
  };
  return (
    <button className={className} onClick={handleLogout}>
      {label ? label : "Logout"}
    </button>
  );
};

export default LogoutButton;
