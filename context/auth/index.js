import { createContext, useContext, useEffect, useState } from "react";
import api from "../../services/api.service";
import { cleanCookies, getCookies } from "../../utils/cookies";

const AuthContext = createContext({
  user: undefined,
  isAuthenticated: false,
  setUser: () => {},
  setIsAuthenticated: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleFirstVisit = async () => {
    const cookies = getCookies();
    const { token } = cookies;
    if (token) {
      try {
        const { data } = await api.post("/auth/peserta");
        setUser(data);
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
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
