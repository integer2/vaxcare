import { createContext, useContext } from "react";

export const VaksinContext = createContext({
  vaksin: [],
  setVaksin: () => {},
  showTambahVaksin: false,
  setShowTambahVaksin: () => {},
});

export const useVaksin = () => useContext(VaksinContext);
