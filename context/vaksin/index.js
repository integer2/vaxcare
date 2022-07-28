import {
  Children,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { API } from "../../services/api.service";

export const VaksinContext = createContext({
  vaksin: [],
  setVaksin: () => {},
  showTambahVaksin: false,
  setShowTambahVaksin: () => {},
  showEditVaksin: false,
  setShowEditVaksin: () => {},
  showDeleteVaksin: false,
  setShowDeleteVaksin: () => {},
});

export const VaksinProvider = ({ children }) => {
  const [vaksin, setVaksin] = useState([]);
  const [showTambahVaksin, setShowTambahVaksin] = useState(false);
  const [showEditVaksin, setShowEditVaksin] = useState(false);
  const [showDeleteVaksin, setShowDeleteVaksin] = useState(false);

  const handleFirstVisit = async () => {
    try {
      const response = await API().post("/vaksin/byAdminId");
      const { vaksin } = response.data;
      setVaksin(vaksin);
    } catch (error) {}
  };

  useEffect(() => {
    handleFirstVisit();
  }, []);

  return (
    <VaksinContext.Provider
      value={{
        vaksin,
        setVaksin,
        showTambahVaksin,
        setShowTambahVaksin,
        showEditVaksin,
        setShowEditVaksin,
        showDeleteVaksin,
        setShowDeleteVaksin,
      }}
    >
      {children}
    </VaksinContext.Provider>
  );
};
export const VaksinConsumer = VaksinContext.Consumer;

export const useVaksin = () => useContext(VaksinContext);
