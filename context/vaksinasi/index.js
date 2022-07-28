import { createContext, useContext, useEffect, useState } from "react";
import { API } from "../../services/api.service";

const VaksinasiContext = createContext({
  dataVaksinasi: [],
  statusCount: [],
});

export const VaksinasiProvider = ({ children }) => {
  const [dataVaksinasi, setDataVaksinasi] = useState([]);
  const [statusCount, setStatusCount] = useState([]);

  const getDataVaksinasi = async () => {
    try {
      const response = await API().post("/vaksinasi/getAll");
      const { data } = response.data;
      setDataVaksinasi(data);
    } catch (error) {
      console.log(error);
    }
  };

  const getStatusCount = async () => {
    try {
      const response = await API().get("/vaksinasi/getCounterStatus");
      const { data } = response.data;
      setStatusCount(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDataVaksinasi();
    getStatusCount();
  }, []);

  return (
    <VaksinasiContext.Provider value={{ dataVaksinasi, statusCount }}>
      {children}
    </VaksinasiContext.Provider>
  );
};

export const useVaksinasi = () => useContext(VaksinasiContext);
