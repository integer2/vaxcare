import { createContext, useContext, useEffect, useState } from "react";
import { pesertaAuth } from "../../services/peserta/auth.service";
import { cleanCookies, getCookies } from "../../utils/cookies";

const AuthContext = createContext({
  user: undefined,
  isAuthenticated: false,
  setUser: () => {},
  setIsAuthenticated: () => {},
  login: Promise,
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = async ({ no_telp, password }) => {
    try {
      await pesertaAuth.login({ no_telp, password });
      const result = await pesertaAuth.auth();
      setUser(result);
      setIsAuthenticated(true);
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    setUser(undefined);
    setIsAuthenticated(false);
    cleanCookies();
  }

  const handleFirstVisit = async () => {
    const cookies = getCookies();
    const { token } = cookies;
    if (token) {
      try {
        const result = await pesertaAuth.auth();
        setUser(result);
        setIsAuthenticated(true);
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
        login,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
