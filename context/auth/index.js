import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import { pesertaAuth } from "../../services/peserta/auth.service";
import { adminAuth } from "../../services/admin/auth.service";
import { cleanCookies, getCookies } from "../../utils/cookies";
import jwt from "jsonwebtoken";
import menuPeserta from "../../data/menu-peserta";
import menuAdmin from "../../data/menu-admin";
import { LoadingSplashScreen } from "../../components/loading";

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
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [menu, setMenu] = useState([]);
  const router = useRouter();

  let role = user?.role;
  let allowed = true;

  if (router.pathname.startsWith("/peserta" && role !== "peserta")) {
    allowed = false;
  }
  if (router.pathname.startsWith("/admin" && role !== "admin")) {
    allowed = false;
  }

  const loginPeserta = async ({ no_telp, password }) => {
    try {
      await pesertaAuth.login({ no_telp, password });
      const peserta = await pesertaAuth.auth();
      setUser({ ...peserta, nama: peserta.nama_lengkap });
      setIsAuthenticated(true);
      setMenu(menuPeserta);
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
      setMenu(menuAdmin);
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
          setUser({ ...peserta, nama: peserta.nama_lengkap });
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
    setIsLoading(false);
  };

  useEffect(() => {
    handleFirstVisit();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      let role = user?.role;
      if (router.pathname.startsWith("/peserta") && role !== "peserta") {
        if (role) {
          console.log(router.pathname.replace("peserta", role));
          router.push(router.pathname.replace("peserta", role));
        } else {
          router.push("/");
        }
      }
      if (router.pathname.startsWith("/admin") && role !== "admin") {
        if (role) {
          console.log(router.pathname.replace("admin", role));
          router.push(router.pathname.replace("admin", role));
        } else {
          router.push("/");
        }
      }
    }
  }, [user, router, isLoading]);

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
