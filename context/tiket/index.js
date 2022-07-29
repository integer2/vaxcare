import { createContext, useContext, useEffect, useState } from "react";
import { API } from "../../services/api.service";

const TiketContext = createContext({
  tiketPeserta: [],
});

export const TiketProvider = ({ children }) => {
  const [tiketPeserta, setTiketPeserta] = useState([]);
  const handleFirstVisit = async () => {
    try {
      const response = API().post("/tiket/peserta");
      const { tiket } = (await response).data;
      setTiketPeserta(tiket);
    } catch (error) {}
  };

  useEffect(() => {
    handleFirstVisit();
  }, []);

  return (
    <TiketContext.Provider value={{ tiketPeserta }}>
      {children}
    </TiketContext.Provider>
  );
};

export const useTiket = () => useContext(TiketContext);
