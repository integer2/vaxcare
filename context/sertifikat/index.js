import { createContext, useContext, useEffect, useState } from "react";
import { API } from "../../services/api.service";

const SertifikatContext = createContext({
  dataSertifikat: {},
  loading: true,
});

export const SertifikatProvider = ({ children }) => {
  const [dataSertifikat, setDataSertifikat] = useState({});
  const [loading, setLoding] = useState(true);
  const handleGetSertifikat = async () => {
    try {
      const response = await API().post("/vaksinasi/getAllVaksinasiByPeserta");
      console.log(response)
      const { vaksinasi } = response.data;
      setDataSertifikat(vaksinasi);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleGetSertifikat();
    setLoding(false);
  }, []);
  
  return (
    <SertifikatContext.Provider value={{ dataSertifikat, loading }}>
      {children}
    </SertifikatContext.Provider>
  );
};

export const useSertifikat = () => useContext(SertifikatContext);
