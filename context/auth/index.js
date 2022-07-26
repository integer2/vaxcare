import { createContext, useContext, useEffect, useState } from "react";
import { pesertaAuth } from "../../services/peserta/auth.service";
import { adminAuth } from "../../services/admin/auth.service";
import { cleanCookies, getCookies } from "../../utils/cookies";
import jwt from "jsonwebtoken";
import menuPeserta from "../../data/menu-peserta";
import menuAdmin from "../../data/menu-admin";

const AuthContext = createContext({
  user: undefined,
  isAuthenticated: false,
  setUser: () => {},
  setIsAuthenticated: () => {},
  loginPeserta: Promise,
  loginAdmin: Promise,
  menu: [],
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [menu, setMenu] = useState([]);

  const loginPeserta = async ({ no_telp, password }) => {
    try {
      await pesertaAuth.login({ no_telp, password });
      const peserta = await pesertaAuth.auth();
      setUser({...peserta, nama: peserta.nama});
      setIsAuthenticated(true);
    } catch (error) {
      throw error;
    }
  };

  const loginAdmin = async ({ no_telp, password }) => {
    try {
      await adminAuth.login({ no_telp, password });
      const admin = await adminAuth.auth();
      setUser(admin);
      setIsAuthenticated(true);
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(undefined);
    setIsAuthenticated(false);
    cleanCookies();
  };

  const handleFirstVisit = async () => {
    const cookies = getCookies();
    const { token } = cookies;
    if (token) {
      try {
        const roles = jwt.verify(token, "vaxcare secret ssshhhhh").role;
        if (roles === "peserta") {
          const peserta = await pesertaAuth.auth();
          setUser({...peserta, nama: peserta.nama});
          setIsAuthenticated(true);
          setMenu(menuPeserta);
        } else if (roles === "admin") {
          const admin = await adminAuth.auth();
          setUser(admin);
          setIsAuthenticated(true);
          setMenu(menuAdmin);
        }
      } catch (error) {
        setUser(undefined);
        cleanCookies();
      }
    }
  };

  useEffect(() => {
    handleFirstVisit();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        setUser,
        setIsAuthenticated,
        loginPeserta,
        loginAdmin,
        logout,
        menu,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
